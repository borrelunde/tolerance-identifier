# Using the identifier

Enter the nominal dimension and tolerance in millimetres. You can use a
decimal point or comma. Use up to six decimal places.

## Measurement inputs

**Symmetric** applies the same tolerance in both directions. For a drawing
marked **25 ±0.2 mm**, enter `25` for the nominal dimension and `0.2` for
the tolerance. The permitted sizes run from 24.8 to 25.2 mm. The tolerance
width is 0.4 mm, and the match is **ISO 2768-m** (medium).

**Deviations** lets you enter each signed offset separately. For a **12 mm**
dimension with an upper deviation of **+0.018 mm** and a lower deviation
of **0 mm**, enter `12`, `+0.018` and `0`. The permitted sizes run from
12 to 12.018 mm. The width is 0.018 mm (18 µm), which matches **ISO 286
grade IT7**.

The nominal dimension must be positive and at most 4000 mm. Use a positive
symmetric tolerance or an upper deviation greater than the lower one.
The minimum size cannot be negative.

## How the identifier chooses a match

1. The identifier looks up the nominal dimension in
   [ISO 2768-1](iso-2768-1-1989.md). It selects the widest class whose
   upper and lower deviations both fit within your limits.
2. If no class fits, it checks [ISO 286-1](iso-286-1-2010.md) grades IT10
   through IT6. It selects the widest grade that fits the difference
   between your two deviations. A grade describes only the width of the
   tolerance zone.
3. If neither table has a match, the result still includes your size limits.

The sizes reflect your input. The matching standard may allow
less variation. For example, **25 ±0.21 mm** still matches the medium
class, which allows ±0.2 mm.
