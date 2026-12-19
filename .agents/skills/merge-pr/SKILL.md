---
name: merge-pr
description: Check whether a pull request is ready, or merge it and verify the result.
---

Follow [Merging](../../../docs/contributing/merging.md).

1. Confirm the repository, PR number, target and reviewed head commit.
   Check the live review threads, required approvals and checks for that
   revision. Stop and report any blockers. For a readiness check,
   return the result without merging.
2. When authorised to merge, prepare the subject and body from the final
   PR. Bind the merge to the reviewed head SHA. If the revision changes,
   review the new diff and checks before trying again.
3. Confirm the merge on GitHub. If the response is ambiguous, inspect
   the PR before retrying or cleaning up.
4. Follow the [branch cleanup guide](../../../docs/contributing/branches.md#delete-finished-branches).
   Preserve any local edits or branch tips beyond the merged work.
   Check linked issues and the [deployment](../../../docs/development.md#deploy-to-github-pages)
   for the merged revision.

Return the merge commit and report cleanup, issue and deployment status.
