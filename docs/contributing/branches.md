# Branches

Make every change on a branch and open a pull request to `master`.
Never commit directly to `master`.

## Start a branch

Start in a clean working tree. Fetch the latest `master` and create a
branch from it.

```sh
git fetch origin
git switch --no-track -c fix/tolerance-rounding origin/master
```

Use `<type>/<short-description>` in lowercase. Choose a
[commit type](commits.md#choose-a-type) and separate words with hyphens.
Examples include `feat/calculation-history` and `docs/contribution-guides`.

## Keep branches small

Give each branch one purpose. Prefer short-lived branches. If one change
depends on another, start from the merged result when practical.

## Delete finished branches

After a squash merge, confirm the pull request includes your latest
commit. Switch to `master`, update it and delete the local branch. Delete
the remote branch if GitHub left it in place.

Git may refuse a local deletion after a squash because the original
commits have different IDs. Check for unmerged work before forcing
deletion. Make the same check before removing an abandoned branch.

[Back to the contribution workflow](../../CONTRIBUTING.md#workflow)
