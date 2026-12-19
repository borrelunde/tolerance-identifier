import {Dimension} from "../src/Dimension";

describe('Dimension', () => {

    test.each([0, 1, 1.5, -1, -1.5])('Should preserve %s mm', millimetres => {
        const dimension = Dimension.fromMillimetres(millimetres);
        expect(dimension.getMillimetres()).toBe(millimetres);
    });

    describe('When comparing dimensions with 2 mm', () => {

        const reference = Dimension.fromMillimetres(2);

        test.each([
            {millimetres: 1, expected: false},
            {millimetres: 2, expected: false},
            {millimetres: 3, expected: true}
        ])('Should return $expected when checking whether $millimetres mm is greater than 2 mm',
            ({millimetres, expected}) => {
                const dimension = Dimension.fromMillimetres(millimetres);
                expect(dimension.greaterThan(reference)).toBe(expected);
            });

        test.each([
            {millimetres: 1, expected: false},
            {millimetres: 2, expected: true},
            {millimetres: 3, expected: true}
        ])('Should return $expected when checking whether $millimetres mm is greater than or equal to 2 mm',
            ({millimetres, expected}) => {
                const dimension = Dimension.fromMillimetres(millimetres);
                expect(dimension.greaterThanOrEqual(reference)).toBe(expected);
            });

        test.each([
            {millimetres: 1, expected: true},
            {millimetres: 2, expected: false},
            {millimetres: 3, expected: false}
        ])('Should return $expected when checking whether $millimetres mm is less than 2 mm',
            ({millimetres, expected}) => {
                const dimension = Dimension.fromMillimetres(millimetres);
                expect(dimension.lessThan(reference)).toBe(expected);
            });

        test.each([
            {millimetres: 1, expected: true},
            {millimetres: 2, expected: true},
            {millimetres: 3, expected: false}
        ])('Should return $expected when checking whether $millimetres mm is less than or equal to 2 mm',
            ({millimetres, expected}) => {
                const dimension = Dimension.fromMillimetres(millimetres);
                expect(dimension.lessThanOrEqual(reference)).toBe(expected);
            });
    });
});
