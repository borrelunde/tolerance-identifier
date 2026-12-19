---
name: verify-change
description: Check a change against its expected outcome and report the evidence before review.
---

Identify the revision or working tree under test. Read the diff and the
issue or request. Choose [checks](../../../docs/contributing/verification.md)
that cover the affected behaviour. For a prose edit, check the links,
examples and claims it touches.

1. Match each expected outcome to a test, example or manual check. For
   a regression, compare the failing case with the corrected result when
   the original is available.
2. Reuse a result when you can trace it to the same inputs and conditions.
   Check for relevant changes to files, dependencies or configuration.
   Run missing checks. If inputs change before or during verification,
   repeat only the affected checks.
3. For a failure, capture the smallest useful reproduction. Distinguish
   a failed check from one you could not run. Fix only what the request
   covers.
4. [Update the issue checklist](../../../docs/contributing/verification.md#update-the-issue-checklist)
   as you verify each acceptance criterion. Read the issue back to
   confirm the update. For read-only tasks, report discrepancies
   without editing the issue.

Report the tested revision, evidence for each outcome and any gaps.
Identify reused results so a reviewer can check their source.
