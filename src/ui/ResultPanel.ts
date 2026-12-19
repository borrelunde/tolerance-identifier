import {FormattedResult} from "./FormattedResult";
import {elementById} from "./elementById";
import {setIcon} from "./setIcon";

/**
 * Displays the last calculation and keeps its size limits available to copy
 * while the user edits the next measurement.
 */
export class ResultPanel {

    private readonly panel = elementById("result");
    private readonly title = elementById("result-title");
    private readonly copyButton = elementById("copy-result");
    private readonly copyLabel = elementById("copy-label");

    private copyLabelResetTimer?: number;

    markAsPrevious(): void {
        this.title.textContent = "Previous result";
    }

    /**
     * Displays the result and makes it available to copy.
     *
     * @param result the formatted measurement and its identification result.
     */
    show(result: FormattedResult): void {
        this.title.textContent = "Identification result";
        this.showStandard(result);

        elementById("recentering").hidden = result.recenteredLabel === null;
        elementById("recentered-measurement").textContent = result.recenteredLabel ?? "";
        elementById("original-measurement").textContent = result.dimensionLabel;
        elementById("dimension-label").textContent = result.recenteredLabel ?? result.dimensionLabel;
        elementById("minimum-size").textContent = result.minimumSize;
        elementById("maximum-size").textContent = result.maximumSize;
        elementById("tolerance-width").textContent = result.toleranceWidth;

        this.copyLabel.textContent = "Copy result";
        this.copyButton.onclick = () => this.copy(result);
    }

    scrollIntoView(): void {
        this.panel.scrollIntoView({block: "nearest"});
    }

    private showStandard(result: FormattedResult): void {
        const icon = result.hasMatch ? "check" : "info";
        const badge = elementById("badge");

        elementById("status").classList.toggle("unmatched", !result.hasMatch);
        setIcon("status-icon", icon);

        elementById("standard-name").textContent = result.standardName;
        elementById("description").textContent = result.description;
        badge.textContent = result.classOrGrade;
        badge.hidden = !result.hasMatch;
    }

    private async copy(result: FormattedResult): Promise<void> {
        try {
            await navigator.clipboard.writeText(result.getClipboardText());
            this.copyLabel.textContent = "Copied";
        } catch {
            this.copyLabel.textContent = "Copy failed";
        }

        window.clearTimeout(this.copyLabelResetTimer);
        this.copyLabelResetTimer = window.setTimeout(() => {
            this.copyLabel.textContent = "Copy result";
        }, 1800);
    }
}
