import {DeviationTolerance} from "../src/DeviationTolerance";
import {SymmetricalTolerance} from "../src/SymmetricalTolerance";
import {ToleranceCoverageChecker} from "../src/ToleranceCoverageChecker";

describe('ToleranceCoverageChecker.covers', () => {

    test('A tolerance covers itself', () => {
        const tolerance = SymmetricalTolerance.fromMillimetres(0.1);
        expect(ToleranceCoverageChecker.covers(tolerance, tolerance)).toBe(true);
    });

    test('A wider symmetric tolerance covers a narrower one', () => {
        const wider = SymmetricalTolerance.fromMillimetres(0.2);
        const narrower = SymmetricalTolerance.fromMillimetres(0.1);
        expect(ToleranceCoverageChecker.covers(wider, narrower)).toBe(true);
    });

    test('A narrower symmetric tolerance cannot cover a wider one', () => {
        const narrower = SymmetricalTolerance.fromMillimetres(0.1);
        const wider = SymmetricalTolerance.fromMillimetres(0.2);
        expect(ToleranceCoverageChecker.covers(narrower, wider)).toBe(false);
    });

    test.each([
        {upper: 0.1, lower: -0.3, shared: 'upper'},
        {upper: 0.3, lower: -0.1, shared: 'lower'}
    ])('An asymmetric tolerance covers ±0.1 mm when only the $shared limit coincides', ({upper, lower}) => {
        const outer = DeviationTolerance.fromUpperAndLowerBoundsInMillimetres(upper, lower);
        const inner = SymmetricalTolerance.fromMillimetres(0.1);
        expect(ToleranceCoverageChecker.covers(outer, inner)).toBe(true);
    });

    test.each([
        {upper: 0.1, lower: -0.3, exceeded: 'upper'},
        {upper: 0.3, lower: -0.1, exceeded: 'lower'}
    ])('Equal width is insufficient when ±0.2 mm exceeds the $exceeded limit', ({upper, lower}) => {
        const outer = DeviationTolerance.fromUpperAndLowerBoundsInMillimetres(upper, lower);
        const inner = SymmetricalTolerance.fromMillimetres(0.2);
        expect(ToleranceCoverageChecker.covers(outer, inner)).toBe(false);
    });
});
