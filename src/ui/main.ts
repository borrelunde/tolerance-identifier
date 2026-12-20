import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {DimensionInputParser} from "./DimensionInputParser";
import {DimensionForm} from "./DimensionForm";
import {CalculationHistory} from "./CalculationHistory";
import {ResultPanel} from "./ResultPanel";
import {ToleranceStandardIdentifierFactory} from "../ToleranceStandardIdentifierFactory";
import {CalculatorController} from "./CalculatorController";
import {StandardsReference} from "./StandardsReference";
import {elementById} from "./elementById";
import {setupThemeButton} from "./setupThemeButton";
import {showCurrentPage} from "./showCurrentPage";

function setupCalculator(): void {
    const identifier = ToleranceStandardIdentifierFactory.createChainedIso2768AndIso286Identifier();
    const form = new DimensionForm();
    const resultPanel = new ResultPanel();
    const history = new CalculationHistory();
    const calculator = new CalculatorController(identifier, form, resultPanel, history);

    const defaultExample = DimensionInputParser.parseSymmetrical("25", "0.2");

    setupExampleMenu(calculator, defaultExample);
    form.onEdit(() => resultPanel.markAsPrevious());
    form.onReset(() => calculator.preview(defaultExample));
    form.onSubmit(measurement => calculator.submit(measurement));

    calculator.preview(defaultExample);
}

/**
 * Populates the example menu and previews the selected measurement.
 *
 * Each label uses the calculator’s result so it stays in step with
 * the tolerance tables.
 *
 * @param calculator identifies each example and previews the selected one.
 * @param defaultExample the measurement shown on startup and after a reset.
 */
function setupExampleMenu(calculator: CalculatorController, defaultExample: DimensionWithTolerance): void {
    const examples = [
        defaultExample,
        DimensionInputParser.parseSymmetrical("50", "0.15"),
        DimensionInputParser.parseDeviations("12", "0.018", "0")
    ];

    const menu = elementById<HTMLSelectElement>("examples");

    examples.forEach((measurement, index) => {
        const result = calculator.identify(measurement);
        const label = `${result.dimensionLabel} · ${result.classOrGrade}`;

        menu.add(new Option(label, String(index)));
    });

    menu.onchange = () => {
        calculator.preview(examples[Number(menu.value)]);
        menu.value = "";
    };
}

setupCalculator();
new StandardsReference().render();
setupThemeButton();

const dimensionLine = elementById("dimension-line");
const contentWidth = elementById("content-width");
new ResizeObserver(([entry]) => {
    const widthInPixels = Math.round(entry.contentRect.width);
    contentWidth.textContent = widthInPixels + " px";
    dimensionLine.setAttribute("aria-label", `Content width: ${widthInPixels} pixels`);
}).observe(dimensionLine);

window.addEventListener("hashchange", showCurrentPage);
showCurrentPage();
