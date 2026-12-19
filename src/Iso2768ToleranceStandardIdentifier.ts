import {ToleranceStandardIdentifier} from "./ToleranceStandardIdentifier";
import {Dimension} from "./Dimension";
import {Tolerance} from "./Tolerance";
import {DimensionWithTolerance} from "./DimensionWithTolerance";
import {ToleranceStandard} from "./ToleranceStandard";
import {ToleranceCoverageChecker} from "./ToleranceCoverageChecker";
import {Iso2768ToleranceStandard} from "./Iso2768ToleranceStandard";
import {ISO_2768_TABLE} from "./iso-2768-table";

/**
 * Identifies tolerance classes for linear dimensions under ISO 2768-1:1989.
 */
export class Iso2768ToleranceStandardIdentifier implements ToleranceStandardIdentifier {

    /**
     * Finds the widest class whose tolerance zone fits within the entered size limits.
     *
     * @param dimensionWithTolerance the measurement to check.
     * @returns the matching class, or null if no class fits.
     */
    identifyToleranceStandard(dimensionWithTolerance: DimensionWithTolerance): ToleranceStandard | null {
        const dimension: Dimension = dimensionWithTolerance.getDimension();
        const enteredTolerance: Tolerance = dimensionWithTolerance.getTolerance();

        for (const range of ISO_2768_TABLE) {
            if (!range.nominalSizeRange.containsDimension(dimension)) {
                continue;
            }

            // Check the widest class first so the first match allows the most variation.
            const toleranceClasses: Array<{
                toleranceClass: 'f' | 'm' | 'c' | 'v',
                classTolerance: Tolerance | null
            }> = [
                {toleranceClass: 'v', classTolerance: range.veryCoarseTolerance},
                {toleranceClass: 'c', classTolerance: range.coarseTolerance},
                {toleranceClass: 'm', classTolerance: range.mediumTolerance},
                {toleranceClass: 'f', classTolerance: range.fineTolerance}
            ];

            for (const {toleranceClass, classTolerance} of toleranceClasses) {
                if (classTolerance === null) {
                    continue;
                }

                if (ToleranceCoverageChecker.covers(enteredTolerance, classTolerance)) {
                    return Iso2768ToleranceStandard.fromToleranceClass(toleranceClass);
                }
            }
        }

        return null;
    }
}
