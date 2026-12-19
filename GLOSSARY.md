# Tolerance Identifier glossary

Tolerance Identifier finds an ISO **tolerance class** or **tolerance grade**
that fits the **size limits** on a drawing.

## Measurements

**Measurement** — A **nominal dimension** and its **tolerance**, such as
25 ±0.2 mm.

**Nominal dimension** — The reference size from which you measure each
**deviation**. In 25 ±0.2 mm, the nominal dimension is 25 mm.

_Use “nominal dimension” in project prose. ISO tables also use “nominal
size” and “nominal length”._

**Tolerance** — The variation in size a drawing permits.

**Deviation** — A signed offset from the **nominal dimension**. Both
**deviations** can have the same sign.

**Upper deviation** — The maximum permitted size minus the
**nominal dimension**.

**Lower deviation** — The minimum permitted size minus the
**nominal dimension**.

**Size limits** — The minimum and maximum permitted sizes. For 25 ±0.2 mm,
the limits are 24.8 mm and 25.2 mm.

## Tolerance zones

**Tolerance zone** — The interval between the **size limits**, including
both limits.

**Symmetric tolerance** — A **tolerance** whose **deviations** have equal
magnitude and opposite signs. For ±0.2 mm they are +0.2 mm and −0.2 mm.

**Asymmetric tolerance** — A **tolerance** whose **tolerance zone**
is off-centre relative to the **nominal dimension**. For example, a 12 mm
dimension with deviations of +0.018 mm and 0 mm permits sizes from 12 to
12.018 mm.

**Tolerance magnitude** — The value after ± in a **symmetric tolerance**.
In 25 ±0.2 mm, the magnitude is 0.2 mm.

**Tolerance width** — The **upper deviation** minus the **lower deviation**.
In 25 ±0.2 mm, the width is 0.4 mm, twice the **tolerance magnitude**.

_Avoid “tolerance” alone when the distinction between magnitude and width matters._

## ISO classes and grades

**Nominal size range** — The set of **nominal dimensions** in one row of
a standard’s table. “From” includes the lower bound, “over” excludes it
and “up to” includes the upper bound.

**General tolerance** — A **tolerance** that applies when a drawing gives
no individual tolerance for a dimension.

**Tolerance class** — An [ISO 2768-1:1989](docs/iso-2768-1-1989.md)
category that specifies permissible **deviations** for a
**nominal size range**. The four classes are f (fine), m (medium), c (coarse) and
v (very coarse).

**Tolerance grade** — A code for the **tolerance width** in a given
**nominal size range** under [ISO 286-1:2010](docs/iso-286-1-2010.md).
At 12 mm, International Tolerance grade 7 (IT7) specifies a width of
18 µm (0.018 mm) wherever the **tolerance zone** lies.

_Use “class” for ISO 2768 and “grade” for ISO 286 in calculator results._

## Matching and results

**Recentered measurement** — A **symmetric tolerance** around the midpoint
of the original **size limits**. For example, 12 mm with deviations of
+0.018 mm and 0 mm becomes 12.009 ±0.009 mm. The calculator uses this
midpoint to select the row in each table.

**Coverage** — The entered **size limits** contain the entire
**tolerance zone** of an ISO 2768 class. At 25 mm, ±0.21 mm covers the medium
class (±0.2 mm).

**Match** — The widest **tolerance class** the entered limits cover or,
if none qualifies, the widest supported **tolerance grade** that fits the
entered **tolerance width**.

**No match** — A valid **measurement** for which no supported class or
grade fits. The **size limits** and **tolerance width** still apply.

**Reference** — The standard, part and edition behind a **match**, such
as ISO 2768-1:1989 or ISO 286-1:2010.

**Designation** — The name shown for a **match**, such as ISO 2768-m
or ISO 286.

**Classification** — The class name or grade shown alongside the
**designation**, such as Medium or IT7.
