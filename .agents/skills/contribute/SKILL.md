---
name: contribute
description: Follow the project workflow for a new contribution or resume work on an issue, branch or pull request.
---

Identify the requested outcome and stopping point. If the user asks only
for a plan, draft, review or status, stop after delivering it. Publish
or merge only when the request includes that work.

Use the [contribution workflow](../../../CONTRIBUTING.md) to find the
first unfinished step. Compare the request with the working tree, branch
diff and any linked issue or PR. Check which revision earlier reviews
and test results cover.

Continue on the open PR for this change. After a failed check, inspect
the failure and resume from the affected step. If the PR has merged,
check cleanup, deployment and the [linked issue checklists](../../../docs/contributing/verification.md#update-the-issue-checklist).

Use only the skills needed for the remaining work.

- **Plan** — Use [create-issue](../create-issue/SKILL.md) if the work
  needs a new issue. [Plan the change](../../../docs/contributing/planning.md)
  and prefer separate branches and PRs for independent changes.
- **Implement** — Confirm the [branch](../../../docs/contributing/branches.md)
  before editing. Use [write-documentation](../write-documentation/SKILL.md)
  for guides and reference material, [write-well](../write-well/SKILL.md)
  for other prose and [verify-change](../verify-change/SKILL.md) for
  evidence. Use [commit](../commit/SKILL.md) for each finished change.
- **Submit** — Use [create-pr](../create-pr/SKILL.md) to prepare the PR
  and [review-change](../review-change/SKILL.md) to assess the result.
  After revisions, revisit the affected checks and findings.
- **Integrate** — Use [merge-pr](../merge-pr/SKILL.md) to follow an
  authorised merge through cleanup and deployment.

Report the result and where the work stopped. Include relevant links,
verification results and any outstanding decisions.
