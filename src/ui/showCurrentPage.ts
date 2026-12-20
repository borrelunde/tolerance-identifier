import {elementById} from "./elementById";

/**
 * Displays the requested page and numbers sheets in page order.
 *
 * A table heading opens Standards. An empty or unknown fragment
 * opens the first page (Identifier).
 */
export function showCurrentPage(): void {
    const links = document.querySelectorAll<HTMLAnchorElement>("nav a");
    const pages = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const headings = document.querySelectorAll<HTMLElement>("#standards h2");
    const fragment = window.location.hash.slice(1);
    const heading = Array.from(headings).find(heading => heading.id === fragment);
    const requestedPage = heading ? "standards" : fragment;
    const currentPage = pages.find(page => page.id === requestedPage) ?? pages[0];

    pages.forEach(page => {
        page.hidden = page !== currentPage;
    });

    links.forEach(link => {
        if (link.hash === "#" + currentPage.id) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    elementById("current-sheet").textContent = String(pages.indexOf(currentPage) + 1).padStart(2, "0");
    elementById("sheet-count").textContent = String(pages.length).padStart(2, "0");

    if (heading) {
        heading.focus({preventScroll: true});
        heading.scrollIntoView();
    } else {
        window.scrollTo(0, 0);
    }
}
