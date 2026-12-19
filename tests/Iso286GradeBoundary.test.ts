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

    test('Shifting both deviations by 0.01 mm preserves the grade', () => {
        expect(identify(0.028, 0.010)).toEqual(Iso286ToleranceStandard.fromToleranceGrade('IT7'));
    });

    test('A width one nanometre below the boundary matches IT6', () => {
        expect(identify(0.017999, 0)).toEqual(Iso286ToleranceStandard.fromToleranceGrade('IT6'));
    });

    test('A width below IT6 has no match', () => {
        expect(identify(0.010, 0)).toBeNull();
    });
});
