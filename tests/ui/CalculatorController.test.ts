import {ToleranceStandardIdentifierFactory} from "../../src/ToleranceStandardIdentifierFactory";
import {CalculatorController} from "../../src/ui/CalculatorController";
import {DimensionInputParser} from "../../src/ui/DimensionInputParser";

describe('CalculatorController', () => {

    const identifier = ToleranceStandardIdentifierFactory.createChainedIso2768AndIso286Identifier();
    const measurement = DimensionInputParser.parseSymmetrical("25", "0.2");

    const form = {show: jest.fn()};
    const panel = {show: jest.fn(), scrollIntoView: jest.fn()};
    const history = {add: jest.fn()};
    const calculator = new CalculatorController(identifier, form, panel, history);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('An example fills the form and shows a result without changing history', () => {
        calculator.preview(measurement);

        expect(form.show).toHaveBeenCalledWith(measurement);
        expect(panel.show).toHaveBeenCalledWith(expect.objectContaining({standardName: "ISO 2768-m"}));
        expect(history.add).not.toHaveBeenCalled();
    });

    test('Submitting displays the result and scrolls it into view', () => {
        calculator.submit(measurement);

        expect(panel.show).toHaveBeenCalledWith(expect.objectContaining({standardName: "ISO 2768-m"}));
        expect(panel.scrollIntoView).toHaveBeenCalledTimes(1);
        expect(form.show).not.toHaveBeenCalled();
    });

    test('Restoring a submitted calculation does not add a duplicate', () => {
        calculator.submit(measurement);

        expect(history.add).toHaveBeenCalledWith("25 ±0.2 mm · ISO 2768-m · Medium", expect.any(Function));

        const restore = history.add.mock.calls[0][1];
        restore();

        expect(form.show).toHaveBeenCalledWith(measurement);
        expect(panel.show).toHaveBeenCalledTimes(2);
        expect(history.add).toHaveBeenCalledTimes(1);
    });

    test.each([
        ["25", "0.4", "0", "25.2 ±0.2 mm", "Medium"],
        ["25", "0.4", "-0.15", "25.125 ±0.275 mm", "Medium"],
        ["25", "0.49", "-0.2", "25.145 ±0.345 mm", "Medium"],
        ["25", "50", "-0.2", "49.9 ±25.1 mm", "Very coarse"],
        ["30", "0.4", "0", "30.2 ±0.2 mm", "Fine"],
        ["10", "0.015", "0", "10.0075 ±0.0075 mm", "IT6"],
        ["12", "0.018", "0", "12.009 ±0.009 mm", "IT7"],
        ["12", "0.028", "0.010", "12.019 ±0.009 mm", "IT7"],
        ["12", "-0.010", "-0.028", "11.981 ±0.009 mm", "IT7"]
    ])('Identifies %s mm with deviations %s and %s at the midpoint', (nominal, upper, lower, label, match) => {
        const input = DimensionInputParser.parseDeviations(nominal, upper, lower);
        const result = calculator.identify(input);

        expect(result).toMatchObject({recenteredLabel: label, classOrGrade: match});
        expect(result.getClipboardText()).toContain(label);
        expect(result.getClipboardText()).toContain(result.dimensionLabel);
    });

    test('A half nanometre above a row boundary selects the next ISO 2768 row', () => {
        const input = DimensionInputParser.parseDeviations("30", "0.200001", "-0.2");

        expect(calculator.identify(input)).toMatchObject({
            recenteredLabel: "30.0000005 ±0.2000005 mm",
            classOrGrade: "Fine",
            minimumSize: "29.800",
            maximumSize: "30.200001",
            toleranceWidth: "0.400001"
        });
    });

    test('A width one nanometre below IT7 stays below IT7 after recentering', () => {
        const input = DimensionInputParser.parseDeviations("12", "0.017999", "0");
        expect(calculator.identify(input)).toMatchObject({
            recenteredLabel: "12.0089995 ±0.0089995 mm", classOrGrade: "IT6"
        });
    });

    test('A recentered measurement can be too narrow for any grade', () => {
        const input = DimensionInputParser.parseDeviations("12", "0.000001", "0");
        expect(calculator.identify(input)).toMatchObject({
            recenteredLabel: "12.0000005 ±0.0000005 mm", standardName: "No match"
        });
    });

    test('A midpoint above 4000 mm keeps the limits and skips both lookups', () => {
        const lookup = {identifyToleranceStandard: jest.fn()};
        const controller = new CalculatorController(lookup, form, panel, history);
        const input = DimensionInputParser.parseDeviations("4000", "2", "0");
        const result = controller.identify(input);

        expect(lookup.identifyToleranceStandard).not.toHaveBeenCalled();
        expect(result).toMatchObject({
            recenteredLabel: "4001 ±1 mm", hasMatch: false, standardName: "Outside supported range",
            minimumSize: "4000.000", maximumSize: "4002.000", toleranceWidth: "2.000"
        });
        expect(result.getClipboardText()).toContain("Outside supported range");
    });

    test('A midpoint of exactly 4000 mm remains supported', () => {
        const input = DimensionInputParser.parseDeviations("3999", "3", "-1");
        expect(calculator.identify(input)).toMatchObject({recenteredLabel: "4000 ±2 mm", classOrGrade: "Medium"});
    });

    test('Symmetric inputs keep their original notation and widest fitting class', () => {
        const fine = DimensionInputParser.parseSymmetrical("25", "0.15");
        const signed = DimensionInputParser.parseDeviations("25", "0.15", "-0.15");
        const wide = DimensionInputParser.parseSymmetrical("25", "1.01");

        expect(calculator.identify(fine)).toMatchObject({recenteredLabel: null, classOrGrade: "Fine"});
        expect(calculator.identify(signed)).toMatchObject({
            recenteredLabel: null, dimensionLabel: "25 +0.15 / -0.15 mm", classOrGrade: "Fine"
        });
        expect(calculator.identify(wide)).toMatchObject({recenteredLabel: null, classOrGrade: "Very coarse"});
    });

    test('History restores the original deviations and shows the same recentered result', () => {
        const input = DimensionInputParser.parseDeviations("30", "0.4", "0");
        calculator.submit(input);

        const [summary, restore] = history.add.mock.calls[0];
        expect(summary).toContain("30 +0.4 / 0 mm");
        expect(form.show).not.toHaveBeenCalled();
        restore();

        expect(form.show).toHaveBeenCalledWith(input);
        expect(panel.show.mock.calls[1][0]).toEqual(panel.show.mock.calls[0][0]);
        expect(history.add).toHaveBeenCalledTimes(1);
    });
});
