---
name: create-pr
description: Draft a pull request description or open a GitHub pull request for the current branch.
---

Follow [Pull requests](../../../docs/contributing/pull-requests.md).
Check the repository, source and target branches, and any existing PR
for that pair. If a PR is already open, link it and update it only
when the request includes that work.

1. Compare the full branch diff with the request and any linked issue.
   Flag any requested work missing from the commits before publishing.
2. Match prior verification results and review findings to the proposed
   diff. Use [verify-change](../verify-change/SKILL.md) for missing or
   outdated evidence. Include the results and any gaps in the PR.
3. Use the [title conventions](../../../docs/contributing/commits.md)
   and fill the [PR template](../../../.github/pull_request_template.md).
4. For a local draft, return the title and body. Push and publish only
   when asked to open a PR. If asked to open a draft on GitHub, keep
   it in draft status.

After publication, confirm the base, head commit, labels and issue links.
Return the PR URL and report any discrepancy.
