import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {DimensionInputParser} from "./DimensionInputParser";
import {DimensionForm} from "./DimensionForm";
import {CalculationHistory} from "./CalculationHistory";
import {ResultPanel} from "./ResultPanel";
import {ToleranceStandardIdentifierFactory} from "../ToleranceStandardIdentifierFactory";
import {CalculatorController} from "./CalculatorController";
import {StandardsReference} from "./StandardsReference";
import {elementById} from "./elementById";

/**
 * Displays the page named in the URL fragment.
 *
 * An empty or unknown fragment opens the identifier.
 */
function showCurrentPage(): void {
    const links = document.querySelectorAll<HTMLAnchorElement>("nav a");
    const pages = document.querySelectorAll<HTMLElement>("main > section");
    const requestedPage = window.location.hash.slice(1);
    const pageExists = Array.from(pages).some(page => page.id === requestedPage);
    const currentPage = pageExists ? requestedPage : "identifier";

    pages.forEach(page => {
        page.hidden = page.id !== currentPage;
    });

    links.forEach(link => {
        if (link.hash === "#" + currentPage) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    window.scrollTo(0, 0);
}

function setupThemeButton(): void {
    const button = elementById("theme");
    const icon = elementById<SVGUseElement>("theme-icon");

    button.onclick = () => {
        const darkMode = document.documentElement.classList.toggle("dark");

        button.setAttribute("aria-pressed", String(darkMode));
        icon.setAttribute("href", darkMode ? "/icons.svg#sun" : "/icons.svg#moon");
    };
}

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

window.addEventListener("hashchange", showCurrentPage);
showCurrentPage();
