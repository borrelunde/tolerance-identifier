import {elementById} from "./elementById";

/**
 * Changes the symbol while keeping the sprite path Vite wrote into the page.
 *
 * @param id the ID of the SVG use element.
 * @param symbol the symbol ID in the sprite.
 */
export function setIcon(id: string, symbol: string): void {
    const icon = elementById<SVGUseElement>(id);
    const [sprite] = icon.href.baseVal.split("#");
    icon.href.baseVal = sprite + "#" + symbol;
}
