# Reviewing a pull request

## Check the outcome

Compare the diff and verification results with the issue's acceptance
criteria or the pull request's stated goal. Check edge cases and look
for unintended changes. Reproduce the result if the evidence is unclear.

For a calculation, trace the example to the relevant standard and
edition. Check the units, signs and boundary values.

## Check the implementation

Review names against the [glossary](../../GLOSSARY.md). Look for
unnecessary complexity, duplication and unclear responsibilities.
Check that tests cover observable behaviour and that the documentation
matches the change.

## Give feedback

Explain the effect of each concern. Distinguish required corrections
from optional improvements. Track unrelated work separately.

## Address feedback

As the author, respond to each concern. Explain the reasoning behind
decisions and resolve discussions once addressed. Review the updated
diff and rerun affected checks after revisions or changes to `master`.

[Back to the contribution workflow](../../CONTRIBUTING.md#workflow)
