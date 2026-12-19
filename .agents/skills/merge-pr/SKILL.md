---
name: merge-pr
description: Check whether a pull request is ready, or merge it and verify the result.
---

Follow [Merging](../../../docs/contributing/merging.md).

Confirm the repository, PR number, target and reviewed head commit.
Check review threads, approvals and required checks for that revision.
For a **readiness check**, report the current status and stop.

When authorised to merge, follow these steps.

1. Wait for queued or running checks. Investigate failures, stalled
   checks and unresolved feedback. Address what the request covers.
   If you need a decision, permission or a fix outside the request,
   stop and explain what remains.
2. Recheck readiness before merging. If the head changed, review the
   new diff and verify the new revision first. Prepare the
   [squash commit](../../../docs/contributing/merging.md#write-the-squash-commit)
   from the final PR. Merge only the reviewed head SHA once ready.
3. Confirm the merge on GitHub. If the response is ambiguous, inspect
   the PR before retrying or cleaning up.
4. Follow the [branch cleanup guide](../../../docs/contributing/branches.md#delete-finished-branches).
   Preserve any local edits or branch tips beyond the merged work.
   Check linked issues and the [deployment](../../../docs/development.md#deploy-to-github-pages)
   for the merged revision.

Follow the deployment through completion. Report the merge commit,
branch cleanup, issue status and deployment result.
