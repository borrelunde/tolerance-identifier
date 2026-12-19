# Allow for floating-point rounding at grade boundaries

At 12 mm, ISO 286-1:2010 gives IT7 a width of 18 µm. Converting that
width to millimetres and subtracting two entered deviations can produce
slightly different floating-point values. A strict comparison once
selected IT6 for +0.018 mm and 0 mm.

The [boundary fix](https://github.com/borrelunde/tolerance-identifier/commit/e5cb5594b01eadd859397239e2e59cd07990af40)
requires a positive width and allows a shortfall of
`Number.EPSILON` times the largest of the two absolute deviations and
the required width. The [comparison](../../src/Iso286ToleranceStandardIdentifier.ts)
therefore depends on the scale of the operands.

Rounding to the nearest micrometre would also accept 0.017999 mm for
IT7. The [boundary tests](../../tests/Iso286GradeBoundary.test.ts)
require IT6 there and IT7 for both 0.018 − 0 mm and 0.028 − 0.010 mm.
The fix records the regression but gives no general error bound for
future input precisions.
