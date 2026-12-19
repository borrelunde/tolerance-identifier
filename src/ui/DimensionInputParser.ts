import {Dimension} from "../Dimension";
import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {SymmetricalTolerance} from "../SymmetricalTolerance";
import {DeviationTolerance} from "../DeviationTolerance";
import {Tolerance} from "../Tolerance";

/**
 * Describes a value the user can correct in the dimension form.
 */
export class InvalidDimensionInput extends Error {}

/**
 * Converts values from the calculator form into a dimension with a tolerance.
 * All values are in millimetres.
 */
export class DimensionInputParser {

    static readonly maximumNominalDimension = 4000;

    /**
     * Reads a nominal dimension and a symmetric tolerance.
     *
     * For example, a magnitude of 0.2 mm gives deviations of +0.2 and −0.2 mm.
     *
     * @param nominalDimension the nominal dimension in millimetres.
     * @param toleranceMagnitude the positive value after the ± sign, in millimetres.
     * @throws InvalidDimensionInput if a field or the resulting size limits are invalid.
     */
    static parseSymmetrical(nominalDimension: string, toleranceMagnitude: string): DimensionWithTolerance {
        const dimension = this.parseNominalDimension(nominalDimension);
        const deviation = this.parseMillimetres(toleranceMagnitude, "the tolerance");

        if (deviation <= 0) {
            throw new InvalidDimensionInput("Enter a tolerance greater than zero.");
        }

        const tolerance = SymmetricalTolerance.fromMillimetres(deviation);

        return this.createValidatedMeasurement(dimension, tolerance);
    }

    /**
     * Reads a nominal dimension and two signed deviations.
     *
     * Both deviations may lie on the same side of the nominal dimension.
     *
     * @param nominalDimension the nominal dimension in millimetres.
     * @param upperDeviation the signed offset to the maximum size, in millimetres.
     * @param lowerDeviation the signed offset to the minimum size, in millimetres.
     * @throws InvalidDimensionInput if a field is invalid, the upper deviation
     *                               does not exceed the lower deviation, or
     *                               the size limits are invalid.
     */
    static parseDeviations(nominalDimension: string,
                           upperDeviation: string,
                           lowerDeviation: string): DimensionWithTolerance {
        const dimension = this.parseNominalDimension(nominalDimension);
        const upperInMillimetres = this.parseMillimetres(upperDeviation, "the upper deviation");
        const lowerInMillimetres = this.parseMillimetres(lowerDeviation, "the lower deviation");

        if (upperInMillimetres <= lowerInMillimetres) {
            throw new InvalidDimensionInput("The upper deviation must exceed the lower deviation.");
        }

        const tolerance = DeviationTolerance.fromUpperAndLowerBoundsInMillimetres(
            upperInMillimetres,
            lowerInMillimetres
        );

        return this.createValidatedMeasurement(dimension, tolerance);
    }

    /**
     * Reads a decimal while the user types.
     *
     * Accepts a decimal point or comma and up to six decimal places.
     *
     * @param input the text in a measurement field.
     * @returns the value in millimetres, or null if the field is empty or invalid.
     */
    static readDecimal(input: string): number | null {
        const decimal = input.trim().replace(",", ".").replace("−", "-");
        const decimalPattern = /^[+-]?(?:\d+(?:\.\d{0,6})?|\.\d{1,6})$/;

        if (!decimalPattern.test(decimal)) {
            return null;
        }

        const value = Number(decimal);

        return Number.isFinite(value) ? value : null;
    }

    private static parseNominalDimension(input: string): Dimension {
        const size = this.parseMillimetres(input, "the nominal dimension");

        if (size <= 0 || size > this.maximumNominalDimension) {
            throw new InvalidDimensionInput(`Enter a nominal dimension above 0 mm and up to ${this.maximumNominalDimension} mm.`);
        }

        return Dimension.fromMillimetres(size);
    }

    private static parseMillimetres(input: string, field: string): number {
        const value = this.readDecimal(input);

        if (value === null) {
            throw new InvalidDimensionInput(`Enter ${field} as a number with up to six decimal places.`);
        }

        return value;
    }

    /**
     * Creates a measurement and checks its size limits.
     *
     * @param dimension the nominal dimension.
     * @param tolerance the deviations from that dimension.
     * @throws InvalidDimensionInput if the minimum size is negative or the
     *                               maximum size exceeds the supported precision.
     */
    private static createValidatedMeasurement(dimension: Dimension,
                                              tolerance: Tolerance): DimensionWithTolerance {
        const measurement = DimensionWithTolerance.fromDimensionAndTolerance(dimension, tolerance);

        if (measurement.getMinimumSize().getMillimetres() < 0) {
            throw new InvalidDimensionInput("Check the tolerance. The minimum size cannot be negative.");
        }

        // Keep all six decimal places within the safe integer range.
        const maximumSizeInMillimetres = measurement.getMaximumSize().getMillimetres();

        if (maximumSizeInMillimetres * 1_000_000 > Number.MAX_SAFE_INTEGER) {
            throw new InvalidDimensionInput(
                "The upper deviation is too large to calculate the limits accurately."
            );
        }

        return measurement;
    }
}
