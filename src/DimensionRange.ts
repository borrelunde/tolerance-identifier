import {Dimension} from './Dimension';

/**
 * Represents the nominal size range of a tolerance table row.
 * A nominal dimension selects the row if it falls within that range.
 */
export class DimensionRange {

    /**
     * The constructor is private so callers choose a factory that specifies
     * whether the range includes its lower endpoint.
     *
     * @param lower the lower endpoint of the nominal size range.
     * @param upper the inclusive upper endpoint of the range.
     * @param strategy the rule for deciding whether a dimension belongs to the range.
     */
    private constructor(private readonly lower: Dimension,
                        private readonly upper: Dimension,
                        private readonly strategy: ContainmentStrategy) {
        // The fields are assigned via parameter properties.
    }

    /**
     * Creates a range that includes both endpoints.
     *
     * For example, 3 mm belongs to the range from 0.5 mm up to 3 mm.
     *
     * @param lower the inclusive lower endpoint.
     * @param upper the inclusive upper endpoint.
     */
    static fromAndUpTo(lower: Dimension, upper: Dimension): DimensionRange {
        return new DimensionRange(lower, upper, new LowerBoundInclusiveContainmentStrategy());
    }

    /**
     * Creates a range that excludes the lower endpoint and includes the upper.
     *
     * For example, 3 mm falls outside the range over 3 mm up to 6 mm.
     *
     * @param lower the exclusive lower endpoint.
     * @param upper the inclusive upper endpoint.
     */
    static fromOverAndUpTo(lower: Dimension, upper: Dimension): DimensionRange {
        return new DimensionRange(lower, upper, new LowerBoundExclusiveContainmentStrategy());
    }

    containsDimension(dimension: Dimension): boolean {
        return this.strategy.containsDimension(dimension, this.lower, this.upper);
    }

    getUpperBound() {
        return this.upper;
    }

    getLowerBound() {
        return this.lower;
    }
}

/**
 * Determines which nominal dimensions belong to a range.
 * Both strategies include the upper endpoint.
 */
interface ContainmentStrategy {
    containsDimension(dimension: Dimension, from: Dimension, to: Dimension): boolean;
}

/**
 * Includes the lower endpoint, such as the minimum linear dimension
 * of 0.5 mm in ISO 2768-1:1989.
 */
class LowerBoundInclusiveContainmentStrategy implements ContainmentStrategy {
    containsDimension(dimension: Dimension, lower: Dimension, upper: Dimension): boolean {
        return dimension.greaterThanOrEqual(lower) && dimension.lessThanOrEqual(upper);
    }
}

/**
 * Leaves a shared endpoint in the preceding range so that a nominal
 * dimension on the boundary selects only one row.
 */
class LowerBoundExclusiveContainmentStrategy implements ContainmentStrategy {
    containsDimension(dimension: Dimension, lower: Dimension, upper: Dimension): boolean {
        return dimension.greaterThan(lower) && dimension.lessThanOrEqual(upper);
    }
}