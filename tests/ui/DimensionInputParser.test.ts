import {DimensionInputParser, InvalidDimensionInput} from "../../src/ui/DimensionInputParser";
import {SymmetricalTolerance} from "../../src/SymmetricalTolerance";
import {DeviationTolerance} from "../../src/DeviationTolerance";

describe('DimensionInputParser', () => {

    test('Accepts decimal commas in the dimension and tolerance', () => {
        const measurement = DimensionInputParser.parseSymmetrical("12,5", "0,2");

        expect(measurement.getDimension().getMillimetres()).toBe(12.5);
        expect(measurement.getTolerance()).toEqual(SymmetricalTolerance.fromMillimetres(0.2));
    });

    test('Preserves the signs of deviations pasted from a drawing', () => {
        const measurement = DimensionInputParser.parseDeviations("12", "+0.03", "−0.01");
        const expected = DeviationTolerance.fromUpperAndLowerBoundsInMillimetres(0.03, -0.01);

        expect(measurement.getTolerance()).toEqual(expected);
    });

    test.each(["", "0", "4001", "2mm", "1,2.3", "0.0000001"])(
        'Rejects an invalid nominal dimension of "%s"',
        nominal => {
            expect(() => DimensionInputParser.parseSymmetrical(nominal, "1")).toThrow(InvalidDimensionInput);
        }
    );

    test.each(["0", "-0.1", "13"])(
        'Rejects a tolerance of "%s" for a 12 mm dimension',
        amount => {
            expect(() => DimensionInputParser.parseSymmetrical("12", amount)).toThrow(InvalidDimensionInput);
        }
    );

    test('Rejects a lower deviation above the upper deviation', () => {
        expect(() => DimensionInputParser.parseDeviations("12", "0.018", "0.1"))
            .toThrow("The upper deviation must exceed the lower deviation.");
    });
});
