/**
 * Looks up an element that the page must provide.
 *
 * @param id the element's HTML identifier without the leading hash.
 * @throws Error if the page has no element with that identifier.
 */
export function elementById<T extends Element = HTMLElement>(id: string): T {
    const element = document.querySelector<T>("#" + id);

    if (!element) {
        throw new Error(`Expected an element with the ID "${id}".`);
    }

    return element;
}
