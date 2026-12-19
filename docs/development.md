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

## Measurement inputs

[DimensionInputParser](../src/ui/DimensionInputParser.ts) validates the
[measurement inputs](using-the-identifier.md).
[FormattedResult](../src/ui/FormattedResult.ts) formats a measurement and
its match for display or copying. Neither class depends on the DOM.

## License notices

The [postbuild script](../scripts/copy-licenses.mjs) copies the project
license and Vite's notices to `dist/LICENSE` and `dist/VITE-LICENSE.md`.
