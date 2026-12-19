import {Dimension} from "../src/Dimension";
import {DeviationTolerance} from "../src/DeviationTolerance";
import {DimensionWithTolerance} from "../src/DimensionWithTolerance";
import {Iso286ToleranceStandard} from "../src/Iso286ToleranceStandard";
import {Iso286ToleranceStandardIdentifier} from "../src/Iso286ToleranceStandardIdentifier";

describe('ISO 286 grades at the 18 µm boundary for a 12 mm dimension', () => {

    const identifier = new Iso286ToleranceStandardIdentifier();
    const dimension = Dimension.fromMillimetres(12);

    function identify(upper: number, lower: number) {
        const tolerance = DeviationTolerance.fromUpperAndLowerBoundsInMillimetres(upper, lower);
        const measurement = DimensionWithTolerance.fromDimensionAndTolerance(dimension, tolerance);

        return identifier.identifyToleranceStandard(measurement);
    }

    test('An exact width of 0.018 mm matches IT7', () => {
        expect(identify(0.018, 0)).toEqual(Iso286ToleranceStandard.fromToleranceGrade('IT7'));
    });
});
