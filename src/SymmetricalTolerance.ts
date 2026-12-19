import {Tolerance} from "./Tolerance";

/**
 * A symmetric tolerance has deviations of equal magnitude and opposite signs.
 * For ±0.2 mm the upper deviation is +0.2 mm and the lower is −0.2 mm.
 */
export class SymmetricalTolerance implements Tolerance {

    /**
     * Private constructor to enforce the use of the factory method.
     *
     * @param mm the tolerance magnitude in millimetres.
     */
    private constructor(private readonly mm: number) {
        // The field is assigned via a parameter property.
    }

    /**
     * Creates a symmetric tolerance from the magnitude of one deviation.
     *
     * @param mm the tolerance magnitude in millimetres. The sign is ignored.
     * @throws Error if mm is not a finite number, for example, NaN or Infinity.
     */
    static fromMillimetres(mm: number): SymmetricalTolerance {
        if (!Number.isFinite(mm)) {
            throw new Error("Tolerance must be a finite number.");
        }
        return new SymmetricalTolerance(Math.abs(mm));
    }

    getUpper(): number {
        return this.mm;
    }

    getLower(): number {
        return -this.mm;
    }
}