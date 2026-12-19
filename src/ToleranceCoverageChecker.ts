import {Tolerance} from "./Tolerance";

/**
 * Compares tolerance zones at the same nominal dimension.
 */
export class ToleranceCoverageChecker {

    /**
     * Checks whether the inner tolerance fits entirely within the outer tolerance.
     *
     * Either or both limits may coincide. For example, ±0.2 mm covers
     * ±0.1 mm and ±0.2 mm, but cannot cover ±0.3 mm.
     *
     * @param outerTolerance the tolerance that sets the permitted limits.
     * @param innerTolerance the tolerance to check against those limits.
     */
    static covers(outerTolerance: Tolerance, innerTolerance: Tolerance): boolean {
        return outerTolerance.getUpper() >= innerTolerance.getUpper()
            && outerTolerance.getLower() <= innerTolerance.getLower();
    }
}
