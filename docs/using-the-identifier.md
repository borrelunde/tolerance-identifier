# Using the identifier

[Open the calculator](https://borrelunde.github.io/tolerance-identifier/)
and enter the nominal dimension and tolerance in millimetres. You can use a
decimal point or comma. Choose **Identify tolerance** to see the result.

See the [glossary](../GLOSSARY.md) for the difference between tolerance
magnitude and width, and between a class and a grade.

## Choose the input mode

**Symmetric** applies the same tolerance in both directions. For a drawing
marked **25 ±0.2 mm**, enter `25` for the nominal dimension and `0.2` for
the tolerance. The permitted sizes run from 24.8 to 25.2 mm. The tolerance
width is 0.4 mm, and the match is **ISO 2768-m** (medium).

**Deviations** lets you enter each signed offset separately. For a **12 mm**
dimension with an upper deviation of **+0.018 mm** and a lower deviation
of **0 mm**, enter `12`, `+0.018` and `0`. The permitted sizes run from
12 to 12.018 mm. The width is 0.018 mm (18 µm), which matches **ISO 286
grade IT7**.

If the deviations are asymmetric, switching to **Symmetric** leaves the
tolerance blank. Entering half the width would shift the permitted limits.

The nominal dimension must be positive and at most 4000 mm. Use up to six
decimal places. The upper deviation must exceed the lower one, and the
minimum size cannot be negative.

**Load example** previews a measurement. **Reset** restores 25 ±0.2 mm.
**Copy result** copies the displayed measurement, match, limits and width.
After editing, submit again to update the previous result.

## How the identifier chooses a match

1. The identifier looks up the nominal dimension in
   [ISO 2768-1](iso-2768-1-1989.md). It selects the widest class whose
   upper and lower deviations both fit within your limits.
2. If no class fits, it checks [ISO 286-1](iso-286-1-2010.md) grades IT10
   through IT6. It selects the widest grade that fits the difference
   between your two deviations. A grade describes only the width of the
   tolerance zone.
3. If neither table has a match, the calculator still shows your size limits.

The drawing and sizes reflect your input. The matching standard may allow
less variation. For example, **25 ±0.21 mm** still matches the medium
class, which allows ±0.2 mm.

## Compare standards

Open **Standards** to compare ISO 2768 deviations in millimetres with
ISO 286 widths in micrometres. Each row includes its upper limit.
“From” includes the lower limit and “Over” excludes it. A dash means
that a class or grade is unavailable. Scroll a table sideways on narrow
screens to see all columns.

<details>
<summary>See the reference tables</summary>

![Standards page showing ISO 2768 deviations, the unavailable classes and the ISO 286 width headings](images/standards.png)

</details>

## Reuse a calculation

**History** keeps the last 20 calculations you submitted. Choose **Use again**
to restore one. Loading an example or restoring a calculation leaves the list
unchanged. **Clear history** removes all entries. Refreshing the page clears it.

<details>
<summary>See history on a phone</summary>

![Three submitted calculations in newest-first order with Use again and Clear history controls](images/history.png)

</details>
