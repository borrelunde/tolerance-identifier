import {DimensionInputParser, InvalidDimensionInput} from "../../src/ui/DimensionInputParser";
import {SymmetricalTolerance} from "../../src/SymmetricalTolerance";

describe('DimensionInputParser', () => {

    test('Accepts decimal commas in the dimension and tolerance', () => {
        const measurement = DimensionInputParser.parseSymmetrical("12,5", "0,2");

        expect(measurement.getDimension().getMillimetres()).toBe(12.5);
        expect(measurement.getTolerance()).toEqual(SymmetricalTolerance.fromMillimetres(0.2));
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
});
