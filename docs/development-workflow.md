# Development workflow

## Start a focused branch

Fetch the latest changes and create a branch from `origin/master`. For
example, to correct a tolerance calculation, start in a clean checkout
and run these commands.

```sh
git fetch origin
git switch --no-track -c fix/tolerance-calculation origin/master
```

Give each branch one purpose. If a refactor can be reviewed independently,
submit it first and start the next branch from the merged result.

## Make small commits

Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
Use a subject such as `fix(iso-286): handle exact tolerance widths`.
Keep a behaviour change and its regression test together. Put pure renames,
moves and formatting in separate commits so reviewers can see the logic
that changed.

Update affected documentation and examples. Record notable user-visible
changes under Unreleased in the [changelog](../CHANGELOG.md). For a breaking
change, use `!` before the colon in the commit subject and explain how
callers can migrate.

## Check the change

Use Node.js 22.12 or later and npm. Run `npm ci` in a fresh checkout or
after dependency changes. For code changes, run `npm test -- --runInBand`
and `npm run build`, then `npm run verify-build`. For changes to the site
or its assets,
[check the production build](development.md#check-the-production-build)
under the GitHub Pages path. For documentation, verify links and examples
against the branch. Describe any manual checks and any checks you could not run.

Stage only the intended paths. Review `git diff --cached` and run
`git diff --cached --check` before committing. Check `git status --short`
for missing files and generated output. Review the complete pull request
with `git diff origin/master...HEAD` before pushing your branch.

## Review and squash

All changes to `master` go through pull requests. Use a Conventional Commit
title that describes the whole change. Explain the reason, the result and
how you checked it. Include screenshots when they help reviewers.

Resolve review feedback and wait for required checks to pass. If the base
changes, review the updated diff and rerun affected checks. Choose **Squash
and merge** and confirm the final subject matches the pull request title.
Preserve any breaking-change marker and migration instructions in the
squash commit. Fetch the updated `master` before starting the next branch.

After the merge, check the [deployment](development.md#deploy-to-github-pages)
in **Actions** and verify the change on the published site.
