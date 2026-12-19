import {ToleranceStandardIdentifier} from "./ToleranceStandardIdentifier";
import {DimensionWithTolerance} from "./DimensionWithTolerance";
import {ToleranceStandard} from "./ToleranceStandard";
import {Dimension} from "./Dimension";
import {Tolerance} from "./Tolerance";
import {ISO_286_TABLE} from "./iso-286-table";
import {ToleranceWidth} from "./ToleranceWidth";
import {ToleranceConverter} from "./ToleranceConverter";
import {Iso286ToleranceGrade, Iso286ToleranceStandard} from "./Iso286ToleranceStandard";

/**
 * Tolerance standard identifier for ISO 286-1:2010.
 */
export class Iso286ToleranceStandardIdentifier implements ToleranceStandardIdentifier {

    /**
     * Finds the widest ISO 286 grade that fits the tolerance width.
     *
     * The nominal dimension selects the row in the table. Only the width
     * of the tolerance zone affects the choice of grade within that row.
     *
     * @param dimensionWithTolerance the nominal dimension and its tolerance.
     * @returns the matching grade from IT6 to IT10, or null if none fits.
     */
    identifyToleranceStandard(dimensionWithTolerance: DimensionWithTolerance): ToleranceStandard | null {
        const dimension: Dimension = dimensionWithTolerance.getDimension();
        const tolerance: Tolerance = dimensionWithTolerance.getTolerance();

        const range = ISO_286_TABLE.find(row => row.nominalSizeRange.containsDimension(dimension));

        if (!range) {
            return null;
        }

        const gradesFromWidestToNarrowest: Iso286ToleranceGrade[] = ['IT10', 'IT9', 'IT8', 'IT7', 'IT6'];

        for (const grade of gradesFromWidestToNarrowest) {
            const requiredWidth = range[grade];

            if (requiredWidth === null) {
                continue;
            }

            if (this.isToleranceWideEnoughForGrade(tolerance, requiredWidth)) {
                return Iso286ToleranceStandard.fromToleranceGrade(grade);
            }
        }

        return null;
    }

    /**
     * Checks whether the tolerance is wide enough for the grade.
     *
     * Subtracting deviations and converting micrometres to millimetres can
     * round the same width differently. A small allowance keeps an exact
     * match at the grade boundary from being rejected.
     *
     * @param tolerance the deviations specified for the dimension.
     * @param requiredWidth the width of the grade under consideration.
     * @returns true if the specified tolerance is wide enough for the grade.
     */
    private isToleranceWideEnoughForGrade(tolerance: Tolerance, requiredWidth: ToleranceWidth): boolean {
        const toleranceWidth = ToleranceConverter.convertToleranceToToleranceWidth(tolerance);
        const actualWidthInMillimetres = toleranceWidth.getWidthInMillimetres();
        const requiredWidthInMillimetres = requiredWidth.getWidthInMillimetres();

        const largestOperand = Math.max(
            Math.abs(tolerance.getUpper()),
            Math.abs(tolerance.getLower()),
            requiredWidthInMillimetres
        );

        const roundingAllowance = Number.EPSILON * largestOperand;

        const shortfall = requiredWidthInMillimetres - actualWidthInMillimetres;

        return actualWidthInMillimetres > 0 && shortfall <= roundingAllowance;
    }
}
