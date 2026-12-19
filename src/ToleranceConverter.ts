import {Tolerance} from "./Tolerance";
import {ToleranceWidth} from "./ToleranceWidth";

/**
 * Utility class for converting tolerances.
 */
export class ToleranceConverter {
    /**
     * Calculates the width of the tolerance zone.
     *
     * @param tolerance the signed upper and lower deviations in millimetres.
     * @returns a tolerance width equal to the upper deviation minus the lower deviation.
     */
    public static convertToleranceToToleranceWidth(tolerance: Tolerance): ToleranceWidth {
        return ToleranceWidth.fromMillimetres(tolerance.getUpper() - tolerance.getLower());
    }
}