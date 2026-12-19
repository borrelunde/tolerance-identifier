/**
 * Represents a tolerance standard and the class or grade it specifies.
 * For example, ISO 2768-1:1989 is the reference, ISO 2768-m is the
 * designation and Medium is the classification.
 */
export interface ToleranceStandard {
    readonly reference: string;

    getDesignation(): string;
    getClassification(): string;
}
