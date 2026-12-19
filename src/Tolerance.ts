/** Signed upper and lower deviations from the nominal dimension, in millimetres. */
export interface Tolerance {
    getUpper(): number;
    getLower(): number;
}