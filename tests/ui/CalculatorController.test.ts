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
});
