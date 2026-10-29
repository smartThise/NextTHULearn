from pathlib import Path
import hashlib
import json
import zipfile

root = Path(__file__).resolve().parent.parent
version = json.loads((root / 'manifest.json').read_text())['version']
out = root / 'dist'
out.mkdir(exist_ok=True)

def archive(path, files):
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for item in sorted(set(files)):
            entry = zipfile.ZipInfo(item.as_posix(), (2026, 10, 29, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            entry.external_attr = 0o100644 << 16
            z.writestr(entry, (root / item).read_bytes())
    with zipfile.ZipFile(path) as z:
        assert z.testzip() is None
    print(path)

runtime = [Path(x) for x in ['manifest.json', 'LICENSE', 'THIRD_PARTY_NOTICES.txt', 'INSTALL.md']]
for name in ['extension', 'icons', 'LICENSES']:
    runtime.extend(p.relative_to(root) for p in (root / name).rglob('*') if p.is_file() and not p.name.startswith('.'))
archive(out / f'nextthulearn-{version}.zip', runtime)

excluded = {'.git', 'node_modules', 'dist', 'test-output', 'build'}
sources = [p.relative_to(root) for p in root.rglob('*') if p.is_file() and not (set(p.relative_to(root).parts) & excluded) and not p.name.startswith('._') and p.name != '.DS_Store']
archive(out / f'nextthulearn-{version}-source.zip', sources)

hashes = [f'{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.name}' for p in sorted(out.glob(f'nextthulearn-{version}*.zip'))]
(out / 'SHA256SUMS.txt').write_text('\n'.join(hashes) + '\n')
