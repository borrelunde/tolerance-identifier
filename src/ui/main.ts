import {DimensionInputParser} from "./DimensionInputParser";
import {DimensionForm} from "./DimensionForm";
import {ResultPanel} from "./ResultPanel";
import {ToleranceStandardIdentifierFactory} from "../ToleranceStandardIdentifierFactory";
import {CalculatorController} from "./CalculatorController";

function setupCalculator(): void {
    const identifier = ToleranceStandardIdentifierFactory.createChainedIso2768AndIso286Identifier();
    const form = new DimensionForm();
    const resultPanel = new ResultPanel();
    const calculator = new CalculatorController(identifier, form, resultPanel);

    const defaultExample = DimensionInputParser.parseSymmetrical("25", "0.2");

    form.onEdit(() => resultPanel.markAsPrevious());
    form.onSubmit(measurement => calculator.submit(measurement));

    calculator.preview(defaultExample);
}

setupCalculator();
