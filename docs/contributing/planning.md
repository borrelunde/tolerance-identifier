# Planning a change

Read the issue, relevant guides, code and tests. Identify what should
change, what must stay the same and how to verify both. Resolve open questions
that could affect the outcome before you start.

## Divide the work

Prefer small steps that each deliver one testable behaviour. Keep the
implementation, tests and documentation for that behaviour together.

For example, adding saved calculations could start with saving and
reopening one measurement. Deleting a saved measurement can follow in a
separate pull request.

For larger changes, agree on the approach, link dependent issues and
test uncertain assumptions early. If a refactor can stand on its own,
submit it first.

## Record decisions as you go

- Keep the [issue](issues.md) current so another contributor can pick up
  the work.
- Define new domain terms in the [glossary](../../GLOSSARY.md).
- Explain local choices [beside the code](../documentation-guide.md#keep-explanations-close-to-the-code).
- Record lasting [architectural decisions](../decisions/README.md) when
  future contributors will need to understand the trade-offs.

[Back to the contribution workflow](../../CONTRIBUTING.md#workflow)
