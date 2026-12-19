/**
 * The tolerance width is the upper deviation minus the lower deviation.
 * ISO 286-1:2010 specifies a width for each available grade in a nominal
 * size range. The width alone does not specify the position of the
 * tolerance zone relative to the nominal dimension.
 */
export class ToleranceWidth {
    /**
     * Creates a ToleranceWidth from a width in millimetres.
     *
     * It is private to enforce the use of the static factory methods.
     *
     * @param width the width in millimetres.
     */
    private constructor(private readonly width: number) {
        // The field is assigned via a parameter property.
        // Guard against infinite or NaN widths.
        if (!Number.isFinite(width)) {
            throw new RangeError('Tolerance width must be a finite number');
        }
        // Guard against negative widths.
        if (width < 0) {
            throw new RangeError('Tolerance width cannot be negative');
        }
    }

    /**
     * Creates a ToleranceWidth from a width in millimetres.
     *
     * @param width the width in millimetres.
     */
    static fromMillimetres(width: number): ToleranceWidth {
        return new ToleranceWidth(width);
    }

    /**
     * Creates a ToleranceWidth from a width in micrometres.
     *
     * @param width the width in micrometres.
     */
    static fromMicrometres(width: number): ToleranceWidth {
        return new ToleranceWidth(width * 0.001);  // Convert micrometres to millimetres.
    }

    getWidthInMillimetres(): number {
        return this.width;
    }
}