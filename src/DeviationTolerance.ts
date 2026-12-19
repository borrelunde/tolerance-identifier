import {Tolerance} from "./Tolerance";

/**
 * Stores signed deviations from the nominal dimension. For example, a 12 mm
 * dimension with deviations of +0.018 mm and 0 mm permits 12 to 12.018 mm.
 */
export class DeviationTolerance implements Tolerance {

    /**
     * The constructor is private so callers choose the factory that matches
     * their units. Both factories pass deviations in millimetres.
     *
     * @param upper the maximum size minus the nominal dimension, in millimetres.
     * @param lower the minimum size minus the nominal dimension, in millimetres.
     * @throws Error if either deviation is not finite.
     * @throws Error if the upper deviation is less than the lower deviation.
     */
    private constructor(private readonly upper: number, private readonly lower: number) {
        // The fields are assigned via parameter properties.
        // Guard against non-finite deviations.
        if (!Number.isFinite(upper) || !Number.isFinite(lower)) {
            throw new Error("Both upper and lower bounds must be finite numbers.");
        }
        // Equal deviations are allowed and give a tolerance width of zero.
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