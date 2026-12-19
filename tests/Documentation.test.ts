import {readFileSync} from "node:fs";
import {ISO_2768_TABLE} from "../src/iso-2768-table";
import {ISO_286_TABLE} from "../src/iso-286-table";
import {ToleranceStandardIdentifierFactory} from "../src/ToleranceStandardIdentifierFactory";
import {CalculatorController} from "../src/ui/CalculatorController";
import {DimensionInputParser} from "../src/ui/DimensionInputParser";

// These reference tables use plain cells. Locate each by its header so that
// changes to headings, explanations or the order of sections do not affect it.
function table(file: string, firstColumn: string) {
    const lines = readFileSync("docs/" + file, "utf8").split(/\r?\n/);
    const cells = (line: string) => line.trim().slice(1, -1).split("|").map(cell => cell.trim());
    const start = lines.findIndex(line => line.startsWith("|") && cells(line)[0] === firstColumn);
    if (start < 0) throw new Error(`${file}: missing table for ${firstColumn}`);

    const headers = cells(lines[start]);
    if (!cells(lines[start + 1]).every(cell => /^:?-+:?$/.test(cell))) {
        throw new Error(`${file}:${start + 2}: missing table separator`);
    }
    const rows: string[][] = [];
    for (let i = start + 2; lines[i]?.startsWith("|"); i++) {
        const row = cells(lines[i]);
        if (row.length !== headers.length) throw new Error(`${file}:${i + 1}: expected ${headers.length} cells`);
        rows.push(row);
    }
    return {headers, rows};
}

describe("ISO 2768-1:1989 linear deviations in mm", () => {
    const {headers, rows} = table("iso-2768-1-1989.md", "Permissible deviations in mm for ranges in nominal lengths");
    const classes = ["fineTolerance", "mediumTolerance", "coarseTolerance", "veryCoarseTolerance"] as const;

    test("Includes every linear range and class", () => {
        expect(headers.slice(1)).toEqual(["f (fine)", "m (medium)", "c (coarse)", "v (very coarse)"]);
        expect(rows).toHaveLength(ISO_2768_TABLE.length);
    });

    ISO_2768_TABLE.forEach((entry, index) => {
        const range = entry.nominalSizeRange;
        const lower = range.getLowerBound();
        const prefix = range.containsDimension(lower) ? "" : "over ";
        const label = prefix + lower.getMillimetres() + " up to " + range.getUpperBound().getMillimetres();

        test(label + " mm endpoints", () => {
            expect(range.containsDimension(range.getUpperBound())).toBe(true);
            expect(rows[index][0]).toBe(label);
        });
        classes.forEach((key, column) => {
            test(label + " mm, " + headers[column + 1], () => {
                const cell = rows[index][column + 1];
                const tolerance = entry[key];
                if (!tolerance) {
                    expect(cell).toBe("--");
                    return;
                }
                expect(cell).toMatch(/^±\d+(\.\d+)?$/);
                const magnitude = Number(cell.slice(1));
                expect([tolerance.getUpper(), tolerance.getLower()]).toEqual([magnitude, -magnitude]);
            });
        });
    });
});

describe("ISO 286-1:2010 widths", () => {
    const {headers, rows} = table("iso-286-1-2010.md", "Nominal size above");
    const grades = ["IT6", "IT7", "IT8", "IT9", "IT10"] as const;

    test("Includes every range and supported grade", () => {
        expect(headers[1]).toBe("Up to and including");
        expect(headers.slice(headers.indexOf("IT6"), headers.indexOf("IT6") + 5)).toEqual(grades);
        expect(rows).toHaveLength(ISO_286_TABLE.length);
    });

    ISO_286_TABLE.forEach((entry, index) => {
        const range = entry.nominalSizeRange;
        const lower = range.getLowerBound();
        const upper = range.getUpperBound();
        const endpoints = [lower.getMillimetres(), upper.getMillimetres()];
        const label = "over " + endpoints.join(" up to ") + " mm";

        test(label + " endpoints", () => {
            expect(range.containsDimension(lower)).toBe(false);
            expect(range.containsDimension(upper)).toBe(true);
            expect(rows[index].slice(0, 2)).toEqual(endpoints.map(String));
        });
        grades.forEach(grade => {
            test(label + ", " + grade + " in µm", () => {
                const cell = rows[index][headers.indexOf(grade)];
                const width = entry[grade];
                if (!width) {
                    expect(cell).toBe("");
                    return;
                }
                expect(cell).toMatch(/^\d+\.\d+$/);
                expect(width.getWidthInMillimetres() * 1000).toBeCloseTo(Number(cell) * 1000, 9);
            });
        });
    });
});

describe("Worked examples in the user guide", () => {
    const {headers, rows} = table("using-the-identifier.md", "Nominal dimension");
    const calculator = new CalculatorController(
        ToleranceStandardIdentifierFactory.createChainedIso2768AndIso286Identifier(),
        {show: jest.fn()}, {show: jest.fn(), scrollIntoView: jest.fn()}, {add: jest.fn()}
    );

    test("Includes both input modes and the two introductory examples", () => {
        expect(headers.slice(2)).toEqual(["Minimum", "Maximum", "Width", "Match"]);
        expect(rows.map(row => row.slice(0, 2))).toEqual(expect.arrayContaining([["25", "±0.2"], ["12", "+0.018 / 0"]]));
    });

    test.each(rows)("%s mm with %s", (nominal, input, minimum, maximum, width, match) => {
        expect(input).toMatch(/^(?:±\d+(?:\.\d+)?|[+-]?\d+(?:\.\d+)? \/ [+-]?\d+(?:\.\d+)?)$/);
        const [upper, lower] = input.split(" / ");
        const measurement = input.startsWith("±")
            ? DimensionInputParser.parseSymmetrical(nominal, input.slice(1))
            : DimensionInputParser.parseDeviations(nominal, upper, lower);
        const result = calculator.identify(measurement);
        const designation = result.standardName === "ISO 286"
            ? "ISO 286 grade " + result.classOrGrade
            : result.standardName;

        expect({
            minimum: Number(result.minimumSize),
            maximum: Number(result.maximumSize),
            width: Number(result.toleranceWidth),
            match: designation
        }).toEqual({minimum: Number(minimum), maximum: Number(maximum), width: Number(width), match});
    });
});
