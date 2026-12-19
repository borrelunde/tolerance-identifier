import {elementById} from "./elementById";

/**
 * Keeps the last 20 submissions until the user clears the list or leaves the page.
 */
export class CalculationHistory {

    private static readonly limit = 20;

    private readonly list = elementById("history-list");
    private readonly emptyMessage = elementById("empty");

    /**
     * Adds a calculation to the top of the history.
     *
     * When the list is full, the oldest entry drops off.
     *
     * @param summary the dimension, tolerance and result shown in the list.
     */
    add(summary: string): void {
        const entry = document.createElement("li");
        entry.textContent = summary;
        this.list.prepend(entry);

        if (this.list.childElementCount > CalculationHistory.limit) {
            this.list.lastElementChild?.remove();
        }

        this.emptyMessage.hidden = true;
    }
}
