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

## Update the issue checklist

Update each linked issue as you verify its acceptance criteria. GitHub
can close an issue with boxes still unticked.

1. Match each criterion to a passing test, worked example or manual check
   for the current change.
2. Open the current issue on GitHub. Tick only the boxes for criteria
   you have verified in full. If editing Markdown, change `- [ ]` to
   `- [x]` and save. Preserve the wording, unrelated tasks and other edits.
3. Reload the issue and confirm the intended boxes are ticked. If you
   cannot save or confirm the update, report the affected items and the
   evidence for each.

Leave failed, partial and untested criteria unticked. For example, if a
criterion requires a check on the published site, wait until you have
verified it there. If a revision invalidates earlier evidence, rerun
the affected checks and correct the checklist.

## Check the ISO tables and worked examples

Run `npm test -- --runTestsByPath tests/Documentation.test.ts` from the
project root. The full `npm test` command in CI includes this suite.
It compares the linear classes and IT6 through IT10 with the reference
tables, including range endpoints and unavailable cells. It also submits
the [worked examples](../using-the-identifier.md#worked-examples) through
the input parser and calculator and checks the limits, width and match.

Keep the examples in plain table cells. Use ± for a magnitude and a
slash between signed deviations. A failure names the input or the range
and column to inspect. Agreement between project files cannot establish
that the values are correct. For a calculation change, independently
verify the relevant row against the cited edition of the standard.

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
