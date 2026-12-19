import {Dimension} from './Dimension';

/** A nominal dimension selects a table row when it falls within that row’s range. */
export class DimensionRange {

    private constructor(private readonly lower: Dimension,
                        private readonly upper: Dimension,
                        private readonly strategy: ContainmentStrategy) {}

    /** Includes both endpoints, as in the range from 0.5 mm up to 3 mm. */
    static fromAndUpTo(lower: Dimension, upper: Dimension): DimensionRange {
        return new DimensionRange(lower, upper, new LowerBoundInclusiveContainmentStrategy());
    }

    /** Excludes the lower endpoint and includes the upper, as in over 3 mm up to 6 mm. */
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

interface ContainmentStrategy {
    containsDimension(dimension: Dimension, from: Dimension, to: Dimension): boolean;
}

class LowerBoundInclusiveContainmentStrategy implements ContainmentStrategy {
    containsDimension(dimension: Dimension, lower: Dimension, upper: Dimension): boolean {
        return dimension.greaterThanOrEqual(lower) && dimension.lessThanOrEqual(upper);
    }
}

class LowerBoundExclusiveContainmentStrategy implements ContainmentStrategy {
    containsDimension(dimension: Dimension, lower: Dimension, upper: Dimension): boolean {
        return dimension.greaterThan(lower) && dimension.lessThanOrEqual(upper);
    }
}