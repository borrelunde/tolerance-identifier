import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {ToleranceStandardIdentifier} from "../ToleranceStandardIdentifier";
import {DimensionForm} from "./DimensionForm";
import {FormattedResult} from "./FormattedResult";
import {ResultPanel} from "./ResultPanel";
import {CalculationHistory} from "./CalculationHistory";

/**
 * Coordinates tolerance identification, the result panel and the history.
 */
export class CalculatorController {

    /**
     * Connects the tolerance identifier to the calculator views.
     *
     * @param identifier selects the standard that fits the measurement.
     * @param form displays examples and restored measurements.
     * @param resultPanel displays the identified standard and size limits.
     * @param history keeps the calculations the user submits.
     */
    constructor(private readonly identifier: ToleranceStandardIdentifier,
                private readonly form: Pick<DimensionForm, "show">,
                private readonly resultPanel: Pick<ResultPanel, "show" | "scrollIntoView">,
                private readonly history: Pick<CalculationHistory, "add">) {
    }

    /**
     * Updates the form and result without adding an entry to the history.
     *
     * @param measurement the example or previous calculation to display.
     */
    preview(measurement: DimensionWithTolerance): void {
        this.form.show(measurement);
        this.resultPanel.show(this.identify(measurement));
    }

    /**
     * Displays the result and adds the calculation to the history.
     *
     * @param measurement the validated dimension and tolerance from the form.
     */
    submit(measurement: DimensionWithTolerance): void {
        const result = this.identify(measurement);

        this.resultPanel.show(result);
        this.history.add(result.getSummary(), () => this.preview(measurement));
        this.resultPanel.scrollIntoView();
    }

    /**
     * Identifies a tolerance standard without changing the page or history.
     *
     * @param measurement the dimension and tolerance to identify.
     * @returns the formatted size limits and any matching class or grade.
     */
    identify(measurement: DimensionWithTolerance): FormattedResult {
        const standard = this.identifier.identifyToleranceStandard(measurement);

        return new FormattedResult(measurement, standard);
    }
}
