import {elementById} from "../../src/ui/elementById";
import {setIcon} from "../../src/ui/setIcon";
import {setupThemeButton} from "../../src/ui/setupThemeButton";

jest.mock("../../src/ui/elementById");
jest.mock("../../src/ui/setIcon");

function openPage(systemDark: boolean, savedTheme?: string) {
    const button = {setAttribute: jest.fn(), onclick: jest.fn()};
    jest.mocked(elementById).mockReturnValue(button as unknown as HTMLElement);
    let darkMode = false;
    const root = {
        dataset: {theme: savedTheme},
        classList: {
            toggle: jest.fn((name: string, dark: boolean) => darkMode = dark),
            contains: () => darkMode
        }
    };
    const system = Object.assign(new EventTarget(), {matches: systemDark});
    const storage = {setItem: jest.fn()};
    Object.assign(globalThis, {
        document: {documentElement: root},
        window: {matchMedia: () => system},
        localStorage: storage
    });

    setupThemeButton();

    return {
        storage,
        toggle: () => button.onclick(),
        changeSystem(dark: boolean) {
            system.matches = dark;
            system.dispatchEvent(new Event("change"));
        },
        expectDark(dark: boolean) {
            expect(root.classList.toggle).toHaveBeenLastCalledWith("dark", dark);
            expect(button.setAttribute).toHaveBeenLastCalledWith("aria-pressed", String(dark));
            expect(setIcon).toHaveBeenLastCalledWith("theme-icon", dark ? "sun" : "moon");
        }
    };
}

describe("Theme button", () => {
    test.each([true, false])("Follows the system until a manual choice (dark = %s)", dark => {
        const page = openPage(dark);
        page.expectDark(dark);
        page.changeSystem(!dark);
        page.expectDark(!dark);
        expect(page.storage.setItem).not.toHaveBeenCalled();

        page.toggle();
        page.expectDark(dark);
        expect(page.storage.setItem).toHaveBeenCalledWith("tolerance-identifier.theme", dark ? "dark" : "light");
        page.changeSystem(dark);
        page.changeSystem(!dark);
        page.expectDark(dark);
    });

    test.each(["dark", "light"])("Keeps the saved %s theme across system changes", theme => {
        const dark = theme === "dark";
        const page = openPage(!dark, theme);
        page.expectDark(dark);
        page.changeSystem(dark);
        page.changeSystem(!dark);
        page.expectDark(dark);
        page.toggle();
        page.expectDark(!dark);
    });

    test("Keeps the manual choice on this page if storage rejects writes", () => {
        const page = openPage(false);
        page.storage.setItem.mockImplementation(() => { throw new Error("Storage blocked"); });
        page.toggle();
        page.changeSystem(true);
        page.changeSystem(false);
        page.expectDark(true);
        page.toggle();
        page.expectDark(false);
    });
});
