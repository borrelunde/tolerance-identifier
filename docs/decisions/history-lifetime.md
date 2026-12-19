# Keep the last 20 submissions in page memory

[PR #23](https://github.com/borrelunde/tolerance-identifier/pull/23)
deliberately limits history to the current page. A user can restore a
measurement while comparing results. Reloading the page clears the list.

[CalculationHistory](../../src/ui/CalculationHistory.ts) keeps the newest
20 submissions. The [controller](../../src/ui/CalculatorController.ts)
restores the original inputs through the preview path. Loading an example
or restoring a calculation leaves the list unchanged, as the
[controller tests](../../tests/ui/CalculatorController.test.ts) show.

Browser session storage would survive a reload. Persistent storage could
also carry measurements across visits. Either would change the promised
lifetime. The PR documents the limit and verifies eviction on submission
21. It leaves the reason for choosing 20 open.
