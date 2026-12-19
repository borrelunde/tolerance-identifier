import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {SymmetricalTolerance} from "../SymmetricalTolerance";
import {ToleranceConverter} from "../ToleranceConverter";
import {DimensionInputParser} from "./DimensionInputParser";
import {ToleranceStandard} from "../ToleranceStandard";

/**
 * Gives the result panel, history and clipboard the same wording and precision.
 */
export class FormattedResult {

    private static readonly millimetres = new Intl.NumberFormat("en", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 6,
        useGrouping: false
    });

    private static readonly labelNumber = new Intl.NumberFormat("en", {
        maximumFractionDigits: 7,
        useGrouping: false
    });

    readonly dimensionLabel: string;
    readonly recenteredLabel: string | null;
    readonly minimumSize: string;
    readonly maximumSize: string;
    readonly toleranceWidth: string;

    readonly hasMatch: boolean;
    readonly standardName: string;
    readonly classOrGrade: string;
    readonly description: string;

    /**
     * Formats the measurement and the outcome of the standard lookup.
     *
     * The size limits come from the original measurement because the
     * matching standard may allow less variation.
     *
     * @param measurement the nominal dimension and its permitted deviations.
     * @param standard the match, null if none fits, or "out-of-range" if lookup was skipped.
     * @param recentered the symmetric equivalent when the nominal dimension changes.
     */
    constructor(measurement: DimensionWithTolerance,
                standard: ToleranceStandard | null | "out-of-range",
                recentered: DimensionWithTolerance | null = null) {
        const toleranceWidth = ToleranceConverter.convertToleranceToToleranceWidth(measurement.getTolerance());
        const millimetreFormat = FormattedResult.millimetres;

        this.dimensionLabel = this.formatDimension(measurement);
        this.recenteredLabel = recentered ? this.formatDimension(recentered) : null;
        this.minimumSize = millimetreFormat.format(measurement.getMinimumSize().getMillimetres());
        this.maximumSize = millimetreFormat.format(measurement.getMaximumSize().getMillimetres());
        this.toleranceWidth = millimetreFormat.format(toleranceWidth.getWidthInMillimetres());

        if (standard === "out-of-range") {
            this.hasMatch = false;
            this.standardName = "Outside supported range";
            this.classOrGrade = "";
            this.description = `The recentered nominal dimension exceeds ${DimensionInputParser.maximumNominalDimension} mm.`;
            return;
        }

        this.hasMatch = standard !== null;

        this.standardName = standard?.getDesignation() ?? "No match";
        this.classOrGrade = standard?.getClassification() ?? "";
        this.description = standard
            ? `Reference standard · ${standard.reference}`
            : "None of the listed classes or grades fits these limits.";
    }

    getSummary(): string {
        const measurement = this.recenteredLabel
            ? `${this.dimensionLabel} → ${this.recenteredLabel}`
            : this.dimensionLabel;

        return [measurement, this.standardName, this.classOrGrade].filter(Boolean).join(" · ");
    }

    getClipboardText(): string {
        return [
            this.getSummary(),
            `Minimum size: ${this.minimumSize} mm`,
            `Maximum size: ${this.maximumSize} mm`,
            `Tolerance width: ${this.toleranceWidth} mm`
        ].join("\n");
    }

    private formatDimension(measurement: DimensionWithTolerance): string {
        const format = FormattedResult.labelNumber.format;
        const nominalDimension = format(measurement.getDimension().getMillimetres());
        const tolerance = measurement.getTolerance();

        if (tolerance instanceof SymmetricalTolerance) {
            return `${nominalDimension} ±${format(tolerance.getUpper())} mm`;
        }

        const upperDeviation = this.formatDeviation(tolerance.getUpper());
        const lowerDeviation = this.formatDeviation(tolerance.getLower());

        return `${nominalDimension} ${upperDeviation} / ${lowerDeviation} mm`;
    }

    private formatDeviation(value: number): string {
        return value > 0 ? "+" + value : String(value);
    }
}
