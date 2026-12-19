import {elementById} from "../../src/ui/elementById";
import {setIcon} from "../../src/ui/setIcon";

jest.mock("../../src/ui/elementById");

describe('setIcon', () => {
    test.each(["/icons.svg", "/tolerance-identifier/icons.svg"])(
        'Changing the symbol keeps the sprite at %s',
        sprite => {
            const icon = {href: {baseVal: sprite + "#moon"}} as SVGUseElement;
            jest.mocked(elementById).mockReturnValue(icon);

            setIcon("theme-icon", "sun");
            expect(icon.href.baseVal).toBe(sprite + "#sun");

            setIcon("theme-icon", "moon");
            expect(icon.href.baseVal).toBe(sprite + "#moon");
        }
    );
});
