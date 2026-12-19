import {Dimension} from "./Dimension";
import {Tolerance} from "./Tolerance";

/**
 * Represents a nominal dimension and its permitted deviations.
 * Both deviations are signed. If both are negative, even the maximum
 * size is smaller than the nominal dimension.
 */
export class DimensionWithTolerance {

    /**
     * Private constructor to enforce the use of the factory method.
     */
    private constructor(private readonly dimension: Dimension,
                        private readonly tolerance: Tolerance) {
        // The fields are assigned via parameter properties.
    }

    /**
     * Combines a nominal dimension with its permitted deviations.
     *
     * @param dimension the nominal dimension before either deviation is applied.
     * @param tolerance the permitted deviations from the nominal dimension.
     */
    static fromDimensionAndTolerance(dimension: Dimension, tolerance: Tolerance): DimensionWithTolerance {
        return new DimensionWithTolerance(dimension, tolerance);
    }

    getDimension(): Dimension {
        return this.dimension;
    }

    getTolerance(): Tolerance {
        return this.tolerance;
    }

    getMinimumSize(): Dimension {
        const minimumSizeInMillimetres = this.dimension.getMillimetres() + this.tolerance.getLower();

        return Dimension.fromMillimetres(minimumSizeInMillimetres);
    }

    getMaximumSize(): Dimension {
        const maximumSizeInMillimetres = this.dimension.getMillimetres() + this.tolerance.getUpper();

        return Dimension.fromMillimetres(maximumSizeInMillimetres);
    }
}
