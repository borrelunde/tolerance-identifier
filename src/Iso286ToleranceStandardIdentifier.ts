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
     * Identifies the widest appropriate ISO 286-1:2010 international tolerance
     * grade (IT grade) for a dimension with a tolerance.
     *
     * @param dimensionWithTolerance the dimension with its associated tolerance
     *                               to be identified.
     * @returns the ISO 286 tolerance standard and the identified IT grade or
     *          null if none applies.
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

    private isToleranceWideEnoughForGrade(tolerance: Tolerance, requiredWidth: ToleranceWidth): boolean {
        const toleranceWidth = ToleranceConverter.convertToleranceToToleranceWidth(tolerance);
        const actualWidthInMillimetres = toleranceWidth.getWidthInMillimetres();
        const requiredWidthInMillimetres = requiredWidth.getWidthInMillimetres();

        return actualWidthInMillimetres >= requiredWidthInMillimetres;
    }
}
