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
| `npm run check:docs` | Check local Markdown links, images, headings and formatting offline. |
| `npm test` | Run Jest, including the [ISO table and example checks](contributing/verification.md#check-the-iso-tables-and-worked-examples). |
| `npm run build` | Type-check the app and Vite configuration, build the site in `dist/` and copy the license notices. |
| `npm run verify-build` | Check the entry page, local asset paths and both license notices in the latest build. |
| `npm run preview` | Serve the most recent production build locally. |

See the [Jest guide](getting-started-with-jest.md) to run one suite or
add a test. The [Vite guide](getting-started-with-vite.md) explains how
the development server and production preview differ.

## Check the production build

Run these commands in order. The [build checks](../scripts/verify-build.mjs)
read the files in `dist/`, so rebuild after each change.

```sh
npm run build
npm run verify-build
npm run preview
```

Open the address Vite prints, usually
`http://localhost:4173/tolerance-identifier/`. The preview uses
the same path as GitHub Pages. The development server uses `/`.

In a fresh browser profile, open the site in dark mode. Check that the
page starts dark and shows the sun icon. Switch the system to light mode.
The page should turn light and show the moon icon. Use the button to
choose dark mode, then reload. The page should stay dark even when the
system switches between themes.

Try 25 ±0.2 mm, then 25 ±0.0001 mm. The check mark should change to an
information icon when no standard fits. Open Standards and History,
then return to Identifier.

See [How asset paths work](getting-started-with-vite.md#how-asset-paths-work)
if an image loads during development but disappears in the preview.

## Deploy to GitHub Pages

The [GitHub Actions workflow](../.github/workflows/ci-cd.yml) checks Markdown,
tests the code, checks types, builds the site and verifies the output for each pull
request to `master`. Pull requests leave the published site unchanged.

After a merge, the workflow repeats those checks on `master`. If they pass,
it uploads `dist/` with both license notices. The deployment job publishes
that same build to [GitHub Pages](https://borrelunde.github.io/tolerance-identifier/).
Only that job has permission to publish.

Each job has ten minutes to finish. A new push to a pull request cancels
outdated checks. On `master`, the active run finishes first. If several
pushes arrive while it runs, only the latest stays in the queue.

## Recover from a failed deployment

Open **Actions** and find the run for the current tip of `master`.
Check the first failed step. A skipped deployment is normal on a pull
request or after a failed build.

- **Temporary failure.** Choose **Re-run failed jobs**. If the build
  artifact has expired, choose **Re-run all jobs** to rebuild it. Check
  that the commit is still current first. A retry uses the original commit.
- **Pages configuration error.** In **Settings → Pages**, check that the
  source is **GitHub Actions**. The `github-pages` environment must allow
  deployments from `master`.
- **Broken release.** Open a pull request that fixes the problem or reverts
  the faulty change. [Check the build](#check-the-production-build) before
  merging. The merge triggers a fresh deployment.

Once the deployment succeeds, open the published site and repeat the
calculation or action that failed.

## Follow a calculation

1. [main.ts](../src/ui/main.ts) connects the form, result panel and history.
2. [DimensionInputParser](../src/ui/DimensionInputParser.ts) validates the
   inputs and creates a dimension with its tolerance.
3. [CalculatorController](../src/ui/CalculatorController.ts)
   [recenters asymmetric measurements](../src/ui/recenterMeasurement.ts)
   for the lookup and keeps the original inputs for history. The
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

## Apply the coding standard

Use the [coding standard](coding-standard.md) for design and refactoring.
These conventions apply to the calculator.

**TypeScript.** Use named exports and relative imports without the
extension. Match the filename to the main class or function, as in
`Dimension.ts` and `setIcon.ts`. Indent with four spaces and end
statements with semicolons. Follow nearby code for quote style.
Use the [glossary](../GLOSSARY.md) for names and the
[documentation guide](documentation-guide.md#decide-what-needs-a-comment)
for comments.

**Measurements.** Keep domain values independent of the browser. Use
named factories such as `ToleranceWidth.fromMicrometres` to convert
inputs to millimetres. Keep form validation separate from domain rules.
For example, [DeviationTolerance](../src/DeviationTolerance.ts) allows
equal deviations while the form requires a positive width.

**Matching.** Use [DimensionRange](../src/DimensionRange.ts) to express
which endpoints a table row includes. Keep each standard's rules in its
identifier. Preserve the [matching order](decisions/matching-order.md)
and [grade comparison](decisions/grade-rounding.md) during refactoring.
[Verify a worked example](documentation-guide.md#verify-a-worked-example)
when changing a calculation.

**Browser behaviour.** Pass the controller only the view methods it
needs. The [controller tests](../tests/ui/CalculatorController.test.ts)
show how to check the result without a browser. Preserve the original
measurement for [history](decisions/history-lifetime.md) and keep
display rounding out of the lookup.

### Choose a unit test example

Use the [unit testing conventions](coding-standard.md#write-focused-unit-tests)
when adding a case. Choose an example that fits the behaviour you want
to describe.

- [Chained identifier](../tests/ChainedToleranceStandardIdentifier.test.ts)
  groups shared conditions under `When` and `And`. It uses `Should` and
  `Should not` to describe the result and each interaction separately.
- [Chained ISO 2768 and ISO 286 identifier](../tests/ChainedIso2768AndIso286ToleranceStandardIdentifier.test.ts)
  gives the nominal dimension of 12 mm in the group name. A name such as
  `Matches ISO 2768-m for ±0.2 mm` then gives the result and the input.
  The opening comment names the factory that builds the chain.
- [DimensionRange](../tests/DimensionRange.test.ts) groups cases by
  factory and checks both endpoints.
- [ISO 286 boundary suite](../tests/Iso286GradeBoundary.test.ts) uses a local
  helper to keep signed deviations visible in each regression test.
- [Tolerance coverage](../tests/ToleranceCoverageChecker.test.ts) uses
  named rows in `test.each` to distinguish upper and lower limits.
- [Calculator controller](../tests/ui/CalculatorController.test.ts)
  combines a real identifier with mock views and checks that restoring
  a calculation leaves history unchanged.

The chained ISO suite also shows
[when to explain a test](coding-standard.md#explain-the-reasoning-behind-a-test).
The test uses 0 mm because it falls outside the nominal size ranges of
both [ISO 2768-1:1989](iso-2768-1-1989.md#linear-dimensions) and
[ISO 286-1:2010](iso-286-1-2010.md#international-tolerance-grades).
A short comment records each limit beside the test.

```typescript
// ISO 2768 lower nominal size limit is 0.5 mm.
// ISO 286 lower nominal size limit is above 0 mm.
```

## Design and licenses

The site uses [Primer](https://primer.style/product/) as a visual reference.
The source link uses the official black and white Invertocat SVGs from
[GitHub’s Brand Toolkit](https://brand.github.com/foundations/logo).
The Invertocat is a trademark of GitHub, Inc.

The [postbuild script](../scripts/copy-licenses.mjs) copies the project
license and Vite's notices to `dist/LICENSE` and `dist/VITE-LICENSE.md`.
