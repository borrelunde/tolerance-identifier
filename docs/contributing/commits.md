# Commits

Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
Use `type: description` or `type(scope): description` when a scope helps
identify the affected area.

```text
fix(iso-286): handle exact tolerance widths
docs: explain how to verify a calculation
```

Start the description with a lowercase verb in the imperative. Omit the
final full stop. Use the body to explain any reasoning that the subject
and diff leave unclear.

## Choose a type

| Type | Purpose |
| --- | --- |
| `feat` | Add functionality |
| `fix` | Correct a defect |
| `docs` | Update documentation |
| `refactor` | Restructure code without changing behaviour |
| `test` | Add or correct tests |
| `perf` | Improve performance |
| `style` | Change code formatting |
| `build` | Change dependencies or build tooling |
| `ci` | Change automation or deployment |
| `chore` | Perform other maintenance |

## Mark breaking changes

Put `!` before the colon, as in `feat!: expose dimension limits`.
Explain what breaks and how callers can migrate.

## Review the staged change

Prefer small commits that leave the project working. Keep a behaviour
change and its tests together. Separate unrelated renames, moves and
formatting.

Stage only the intended paths. Look for missing files, generated output
and whitespace errors before committing.

```sh
git status --short
git diff --cached
git diff --cached --check
```

[Back to the contribution workflow](../../CONTRIBUTING.md#workflow)
