# Build and review instructions

Requires Node.js 22+ and Python 3. No university account or credentials are required to build.

```sh
npm ci
npm run build
npm test
npm run typecheck
npm run pack
```

`npm run build` synchronizes the official static OneTHU brand markup and OneGUI SVG paths, then bundles `src/content.ts` with esbuild 0.25.12. There is no minification, obfuscation or remote executable code. The resulting file is `extension/content.js`.

The exact OneTHU source subset needed for the build is included under `vendor/onethu`. Its upstream commit and SHA-256 file hashes are recorded in `vendor/onethu/provenance.json`; no external checkout or source download is needed. Runtime dependencies are pinned by `package-lock.json`.

`npm run pack` emits the runtime ZIP, complete source ZIP and checksums into `dist/`. ZIP file timestamps are normalized. Rebuilding the same source and lockfile produces the same runtime JavaScript and ZIP contents.

For the browser fixture regression:

```sh
npx playwright install chromium
npm run test:browser
```

The test uses a local Chrome installation on macOS when available, `CHROME_PATH` if supplied, or Playwright Chromium elsewhere. All university requests are mocked; uploads, submissions and discussion replies use fictional fixtures. Screenshots go to `test-output/`.

Functional verification against the live university system requires an existing authorized student login. The extension uses that site's session and same-origin endpoints. Reviewers do not need a real account to inspect the build, run fixture tests or review sanitization and request handling.
