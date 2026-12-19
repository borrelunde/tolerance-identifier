import {Tolerance} from "./Tolerance";
import {ToleranceWidth} from "./ToleranceWidth";

/**
 * Utility class for converting tolerances.
 */
export class ToleranceConverter {
    /**
     * Calculates the tolerance width as the upper deviation minus the lower deviation.
     */
    public static convertToleranceToToleranceWidth(tolerance: Tolerance): ToleranceWidth {
        return ToleranceWidth.fromMillimetres(tolerance.getUpper() - tolerance.getLower());
    }
}