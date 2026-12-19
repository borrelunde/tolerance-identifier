# Documentation guide

Start with the task the reader came to finish. For code, go straight to
[deciding what needs a comment](#decide-what-needs-a-comment).

## Put the answer where readers look

Name the reader and the decision they face. A calculator user needs to
know why a measurement has no match. A contributor needs to know which
test demonstrates that result. Use the [guide index](README.md) to find
the right page. Keep one explanation of a rule and link to its heading
from other pages. Use the [glossary](../GLOSSARY.md) for shared terms.

## Write a procedure readers can check

State the prerequisites and starting location. Give one action per step
and tell readers what to expect. For example, to check an ISO 286 boundary
after [setup](development.md#run-the-website), start in the project root.

1. Run `npm test -- --runTestsByPath tests/Iso286GradeBoundary.test.ts`.
2. Check that Jest reports four passing tests, including the case just
   below the IT7 threshold.

Check the script name and arguments against [package.json](../package.json).
Compare the order and environment with the [workflow](../.github/workflows/ci-cd.yml).
Run the command from the stated directory. Make clear when CI runs a
broader check, such as the full test suite.

## Verify a worked example

Give the input, units and expected result. Keep signs on deviations and
distinguish a magnitude from a width. Cite the standard and edition.
Check the row endpoints, unavailable entries and any unit conversion.
Then try the example in the calculator and compare the limits and match.

For [25 ±0.2 mm](using-the-identifier.md#choose-the-input-mode),
[ISO 2768-1:1989](iso-2768-1-1989.md#linear-dimensions) gives class m
a deviation of ±0.2 mm over 6 mm up to 30 mm. That row includes 30 mm
and excludes 6 mm. The calculator chooses the widest class that fits.
For asymmetric inputs, check which row the midpoint selects.

## Keep instructions and images current

When a command, label or result changes, follow the procedure from the
beginning. Check incoming links after moving a page or renaming a heading.
Replace a screenshot if it shows an obsolete step or result. Write
alternative text that conveys the relevant action or result and update
it with the image.

## Decide what needs a comment

Start with the name. Prefer `nominalDimension` to `dim` and
`requiredWidthInMillimetres` to `width` when the unit matters. Use the
terms in the [glossary](../GLOSSARY.md) across code, comments and tests.

- **Classes and interfaces** — Describe the concept or responsibility.
  Name the standard and edition when they determine the behaviour.
- **Constructors and factory methods** — Explain what they create and
  what callers must supply. If a constructor is private, explain why
  callers use the factory.
- **Methods** — Document choices a reader could miss, such as which
  grade wins when several fit. A private method may need this too.
- **Simple getters** — Leave them uncommented when the name and return
  type already answer the reader's question.

For example, this getter from
[`Iso286ToleranceStandard`](../src/Iso286ToleranceStandard.ts) stands on its own.

```typescript
getToleranceGrade(): Iso286ToleranceGrade {
    return this.toleranceGrade;
}
```

## Write the summary first

Use a JSDoc block directly above the declaration. Start a method summary
with a verb such as *Finds*, *Checks* or *Creates*. Keep it to one short
sentence. Put examples, exceptions to a rule or reasons for a calculation
in a separate paragraph. Omit that paragraph when the summary is enough.

In [`Iso286ToleranceStandardIdentifier`](../src/Iso286ToleranceStandardIdentifier.ts),
the first sentence tells the caller which grade wins. The next paragraph
explains how the dimension and tolerance affect the choice.

```typescript
/**
 * Finds the widest ISO 286 grade that fits the tolerance width.
 *
 * The nominal dimension selects the row in the table. Only the width
 * of the tolerance zone affects the choice of grade within that row.
 *
 * @param dimensionWithTolerance the nominal dimension and its tolerance.
 * @returns the matching grade from IT6 to IT10, or null if none fits.
 */
```

## Describe inputs and outcomes

Leave a blank comment line before the tags. Use the types in the TypeScript
signature and spend the words in the comment on their meaning.

- `@param` — Use the exact parameter name and follow the order in the
  signature. Explain units, signs and bounds where they matter.
- `@returns` — Explain how to interpret the result, especially when
  `null`, `false` or several possible matches have a specific meaning.
- `@throws` — Name the error and state what triggers it.

A small example can prevent a unit or sign mistake. This one from
[`DimensionInputParser`](../src/ui/DimensionInputParser.ts) makes clear
that the user enters the magnitude of one deviation.

```typescript
/**
 * Reads a nominal dimension and a symmetric tolerance.
 *
 * For example, a magnitude of 0.2 mm gives deviations of +0.2 and −0.2 mm.
 *
 * @param nominalDimension the nominal dimension in millimetres.
 * @param toleranceMagnitude the positive value after the ± sign, in millimetres.
 * @throws InvalidDimensionInput if a field or the resulting size limits are invalid.
 */
```

## Keep explanations close to the code

Use a short `//` comment beside a decision whose reason may be easy to
miss. For example, [`DimensionForm`](../src/ui/DimensionForm.ts) explains
why it leaves the symmetric field empty for unequal deviations.

```typescript
// Halving an asymmetric interval would silently shift both limits.
```

## Choose where to put longer explanations

Keep the [README](../README.md) high-level. Describe the tool, give a
short example and link to the relevant guides.

- Put instructions and worked examples in the [user guide](using-the-identifier.md).
- Put setup, build and project structure in the [development guide](development.md).
- Keep detailed standard references in their own files under `docs/`.

Link to the relevant guide when a method would otherwise need a lengthy
explanation.

## Review before submitting

- Read each first sentence on its own. Does it explain the purpose?
- Check parameter names, units, examples and error conditions against the
  current code and tests.
- Remove comments that repeat the code or describe behaviour that has changed.
