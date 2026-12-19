/**
 * Represents a tolerance as signed upper and lower deviations from the
 * nominal dimension, in millimetres.
 *
 * SymmetricalTolerance derives both deviations from one magnitude.
 * DeviationTolerance accepts them separately, so both can have the same sign.
 */
export interface Tolerance {
    getUpper(): number;
    getLower(): number;
}