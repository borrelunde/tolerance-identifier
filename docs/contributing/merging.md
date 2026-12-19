# Merging a pull request

Resolve [review concerns](review.md) and wait for all required checks to
pass on the latest revision. Confirm that the pull request targets
`master` and choose **Squash and merge**.

## Write the squash commit

Use the [Conventional Commit](commits.md) title followed by the pull
request number in parentheses. Check that the number appears exactly once.

```text
feat: display ISO tolerance reference tables (#22)
```

Keep useful context in the body. Remove temporary notes and redundant
commit summaries. Preserve any breaking-change marker and migration
instructions.

## After the merge

- [Delete the finished branch](branches.md#delete-finished-branches)
  locally and on GitHub.
- Check the [deployment](../development.md#deploy-to-github-pages) in
  **Actions**. Verify any visible change on the published site.
- [Update the issue checklist](verification.md#update-the-issue-checklist)
  for any criteria verified after the merge. Confirm that each verified
  criterion is ticked even if GitHub closed the issue automatically.
- Check that resolved issues have closed. Record any follow-up work
  separately.

[Back to the contribution workflow](../../CONTRIBUTING.md#workflow)
