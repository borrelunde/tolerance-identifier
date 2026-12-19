import {Tolerance} from "./Tolerance";

/**
 * Stores signed deviations from the nominal dimension. For example, a 12 mm
 * dimension with deviations of +0.018 mm and 0 mm permits 12 to 12.018 mm.
 */
export class DeviationTolerance implements Tolerance {

    private constructor(private readonly upper: number, private readonly lower: number) {
        if (!Number.isFinite(upper) || !Number.isFinite(lower)) {
            throw new Error("Both upper and lower bounds must be finite numbers.");
        }
        if (upper < lower) {
            throw new Error("Upper bound must be greater than or equal to lower bound.");
        }
    }

    /**
     * Creates a tolerance from signed deviations in millimetres.
     *
     * @param upper the upper deviation in millimetres.
     * @param lower the lower deviation in millimetres.
     * @throws Error if either deviation is non-finite or the upper is below the lower.
     */
    static fromUpperAndLowerBoundsInMillimetres(upper: number, lower: number): DeviationTolerance {
        return new DeviationTolerance(upper, lower);
    }

    /**
     * Creates a tolerance from signed deviations in micrometres.
     *
     * @param upper the upper deviation in micrometres.
     * @param lower the lower deviation in micrometres.
     * @throws Error if either deviation is non-finite or the upper is below the lower.
     */
    static fromUpperAndLowerBoundsInMicrometres(upper: number, lower: number): DeviationTolerance {
        return new DeviationTolerance(upper * 0.001, lower * 0.001);
    }

    getUpper(): number {
        return this.upper;
    }

    getLower(): number {
        return this.lower;
    }
}