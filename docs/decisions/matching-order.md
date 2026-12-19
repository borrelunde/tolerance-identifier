# Prefer the widest general tolerance that fits

Several classes or grades may fit a drawing. [Issue #10](https://github.com/borrelunde/tolerance-identifier/issues/10)
requires the widest suitable match and gives ISO 2768 priority. A search
for the widest width across both standards could return a grade even
when a general tolerance applies.

The [factory](../../src/ToleranceStandardIdentifierFactory.ts) puts
ISO 2768 first. If no class fits, ISO 286 checks the supported grades.
The issue suggested a chain of responsibility. The implementation uses
that pattern, but the priority rule would also hold with a direct fallback.

The [chained tests](../../tests/ChainedIso2768AndIso286ToleranceStandardIdentifier.test.ts)
cover both routes. The [later recentering change](https://github.com/borrelunde/tolerance-identifier/pull/61)
applies before either lookup. Preserve the entered size limits even when
the selected match allows less variation.
