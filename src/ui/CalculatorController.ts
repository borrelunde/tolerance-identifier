import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {ToleranceStandardIdentifier} from "../ToleranceStandardIdentifier";
import {DimensionForm} from "./DimensionForm";
import {FormattedResult} from "./FormattedResult";
import {ResultPanel} from "./ResultPanel";

/**
 * Coordinates tolerance identification and the result panel.
 */
export class CalculatorController {

    /**
     * Connects the tolerance identifier to the calculator views.
     *
     * @param identifier selects the standard that fits the measurement.
     * @param form displays examples.
     * @param resultPanel displays the identified standard and size limits.
     */
    constructor(private readonly identifier: ToleranceStandardIdentifier,
                private readonly form: Pick<DimensionForm, "show">,
                private readonly resultPanel: Pick<ResultPanel, "show" | "scrollIntoView">) {
    }

    /**
     * Updates the form and result for an example.
     *
     * @param measurement the example to display.
     */
    preview(measurement: DimensionWithTolerance): void {
        this.form.show(measurement);
        this.resultPanel.show(this.identify(measurement));
    }

    /**
     * Displays the result and scrolls it into view.
     *
     * @param measurement the validated dimension and tolerance from the form.
     */
    submit(measurement: DimensionWithTolerance): void {
        const result = this.identify(measurement);

        this.resultPanel.show(result);
        this.resultPanel.scrollIntoView();
    }

    /**
     * Identifies a tolerance standard without changing the page.
     *
     * @param measurement the dimension and tolerance to identify.
     * @returns the formatted size limits and any matching class or grade.
     */
    identify(measurement: DimensionWithTolerance): FormattedResult {
        const standard = this.identifier.identifyToleranceStandard(measurement);

        return new FormattedResult(measurement, standard);
    }
}
