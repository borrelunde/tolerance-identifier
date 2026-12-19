# Testing with Jest

Run `npm test` from the project root after
[installing the dependencies](development.md#run-the-website).
The repository includes Jest, ts-jest and the
[configuration](../jest.config.js). Jest reports the number of suites
and tests that passed. A successful run exits with code 0.

## Run one suite

To check the boundary between grades IT6 and IT7, run

```sh
npm test -- --runTestsByPath tests/Iso286GradeBoundary.test.ts
```

Expect four passing tests. If one fails, compare the expected grade
with the received grade and follow the file and line number in the output.

## Write a regression test

Create a file ending in `.test.ts` under `tests/` or one of its
subdirectories. A file ending in `.spec.ts` falls outside the project's
test pattern. Add a case to an existing suite when it already sets up
the public interface you need.

For example, the [boundary suite](../tests/Iso286GradeBoundary.test.ts)
uses `identify(upper, lower)` to check signed deviations in millimetres
at a nominal dimension of 12 mm. The row over 10 mm up to 18 mm in
[ISO 286-1:2010](iso-286-1-2010.md#international-tolerance-grades)
gives widths of 0.011 mm for IT6 and 0.018 mm for IT7.

```typescript
expect(identify(0.018, 0)).toEqual(Iso286ToleranceStandard.fromToleranceGrade('IT7'));
expect(identify(0.017999, 0)).toEqual(Iso286ToleranceStandard.fromToleranceGrade('IT6'));
```

The first case catches a rounding error that once rejected IT7 at its
exact width. The second checks that a width one nanometre below the
threshold still selects IT6.

1. Run the affected suite before fixing the bug. Confirm the failure
   shows the wrong result for your input.
2. Make the correction and rerun that suite. Check both sides of the
   boundary as well as the boundary itself.
3. Run `npm test` to check the other suites. Follow the
   [verification guide](contributing/verification.md) before review.
