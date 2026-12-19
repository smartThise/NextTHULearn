import { downloadZip } from 'client-zip';
import { resourceUrl } from './client.js';
import type { CourseFile } from '../vendor/onethu/packages/core/src/learn/types.js';

type ZipOptions = {
  title: string;
  folderFor: ((courseId: string) => string) | null;
  signal: AbortSignal;
  progress: (index: number) => void;
};

export async function downloadCourseZip(files: CourseFile[], { title, folderFor, signal, progress }: ZipOptions) {
  const folders = new Map<string, string>();
  const used = new Set<string>();
  const failed: string[] = [];
  const describe = (file: CourseFile) => (folderFor ? folderFor(file.courseId) + " / " : "") + file.title;

  function safeName(value: string) {
    const clean = String(value || "").normalize("NFC")
      .replace(/[\\/:*?"<>|\x00-\x1f\u202a-\u202e\u2066-\u2069]/g, "_")
      .trim().slice(0, 120).replace(/[. ]+$/, "");
    return /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(clean) ? "_" + clean : clean;
  }

  function unique(path: string, extension = "") {
    let candidate = path + extension;
    for (let n = 2; used.has(candidate.toLowerCase()); n++) {
      candidate = path + " (" + n + ")" + extension;
    }
    used.add(candidate.toLowerCase());
    return candidate;
  }

  function filePath(file: CourseFile, disposition: string) {
    let prefix = "";
    if (folderFor) {
      if (!folders.has(file.courseId)) {
        folders.set(file.courseId, unique(safeName(folderFor(file.courseId)) || "课程"));
      }
      prefix = folders.get(file.courseId) + "/";
    }
    const serverExt = disposition.match(/\.([a-z0-9]{1,12})["']?\s*(?:;|$)/i)?.[1];
    const type = /^[a-z0-9]{1,12}$/i.test(file.fileType || "") ? file.fileType : serverExt;
    const base = safeName(file.title) || "未命名文件";
    const ext = type ? "." + type : base.match(/\.[a-z0-9]{1,12}$/i)?.[0] || "";
    const stem = ext && base.toLowerCase().endsWith(ext.toLowerCase()) ? base.slice(0, -ext.length) : base;
    return unique(prefix + (stem || "文件"), ext);
  }

  // Fetch one file at a time. Finish each response before adding it so a broken
  // transfer can be skipped without leaving a truncated entry in the archive.
  async function* entries() {
    for (const [index, file] of files.entries()) {
      if (signal.aborted) return;
      progress(index + 1);
      let entry: { name: string; input: Blob };
      try {
        const response = await fetch(resourceUrl(file.downloadUrl), { credentials: "same-origin", signal });
        const disposition = response.headers.get("content-disposition") || "";
        const type = response.headers.get("content-type") || "";
        if (response.status === 401 || (response.redirected && /^text\/html/i.test(type) && /login|\/auth\//i.test(response.url))) {
          failed.push(...files.slice(index).map(describe));
          await response.body?.cancel();
          break;
        }
        if (!response.ok || response.status === 204 ||
            (/^(text\/html|application\/(?:xhtml\+xml|json))/i.test(type) && !/^attachment/i.test(disposition))) {
          await response.body?.cancel();
          throw new Error("文件不可用");
        }
        const input = await response.blob();
        if (!input.size) throw new Error("空文件");
        entry = { name: filePath(file, disposition), input };
      } catch {
        if (signal.aborted) return;
        failed.push(describe(file));
        continue;
      }
      yield entry;
    }
    if (failed.length && failed.length < files.length) {
      yield { name: unique("未下载文件清单", ".txt"), input: "\uFEFF" + failed.join("\r\n") };
    }
  }

  const archive = await downloadZip(entries()).blob();
  const count = files.length - failed.length;
  if (!signal.aborted && count) {
    const link = document.createElement("a");
    link.download = (safeName(title) || "课程文件") + ".zip";
    link.href = URL.createObjectURL(archive);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  }
  return { count, failed: failed.length };
}
