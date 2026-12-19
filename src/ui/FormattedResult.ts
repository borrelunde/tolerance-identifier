import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {SymmetricalTolerance} from "../SymmetricalTolerance";
import {ToleranceConverter} from "../ToleranceConverter";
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

    readonly dimensionLabel: string;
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
     * @param standard the identified tolerance standard, or null if none fits.
     */
    constructor(measurement: DimensionWithTolerance, standard: ToleranceStandard | null) {
        const toleranceWidth = ToleranceConverter.convertToleranceToToleranceWidth(measurement.getTolerance());
        const millimetreFormat = FormattedResult.millimetres;

        this.dimensionLabel = this.formatDimension(measurement);
        this.minimumSize = millimetreFormat.format(measurement.getMinimumSize().getMillimetres());
        this.maximumSize = millimetreFormat.format(measurement.getMaximumSize().getMillimetres());
        this.toleranceWidth = millimetreFormat.format(toleranceWidth.getWidthInMillimetres());

        this.hasMatch = standard !== null;

        this.standardName = standard?.getDesignation() ?? "No match";
        this.classOrGrade = standard?.getClassification() ?? "";
        this.description = standard
            ? `Reference standard · ${standard.reference}`
            : "None of the listed classes or grades fits these limits.";
    }

    getSummary(): string {
        if (!this.hasMatch) {
            return `${this.dimensionLabel} · ${this.standardName}`;
        }

        return `${this.dimensionLabel} · ${this.standardName} · ${this.classOrGrade}`;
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
        const nominalDimension = measurement.getDimension().getMillimetres();
        const tolerance = measurement.getTolerance();

        if (tolerance instanceof SymmetricalTolerance) {
            return `${nominalDimension} ±${tolerance.getUpper()} mm`;
        }

        const upperDeviation = this.formatDeviation(tolerance.getUpper());
        const lowerDeviation = this.formatDeviation(tolerance.getLower());

        return `${nominalDimension} ${upperDeviation} / ${lowerDeviation} mm`;
    }

    private formatDeviation(value: number): string {
        return value > 0 ? "+" + value : String(value);
    }
}
