# Architectural decisions

- [Matching order](matching-order.md) explains why a class can win over a grade.
- [Supported grades](supported-grades.md) traces the choice of IT6 through IT10.
- [Grade rounding](grade-rounding.md) explains how the identifier handles exact widths.
- [History lifetime](history-lifetime.md) describes what survives a page reload.

## Write a decision record

Write a short record when a design choice constrains future work and its
rationale would be hard to recover from the code.

Use a descriptive filename such as `store-history-in-memory.md`. Explain
the constraint, the alternatives you considered, what you chose and why.
Describe the consequences and link the relevant issue or pull request.

If the decision changes, link the old and new records so readers can
follow the reasoning.
