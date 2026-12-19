import {ToleranceStandardIdentifierFactory} from "../../src/ToleranceStandardIdentifierFactory";
import {DimensionInputParser} from "../../src/ui/DimensionInputParser";
import {FormattedResult} from "../../src/ui/FormattedResult";

describe('FormattedResult', () => {

    const identifier = ToleranceStandardIdentifierFactory.createChainedIso2768AndIso286Identifier();

    test('Copies the input limits even when the matched class is tighter', () => {
        const measurement = DimensionInputParser.parseSymmetrical("12", "0.21");
        const standard = identifier.identifyToleranceStandard(measurement);
        const result = new FormattedResult(measurement, standard);

        expect(result.getClipboardText()).toBe([
            "12 ±0.21 mm · ISO 2768-m · Medium",
            "Minimum size: 11.790 mm",
            "Maximum size: 12.210 mm",
            "Tolerance width: 0.420 mm"
        ].join("\n"));
    });

    test('Shows both signed deviations and the grade', () => {
        const measurement = DimensionInputParser.parseDeviations("12", "0.028", "0.010");
        const standard = identifier.identifyToleranceStandard(measurement);
        const result = new FormattedResult(measurement, standard);

        expect(result.getSummary()).toBe("12 +0.028 / +0.01 mm · ISO 286 · IT7");
        expect(result.minimumSize).toBe("12.010");
        expect(result.maximumSize).toBe("12.028");
        expect(result.toleranceWidth).toBe("0.018");
    });

    test('Reports the width even when no grade fits', () => {
        const measurement = DimensionInputParser.parseDeviations("12", "0.00125", "0");
        const result = new FormattedResult(measurement, null);

        expect(result.getSummary()).toBe("12 +0.00125 / 0 mm · No match");
        expect(result.toleranceWidth).toBe("0.00125");
    });

    test('Formats a match using the standard contract alone', () => {
        const measurement = DimensionInputParser.parseSymmetrical("25", "0.2");
        const standard = {
            reference: "Workshop specification 4",
            getDesignation: () => "WS 4",
            getClassification: () => "A"
        };

        const result = new FormattedResult(measurement, standard);

        expect(result.hasMatch).toBe(true);
        expect(result.getSummary()).toBe("25 ±0.2 mm · WS 4 · A");
        expect(result.description).toContain(standard.reference);
    });
});
