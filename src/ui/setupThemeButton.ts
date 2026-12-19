import {elementById} from "./elementById";
import {setIcon} from "./setIcon";

/** Follows the system theme until the user chooses a theme with the button. */
export function setupThemeButton(): void {
    const root = document.documentElement;
    const button = elementById("theme");
    const system = window.matchMedia("(prefers-color-scheme: dark)");

    function render(dark: boolean): void {
        root.classList.toggle("dark", dark);
        button.setAttribute("aria-pressed", String(dark));
        setIcon("theme-icon", dark ? "sun" : "moon");
    }

    function followSystem(): void {
        render(system.matches);
    }

    if (root.dataset.theme) {
        render(root.dataset.theme === "dark");
    } else {
        followSystem();
        system.addEventListener("change", followSystem);
    }

    button.onclick = () => {
        system.removeEventListener("change", followSystem);
        const dark = !root.classList.contains("dark");
        render(dark);
        root.dataset.theme = dark ? "dark" : "light";
        try {
            localStorage.setItem("tolerance-identifier.theme", root.dataset.theme);
        } catch {
            // Keep the selection for this page when the browser blocks storage.
        }
    };
}
