import {DimensionWithTolerance} from "../DimensionWithTolerance";
import {SymmetricalTolerance} from "../SymmetricalTolerance";
import {DimensionInputParser, InvalidDimensionInput} from "./DimensionInputParser";
import {elementById} from "./elementById";

/**
 * Keeps the symmetric tolerance and the two signed deviations in sync.
 * Changing the input mode preserves the limits whenever both modes can
 * express them.
 */
export class DimensionForm {

    private readonly form = elementById<HTMLFormElement>("dimension-form");
    private readonly nominalDimension = elementById<HTMLInputElement>("nominal");
    private readonly symmetricalMode = elementById<HTMLInputElement>("symmetrical-mode");
    private readonly deviationMode = elementById<HTMLInputElement>("deviation-mode");
    private readonly toleranceMagnitude = elementById<HTMLInputElement>("amount");
    private readonly upperDeviation = elementById<HTMLInputElement>("upper");
    private readonly lowerDeviation = elementById<HTMLInputElement>("lower");
    private readonly error = elementById("error");

    onEdit(markPreviousResult: () => void): void {
        this.form.oninput = event => {
            if (event.target === this.toleranceMagnitude) {
                this.updateDeviations();
            } else if (event.target === this.upperDeviation || event.target === this.lowerDeviation) {
                this.updateSymmetricalTolerance();
            }

            this.showActiveFields();
            markPreviousResult();
        };
    }

    onReset(restoreDefaultExample: () => void): void {
        this.form.onreset = event => {
            event.preventDefault();
            restoreDefaultExample();
        };
    }

    /**
     * Registers a handler for form submissions.
     *
     * The form validates the active fields before calling the handler.
     * If validation fails, the form displays the error instead.
     *
     * @param identify called with the measurement only after validation succeeds.
     */
    onSubmit(identify: (measurement: DimensionWithTolerance) => void): void {
        this.form.onsubmit = event => {
            event.preventDefault();

            try {
                const measurement = this.read();
                identify(measurement);
            } catch (error) {
                if (!(error instanceof InvalidDimensionInput)) {
                    throw error;
                }

                this.error.textContent = error.message;
                this.error.hidden = false;
            }
        };
    }

    /**
     * Restores the measurement and its input mode.
     *
     * For example, a user who entered +0.2 and −0.2 separately sees
     * both fields again.
     *
     * @param measurement the example or previous calculation to display.
     */
    show(measurement: DimensionWithTolerance): void {
        const tolerance = measurement.getTolerance();
        const symmetrical = tolerance instanceof SymmetricalTolerance;

        this.nominalDimension.value = String(measurement.getDimension().getMillimetres());
        this.symmetricalMode.checked = symmetrical;
        this.deviationMode.checked = !symmetrical;

        this.upperDeviation.value = String(tolerance.getUpper());
        this.lowerDeviation.value = String(tolerance.getLower());

        this.updateSymmetricalTolerance();
        this.showActiveFields();
    }

    private updateDeviations(): void {
        const magnitude = DimensionInputParser.readDecimal(this.toleranceMagnitude.value);

        if (magnitude === null || magnitude <= 0) {
            this.upperDeviation.value = "";
            this.lowerDeviation.value = "";
            return;
        }

        this.upperDeviation.value = String(magnitude);
        this.lowerDeviation.value = String(-magnitude);
    }

    private updateSymmetricalTolerance(): void {
        const upper = DimensionInputParser.readDecimal(this.upperDeviation.value);
        const lower = DimensionInputParser.readDecimal(this.lowerDeviation.value);

        // Halving an asymmetric interval would silently shift both limits.
        const isSymmetrical = upper !== null && upper > 0 && lower === -upper;
        this.toleranceMagnitude.value = isSymmetrical ? String(upper) : "";
    }

    private read(): DimensionWithTolerance {
        if (this.symmetricalMode.checked) {
            return DimensionInputParser.parseSymmetrical(
                this.nominalDimension.value,
                this.toleranceMagnitude.value
            );
        }

        return DimensionInputParser.parseDeviations(
            this.nominalDimension.value,
            this.upperDeviation.value,
            this.lowerDeviation.value
        );
    }

    private showActiveFields(): void {
        this.error.hidden = true;
        elementById("symmetric").hidden = this.deviationMode.checked;
        elementById("bounds").hidden = this.symmetricalMode.checked;
    }
}
