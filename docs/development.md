# Development guide

## Run the website

Use Node.js 22.12 or later and npm. From the project root, install the
dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open the local address Vite prints in the terminal.

## Test and build

| Command | Purpose |
| --- | --- |
| `npm test` | Run the Jest test suite. |
| `npm run build` | Check TypeScript, build the site in `dist/` and copy the license notices. |
| `npm run preview` | Serve the most recent production build locally. |

## License notices

The [postbuild script](../scripts/copy-licenses.mjs) copies the project
license and Vite's notices to `dist/LICENSE` and `dist/VITE-LICENSE.md`.
