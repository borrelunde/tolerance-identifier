---
name: commit
description: Organise working changes into focused Git commits or propose a commit split.
---

Follow [Commits](../../../docs/contributing/commits.md). Inspect the
branch, index, working tree and untracked files. Match each intended
change to the request.

1. Group related hunks by purpose. Preserve unrelated edits and their
   staging state. If the changes overlap and you cannot separate them
   reliably, explain the conflict before touching the index.
2. For a proposal, return the groups and suggested subjects. For a commit,
   check the [branch](../../../docs/contributing/branches.md#start-a-branch)
   before staging.
3. Compare each proposed diff with the intended group. If unrelated
   changes are already staged, isolate the group or stop before committing.
   Write the message from the diff.
4. After each commit, compare its subject, changed paths and patch with
   the intended group. Check that unrelated work and its staging state
   are intact before moving on.

Report the commit IDs, subjects and any work left over.
