---
name: review-change
description: Review a working tree, branch or pull request for correctness and implementation quality.
---

Follow [Review](../../../docs/contributing/review.md). Identify the
comparison point and revision. For local work, include staged, unstaged
and relevant new files.

Review the same diff twice.

1. **Outcome** — Trace each acceptance criterion or requested outcome to
   behaviour and evidence. Look for a case that would disprove the claim.
2. **Implementation** — Inspect the changed code or prose in context.
   Check affected callers, tests and references for inconsistencies.

Report findings in order of consequence. Give the location, a concrete
failure or risk and the smallest useful correction. If you found no
defects, say so. Identify any gaps in coverage.

Return the review to the requester. Post feedback or edit files only
when the request includes that work.
