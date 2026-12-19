import {Dimension} from "../Dimension";
import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {SymmetricalTolerance} from "../SymmetricalTolerance";

/**
 * Centers the lookup on the midpoint of the entered size limits.
 *
 * @param measurement a validated form measurement with up to six decimal places in millimetres.
 * @returns the equivalent symmetric measurement, or null if already symmetric.
 */
export function recenterMeasurement(measurement: DimensionWithTolerance): DimensionWithTolerance | null {
    const tolerance = measurement.getTolerance();
    if (tolerance.getUpper() === -tolerance.getLower()) {
        return null;
    }

    // Add whole nanometres before halving so an odd width keeps its half
    // nanometre and an exact midpoint stays on the correct table boundary.
    const nominal = Math.round(measurement.getDimension().getMillimetres() * 1_000_000);
    const upper = Math.round(tolerance.getUpper() * 1_000_000);
    const lower = Math.round(tolerance.getLower() * 1_000_000);
    const midpoint = (2 * nominal + upper + lower) / 2_000_000;
    const magnitude = (upper - lower) / 2_000_000;

    return DimensionWithTolerance.fromDimensionAndTolerance(
        Dimension.fromMillimetres(midpoint),
        SymmetricalTolerance.fromMillimetres(magnitude)
    );
}
