# Development guide

## Run the website

Use Node.js 22.12 or later and npm. From the project root, install the
dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open the local address Vite prints in the terminal. The calculator runs in
the browser.

## Test and build

| Command | Purpose |
| --- | --- |
| `npm test` | Run the Jest test suite. |
| `npm run build` | Check TypeScript, build the site in `dist/` and copy the license notices. |
| `npm run preview` | Serve the most recent production build locally. |

## Follow a calculation

1. [main.ts](../src/ui/main.ts) connects the form, result panel and history.
2. [DimensionInputParser](../src/ui/DimensionInputParser.ts) validates the
   inputs and creates a dimension with its tolerance.
3. [CalculatorController](../src/ui/CalculatorController.ts) passes the
   measurement to the identifier. The
   [identifier factory](../src/ToleranceStandardIdentifierFactory.ts)
   sets the order in which the standards are checked.
4. [FormattedResult](../src/ui/FormattedResult.ts) prepares the values
   for the result panel, history and clipboard.

See [Using the identifier](using-the-identifier.md) for worked examples
and the matching rules.

## Where to make changes

- [src/](../src/) contains the domain classes, ISO tables and matching rules.
- [src/ui/](../src/ui/) handles browser interactions and presentation.
- [index.html](../index.html) defines the page structure.
  [src/ui/styles/](../src/ui/styles/) groups the styles by component.
- [tests/](../tests/) covers the domain rules. [tests/ui/](../tests/ui/)
  covers input validation, result formatting and controller behaviour.

Follow the [documentation guide](documentation-guide.md) when naming and
documenting new code.

## Design and licenses

The site uses [Primer](https://primer.style/product/) as a visual reference.
The source link uses the official black and white Invertocat SVGs from
[GitHub’s Brand Toolkit](https://brand.github.com/foundations/logo).
The Invertocat is a trademark of GitHub, Inc.

The [postbuild script](../scripts/copy-licenses.mjs) copies the project
license and Vite's notices to `dist/LICENSE` and `dist/VITE-LICENSE.md`.
