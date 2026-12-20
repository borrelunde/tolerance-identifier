# Using the identifier

[Open the calculator](https://borrelunde.github.io/tolerance-identifier/)
and enter the nominal dimension and tolerance in millimetres. You can use a
decimal point or comma. Choose **Identify tolerance** to see the result.

See the [glossary](../GLOSSARY.md) for the difference between tolerance
magnitude and width, and between a class and a grade.

## Which measurements can I check?

Enter a linear dimension above 0 mm and up to 4000 mm. For asymmetric
deviations, use the [midpoint](#why-the-drawing-shows-a-different-nominal-dimension)
to find the applicable row. Each upper endpoint is included.

| Reference | Lookup dimension | Available matches |
| --- | --- | --- |
| [ISO 2768-1:1989](iso-2768-1-1989.md#linear-dimensions) | From 0.5 mm up to 4000 mm | f, m, c and v. Class v starts over 3 mm. Class f ends at 2000 mm. |
| [ISO 286-1:2010](iso-286-1-2010.md#international-tolerance-grades) | Over 0 mm up to 3150 mm | IT6 through IT10. Above 500 mm only IT7 through IT10 are available. |

The calculator checks linear dimensions only. It cannot identify angular
tolerances, radii, chamfer heights, fits or the position of a tolerance zone.

To check a table row, choose the ISO reference in the footer. It opens
the corresponding table on the **Standards** page.

## Choose the input mode

**Symmetric** applies the same magnitude in both directions. For
**25 ±0.2 mm**, enter `25` for the nominal dimension and `0.2` for the
tolerance magnitude. The width is twice that magnitude.

**Deviations** lets you enter each signed offset separately. Enter the
upper deviation first. For the second example enter `12`, `+0.018` and
`0`. The calculator uses **12.009 ±0.009 mm** for the lookup. The width
of 0.018 mm equals 18 µm.

### Worked examples

All dimensions, deviations, limits and widths in this table are in
millimetres. Enter the value after ± in **Symmetric** mode or the two
values separated by / in **Deviations** mode.

| Nominal dimension | Magnitude or upper / lower | Minimum | Maximum | Width | Match |
| --- | --- | --- | --- | --- | --- |
| 25 | ±0.2 | 24.8 | 25.2 | 0.4 | ISO 2768-m |
| 12 | +0.018 / 0 | 12 | 12.018 | 0.018 | ISO 286 grade IT7 |
| 12 | +0.028 / +0.010 | 12.010 | 12.028 | 0.018 | ISO 286 grade IT7 |
| 12 | +0.017999 / 0 | 12 | 12.017999 | 0.017999 | ISO 286 grade IT6 |
| 25 | ±0.0001 | 24.9999 | 25.0001 | 0.0002 | No match |
| 30 | +0.4 / 0 | 30 | 30.4 | 0.4 | ISO 2768-f |
| 10 | +0.015 / 0 | 10 | 10.015 | 0.015 | ISO 286 grade IT6 |
| 25 | ±0.21 | 24.79 | 25.21 | 0.42 | ISO 2768-m |
| 25 | ±5 | 20 | 30 | 10 | ISO 2768-v |

Both deviations can have the same sign. At 12 mm, +0.028 mm and
+0.010 mm give a width of 0.018 mm and match IT7. With +0.017999 mm
and 0 mm the width falls just below IT7, so IT6 wins. Both midpoints
fall in the row over 10 mm up to 18 mm in ISO 286-1:2010.

If the deviations are asymmetric, switching to **Symmetric** leaves the
tolerance blank. Halving the width without also changing the nominal
dimension would shift the limits.

The nominal dimension must be positive and at most 4000 mm. Use up to six
decimal places. The upper deviation must exceed the lower one, and the
minimum size cannot be negative.

**Load example** previews a measurement. **Reset** restores 25 ±0.2 mm.
**Copy result** includes the original measurement, the recentered
measurement when applicable, the result, the size limits and the width.
After editing, submit again to update the previous result.

## Why the drawing shows a different nominal dimension

For asymmetric deviations, the calculator uses the midpoint of the size
limits as the nominal dimension and half the width as the tolerance
magnitude. **Recentered measurement** shows the original and equivalent
measurements. Your inputs and permitted sizes stay the same. The drawing
shows the measurement used to look up both standards.

<details>
<summary>See how the calculator recenters the 12 mm example</summary>

![The original 12 mm measurement and the drawing labelled 12.009 ±0.009 mm, both with limits of 12 to 12.018 mm](images/recentered-measurement.png)

</details>

Recentering can change which table row applies.

- **30 mm with +0.4 mm and 0 mm** becomes **30.2 ±0.2 mm**. The
  [ISO 2768-1:1989](iso-2768-1-1989.md#linear-dimensions) row over 30 mm
  up to 120 mm gives ±0.15 mm for fine and ±0.3 mm for medium. Only
  **fine** fits the limits of 30 to 30.4 mm.
- **10 mm with +0.015 mm and 0 mm** becomes **10.0075 ±0.0075 mm**.
  In the [ISO 286-1:2010](iso-286-1-2010.md#international-tolerance-grades)
  row over 10 mm up to 18 mm, **IT6** requires 11 µm and IT7 requires
  18 µm. The width of 15 µm fits IT6.

A midpoint can need seven decimal places even when you enter only six.
If it exceeds 4000 mm, the calculator shows **Outside supported range**
with the original limits and width and skips both lookups.

## How the identifier chooses a match

The calculator gives general tolerances priority and checks grades for
tighter measurements when no class fits. This order is a calculator rule.

1. The identifier looks up the nominal dimension shown on the drawing in
   [ISO 2768-1](iso-2768-1-1989.md). It selects the widest class whose
   upper and lower deviations both fit within your limits.
2. If no class fits, it checks [ISO 286-1](iso-286-1-2010.md) grades IT10
   through IT6. It selects the widest grade that fits the difference
   between your two deviations. A grade describes only the width of the
   tolerance zone.
3. If neither table has a match, the calculator still shows your size limits.

The matching standard may allow less variation than your input.
For example, **25 ±0.21 mm** still matches the medium class, which allows
±0.2 mm. For **25 ±5 mm**, the calculator selects the widest available
class, very coarse (±1 mm).

## Why did I get no match?

If the form reports an input error, correct the
[measurement](#choose-the-input-mode) and submit it again. For example,
an upper deviation of 0 mm and a lower deviation of +0.01 mm reverse
the size limits.

**No match** means the measurement is valid. At **25 ±0.0001 mm**,
the width is 0.0002 mm. Even class f needs ±0.1 mm and IT6 needs
0.013 mm of width. Neither fits. Check the [available matches](#which-measurements-can-i-check)
for gaps in the tables. **Outside supported range** means the midpoint
exceeded 4000 mm and the calculator skipped both tables.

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
to restore the original inputs, including signed deviations. Loading an
example or restoring a calculation leaves the list unchanged.
**Clear history** removes all entries. Refreshing the page clears it.

<details>
<summary>See history on a phone</summary>

![History shows the entered deviations and the recentered measurement together, with a Use again button](images/history.png)

</details>

## Switch themes

The calculator follows your device's light or dark mode. Use the sun or
moon button to choose a theme. Your browser remembers it across visits
unless it blocks site storage. To follow your device again, clear the
site's saved data and reload the page.
