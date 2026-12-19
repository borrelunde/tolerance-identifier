import {Iso286ToleranceGrade, Iso286ToleranceStandard} from "../src/Iso286ToleranceStandard";

describe('ISO 286  Tolerance Standard', () => {

    test('Reports the reference, designation and classification for IT7', () => {
        const standard = Iso286ToleranceStandard.fromToleranceGrade('IT7');

        expect(standard.reference).toBe('ISO 286-1:2010');
        expect(standard.getDesignation()).toBe('ISO 286');
        expect(standard.getClassification()).toBe('IT7');
    });

    describe('When constructing with factory method', () => {

        const toleranceGrades: Iso286ToleranceGrade[] = ['IT6', 'IT7', 'IT8', 'IT9', 'IT10'];

        toleranceGrades.forEach(toleranceGrade => {
            test(`Tolerance grade getter should return tolerance grade '${toleranceGrade}'`, () => {
                const toleranceStandard: Iso286ToleranceStandard = Iso286ToleranceStandard.fromToleranceGrade(toleranceGrade);
                expect(toleranceStandard.getToleranceGrade()).toBe(toleranceGrade);
            });
        });
    })
});
