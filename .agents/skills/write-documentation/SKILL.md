---
name: write-documentation
description: Plan, write or review the README, guides, procedures, standards references and worked examples for Tolerance Identifier.
---

# Write documentation

Apply [write-well](../write-well/SKILL.md) to the prose. Follow the
[documentation guide](../../../docs/documentation-guide.md) for code
comments, examples and where to put longer explanations.

## Choose what belongs

What does the reader already know? What do they need to decide or do?
Start with the answer. Keep the full explanation in one place and link
to it where readers need it.

Compare procedures with the scripts and automation that run them.
Check descriptions of the calculator against the interface, code and
tests. Resolve discrepancies where the evidence is clear. Flag any
that remain.

## Make answers easy to find

Group the page by the reader’s questions. Use headings that distinguish
the choices. Put each condition, warning or exception beside the choice
it affects.

For a list of guides, start each bullet with the linked title and say
when to use it. Here’s how that might look in the README.

```markdown
- [Using the identifier](docs/using-the-identifier.md) explains how to enter signed deviations.
- [Development guide](docs/development.md) shows how to run the site locally.
```

Use a table when readers need to compare options or look up values.

## Guide a task

Lead with the simplest supported route. If a maintained command handles
several steps, show it first. Explain when an alternative helps.

Give prerequisites and the starting directory or screen. In a sequence,
give each action its own step. Use exact commands and interface labels.
Show what success looks like and what each check proves.

## Explain rules and worked examples

Label each independent rule. Separate requirements from examples and
rationale. Explain how to check compliance where useful. If the source
leaves a case open, say so when it affects the reader’s decision.

Distinguish what a standard specifies from how the calculator chooses a
match. Give the inputs, units and expected result. Check the relevant
row in [ISO 2768-1:1989](../../../docs/iso-2768-1-1989.md) or
[ISO 286-1:2010](../../../docs/iso-286-1-2010.md) and cite the edition.

For example, 25 ±0.2 mm has a tolerance width of 0.4 mm. The ISO 2768-1
row for over 6 mm up to 30 mm gives permissible deviations of ±0.2 mm
for class m. The calculator selects m because it is the widest class
the entered limits cover.

## Review as the reader

Scan the headings and labels alone. Can readers find the right route
and see the simplest way to complete it first?

Walk through the steps from the stated starting point. Can readers
follow each action without guessing what happened between steps?
Check commands, paths, links and expected results against the branch.
After moving a section, check incoming links. Update screenshots and
alternative text when a visible step or result changes. See the
[maintenance guidance](../../../docs/documentation-guide.md#keep-instructions-and-images-current).
