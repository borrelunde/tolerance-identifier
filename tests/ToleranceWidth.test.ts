import {ToleranceWidth} from "../src/ToleranceWidth";

describe('ToleranceWidth', () => {

    describe('When constructing a tolerance width from millimetres', () => {

        test.each([0, 0.5])('Should preserve %s mm', millimetres => {
            const width = ToleranceWidth.fromMillimetres(millimetres);
            expect(width.getWidthInMillimetres()).toBe(millimetres);
        });

        const invalidWidths = [-0.5, Infinity, -Infinity, NaN];

        test.each(invalidWidths)('Should reject %s mm', millimetres => {
            expect(() => ToleranceWidth.fromMillimetres(millimetres)).toThrow(RangeError);
        });
    });

    describe('When constructing a tolerance width from micrometres', () => {

        test.each([
            {micrometres: 0, millimetres: 0},
            {micrometres: 500, millimetres: 0.5}
        ])('Should convert $micrometres µm to $millimetres mm', ({micrometres, millimetres}) => {
            const width = ToleranceWidth.fromMicrometres(micrometres);
            expect(width.getWidthInMillimetres()).toBe(millimetres);
        });

        const invalidWidths = [-500, Infinity, -Infinity, NaN];

        test.each(invalidWidths)('Should reject %s µm', micrometres => {
            expect(() => ToleranceWidth.fromMicrometres(micrometres)).toThrow(RangeError);
        });
    });
});
