# Pull requests

Open a pull request to `master` for each change. Prefer small pull
requests that a reviewer can assess in one sitting. Keep the tests and
documentation with the behaviour they describe.

## Check the branch

[Verify the change](verification.md) and review the full diff before
pushing. Check for unrelated edits and generated files.

```sh
git fetch origin
git diff origin/master...HEAD
```

Once the diff is ready, push the branch with `git push -u origin HEAD`.

## Write the title and description

Use a [Conventional Commit](commits.md) title that describes the whole
change. Leave the PR number for the
[squash commit](merging.md#write-the-squash-commit).

Use the [pull request template](../../.github/pull_request_template.md).
Apply relevant labels and link the issue. Use `Closes #123` only if
merging will resolve that issue.

- **Summary** — Explain what changes and why.
- **Verification** — Show what happened before and after. Include relevant
  test results, manual checks and any gaps. For a calculation, give the
  inputs, units and expected and actual results. Use screenshots when
  they clarify a visible change.
- **Risks** — Describe affected users, migration steps and anything that
  makes the change hard to reverse. Omit this section if none apply.

## Request review

Open a draft for early feedback. Mark it ready when the work is complete.
Keep the description current and [address feedback](review.md#address-feedback)
as the pull request evolves.

[Back to the contribution workflow](../../CONTRIBUTING.md#workflow)
