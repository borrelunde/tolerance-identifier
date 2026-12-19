# Verifying a change

## Test one behaviour at a time

Prefer test-driven development. For a bug, reproduce the failure first.

1. Write a test through a public interface. Confirm it fails for the
   expected reason.
2. Make the smallest change that passes the test.
3. Refactor and rerun the test before moving on.

For a calculation, check the result against the relevant standard and
edition. Test values on both sides of a boundary as well as the boundary
itself. The [ISO 286 grade tests](../../tests/Iso286GradeBoundary.test.ts)
show how to check widths at and just below 18 µm.

## Check the code before review

Follow the [setup instructions](../development.md#run-the-website).
Run `npm ci` in a fresh checkout or after dependency changes. For code
changes, run these checks in order.

```sh
npm test -- --runInBand
npm run build
npm run verify-build
```

For changes to the site or its assets,
[check the production build](../development.md#check-the-production-build)
under the GitHub Pages path.

## Check the documentation

Run `npm run check:docs` from the project root after installing dependencies.
CI runs the same offline check. It checks local Markdown links, heading
anchors, images and the README picture sources. It flags skipped heading
levels, missing or extra spaces after heading markers and missing image
descriptions. It allows wide tables and long lines in examples.

Read each finding as a path, line number and reason. Check external links,
rendered tables, screenshot accuracy and the quality of alternative text
manually. Review commands and examples against the current behaviour.

Update affected guides and examples as you work. Follow the
[documentation guide](../documentation-guide.md). Check links, commands
and examples against the branch.

Record notable user-visible changes under Unreleased in the
[changelog](../../CHANGELOG.md#unreleased).

[Back to the contribution workflow](../../CONTRIBUTING.md#workflow)
