import {elementById} from "./elementById";

/**
 * Keeps the last 20 submissions until the user clears the list or leaves the page.
 */
export class CalculationHistory {

    private static readonly limit = 20;

    private readonly list = elementById("history-list");
    private readonly clearButton = elementById("clear");
    private readonly emptyMessage = elementById("empty");

    constructor() {
        this.clearButton.onclick = () => this.clear();
        this.clear();
    }

    /**
     * Adds a calculation to the top of the history.
     *
     * When the list is full, the oldest entry drops off.
     *
     * @param summary the dimension, tolerance and result shown in the list.
     * @param restore reloads the original measurement when the user selects it.
     */
    add(summary: string, restore: () => void): void {
        const restoreButton = document.createElement("button");
        restoreButton.textContent = "Use again";
        restoreButton.onclick = () => {
            restore();
            window.location.hash = "identifier";
        };

        const entry = document.createElement("li");
        entry.append(summary, restoreButton);
        this.list.prepend(entry);

        if (this.list.childElementCount > CalculationHistory.limit) {
            this.list.lastElementChild?.remove();
        }

        this.emptyMessage.hidden = true;
        this.clearButton.hidden = false;
    }

    private clear(): void {
        this.list.replaceChildren();
        this.emptyMessage.hidden = false;
        this.clearButton.hidden = true;
    }
}
