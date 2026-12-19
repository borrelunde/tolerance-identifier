# Limit the ISO 286 lookup to IT6 through IT10

[Issue #5](https://github.com/borrelunde/tolerance-identifier/issues/5)
suggested covering a useful subset of the grades in
[ISO 286-1:2010](../iso-286-1-2010.md#international-tolerance-grades).
It proposed IT6 through IT10. The
[table implementation](https://github.com/borrelunde/tolerance-identifier/commit/7be56da81899fb58506c94a8f368ad49d3da840c)
adopted those columns. The discussion leaves the exact cutoff unexplained.

The [lookup table](../../src/iso-286-table.ts) omits the other grades
and marks IT6 unavailable above 500 mm. A width below IT6 can therefore
give **No match** even when a narrower grade exists in the reference.
Supporting further grades could also change existing results because
the widest supported grade that fits wins. Check the
[identifier tests](../../tests/Iso286ToleranceStandardIdentifier.test.ts)
and Standards page together if the range changes.
