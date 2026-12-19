import {FormattedResult} from "./FormattedResult";
import {elementById} from "./elementById";

/**
 * Displays the last calculation.
 */
export class ResultPanel {

    private readonly panel = elementById("result");
    private readonly title = elementById("result-title");


    markAsPrevious(): void {
        this.title.textContent = "Previous result";
    }

    /**
     * Displays the result.
     *
     * @param result the formatted measurement and its identification result.
     */
    show(result: FormattedResult): void {
        this.title.textContent = "Identification result";
        this.showStandard(result);

        elementById("dimension-label").textContent = result.dimensionLabel;
        elementById("minimum-size").textContent = result.minimumSize;
        elementById("maximum-size").textContent = result.maximumSize;
        elementById("tolerance-width").textContent = result.toleranceWidth;
    }

    scrollIntoView(): void {
        this.panel.scrollIntoView({block: "nearest"});
    }

    private showStandard(result: FormattedResult): void {
        const icon = result.hasMatch ? "check" : "info";
        const badge = elementById("badge");

        elementById("status").classList.toggle("unmatched", !result.hasMatch);
        elementById<SVGUseElement>("status-icon").setAttribute("href", "/icons.svg#" + icon);

        elementById("standard-name").textContent = result.standardName;
        elementById("description").textContent = result.description;
        badge.textContent = result.classOrGrade;
        badge.hidden = !result.hasMatch;
    }
}
