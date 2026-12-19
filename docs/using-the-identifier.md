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
12 to 12.018 mm. The calculator uses **12.009 ±0.009 mm** for the lookup.
The width is 0.018 mm (18 µm), which matches **ISO 286 grade IT7**.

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
