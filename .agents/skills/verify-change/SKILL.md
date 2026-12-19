---
name: verify-change
description: Check a change against its expected outcome and report the evidence before review.
---

Identify the revision or working tree under test. Read the diff and the
issue or request. Use [Verification](../../../docs/contributing/verification.md)
to select the checks that apply.

1. Match each expected outcome to a test, example or manual check. For
   a regression, compare the failing case with the corrected result when
   the original is available.
2. Run the checks. For a failure, capture the smallest useful reproduction.
   Distinguish a failed check from one you could not run.
3. Check whether the tested files changed during verification. Rerun any
   affected checks before relying on earlier results.

Report the evidence for each outcome, any failures and what remains
unverified. Leave fixes to a separate request unless already in scope.
