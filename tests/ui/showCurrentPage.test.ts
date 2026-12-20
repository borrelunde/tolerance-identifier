import {showCurrentPage} from "../../src/ui/showCurrentPage";

function openPage(hash: string) {
    const pages = ["identifier", "standards", "history"].map(id => ({id, hidden: true}));
    const links = pages.map(page => ({
        hash: "#" + page.id,
        setAttribute: jest.fn(),
        removeAttribute: jest.fn()
    }));
    const headings = ["general-tolerances-heading", "tolerance-grades-heading"].map(id => ({
        id, focus: jest.fn(), scrollIntoView: jest.fn()
    }));
    const currentSheet = {textContent: ""};
    const sheetCount = {textContent: ""};

    Object.assign(globalThis, {
        window: {location: {hash}, scrollTo: jest.fn()},
        document: {
            querySelectorAll: (selector: string) => {
                if (selector === "nav a") return links;
                if (selector === "main > section") return pages;
                if (selector === "#standards h2") return headings;
                return [];
            },
            querySelector: (selector: string) => {
                if (selector === "#current-sheet") return currentSheet;
                if (selector === "#sheet-count") return sheetCount;
                return null;
            }
        }
    });

    showCurrentPage();

    return {
        visible: pages.filter(page => !page.hidden).map(page => page.id),
        sheet: currentSheet.textContent + " / " + sheetCount.textContent,
        heading: headings.find(heading => "#" + heading.id === hash),
        links
    };
}

describe("showCurrentPage", () => {
    test.each([
        ["", "identifier", "01 / 03"],
        ["#identifier", "identifier", "01 / 03"],
        ["#standards", "standards", "02 / 03"],
        ["#history", "history", "03 / 03"],
        ["#unknown", "identifier", "01 / 03"]
    ])('Opens "%s" on %s with sheet number %s', (hash, page, sheet) => {
        const result = openPage(hash);

        expect(result.visible).toEqual([page]);
        expect(result.sheet).toBe(sheet);
    });

    test.each(["#general-tolerances-heading", "#tolerance-grades-heading"])(
        "Opens the standards sheet at %s",
        hash => {
            const result = openPage(hash);

            expect(result.visible).toEqual(["standards"]);
            expect(result.sheet).toBe("02 / 03");
            expect(result.links[1].setAttribute).toHaveBeenCalledWith("aria-current", "page");
            expect(result.heading?.focus).toHaveBeenCalled();
            expect(result.heading?.scrollIntoView).toHaveBeenCalled();
        }
    );
});
