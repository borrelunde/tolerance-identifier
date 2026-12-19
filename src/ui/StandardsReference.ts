import {DimensionRange} from "../DimensionRange";
import {Tolerance} from "../Tolerance";
import {ToleranceWidth} from "../ToleranceWidth";
import {ISO_2768_TABLE} from "../iso-2768-table";
import {ISO_286_TABLE} from "../iso-286-table";
import {elementById} from "./elementById";

/**
 * Builds the reference tables from the same values the identifiers use.
 * ISO 2768 lists deviations in millimetres. ISO 286 lists the full
 * tolerance width in micrometres.
 */
export class StandardsReference {

    render(): void {
        this.renderGeneralTolerances();
        this.renderToleranceGrades();
    }

    private renderGeneralTolerances(): void {
        const table = elementById<HTMLTableSectionElement>("general-tolerances");

        for (const range of ISO_2768_TABLE) {
            const row = table.insertRow();

            row.insertCell().textContent = this.formatRange(range.nominalSizeRange);
            row.insertCell().textContent = this.formatDeviation(range.fineTolerance);
            row.insertCell().textContent = this.formatDeviation(range.mediumTolerance);
            row.insertCell().textContent = this.formatDeviation(range.coarseTolerance);
            row.insertCell().textContent = this.formatDeviation(range.veryCoarseTolerance);
        }
    }

    private renderToleranceGrades(): void {
        const table = elementById<HTMLTableSectionElement>("tolerance-grades");

        for (const range of ISO_286_TABLE) {
            const row = table.insertRow();

            row.insertCell().textContent = this.formatRange(range.nominalSizeRange);
            row.insertCell().textContent = this.formatWidth(range.IT6);
            row.insertCell().textContent = this.formatWidth(range.IT7);
            row.insertCell().textContent = this.formatWidth(range.IT8);
            row.insertCell().textContent = this.formatWidth(range.IT9);
            row.insertCell().textContent = this.formatWidth(range.IT10);
        }
    }

    /**
     * Formats a range of nominal dimensions for the reference table.
     *
     * “From” includes the lower limit. “Over” excludes it.
     *
     * @param range the nominal dimensions covered by one row of the table.
     */
    private formatRange(range: DimensionRange): string {
        const lowerBound = range.getLowerBound();
        const upperBound = range.getUpperBound();
        const start = range.containsDimension(lowerBound) ? "From" : "Over";

        return `${start} ${lowerBound.getMillimetres()} to ${upperBound.getMillimetres()}`;
    }

    private formatDeviation(tolerance: Tolerance | null): string {
        if (tolerance === null) {
            return "—";
        }

        return "±" + tolerance.getUpper();
    }

    private formatWidth(toleranceWidth: ToleranceWidth | null): string {
        if (toleranceWidth === null) {
            return "—";
        }

        const widthInMicrometres = toleranceWidth.getWidthInMillimetres() * 1000;

        return String(Math.round(widthInMicrometres));
    }
}
