import assert from "node:assert/strict";
import {readdirSync, readFileSync} from "node:fs";
import {join, relative, sep} from "node:path";
import {test} from "node:test";
import {resolveConfig} from "vite";

const {base, build} = await resolveConfig({}, "build");
const site = new URL("https://borrelunde.github.io/tolerance-identifier/");

// Compare published names exactly, even on case-insensitive file systems.
const files = new Set(readdirSync(build.outDir, {recursive: true, withFileTypes: true})
    .filter(entry => entry.isFile())
    .map(entry => relative(build.outDir, join(entry.parentPath, entry.name)).split(sep).join("/")));

function readOutput(file) {
    assert(files.has(file), "Missing build output: " + file);
    return readFileSync(join(build.outDir, file), "utf8");
}

/**
 * Resolves an asset as the browser would, relative to its HTML or CSS file.
 */
function checkAsset(reference, source) {
    const url = new URL(reference, new URL(source, site));
    if (url.origin !== site.origin || reference.startsWith("#")) {
        return;
    }

    assert(url.pathname.startsWith(site.pathname),
        source + " points outside " + site.pathname + ": " + reference);
    const file = decodeURIComponent(url.pathname.slice(site.pathname.length));
    assert(files.has(file), source + " references a missing file: " + reference);
}

test("Vite builds for the GitHub Pages project path", () => {
    assert.equal(base, site.pathname);
});

test("The entry page links to the built script, stylesheet and local assets", () => {
    const html = readOutput("index.html");
    assert.match(html, /<script\b[^>]*\bsrc=/i);
    assert.match(html, /<link\b(?=[^>]*\brel=["']stylesheet["'])[^>]*\bhref=/i);
    for (const [, reference] of html.matchAll(/\s(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
        checkAsset(reference, "index.html");
    }
});

test("GitHub links announce a new tab and leave the calculator open", () => {
    const html = readOutput("index.html");
    const links = html.match(/<a\s[^>]*\bhref=["']https:\/\/github\.com\/[^>]*>/gi);
    assert.ok(links, "Missing GitHub links");
    for (const link of links) {
        assert.match(link, /\starget=["']_blank["']/);
        assert.match(link, /\srel=["']noopener["']/);
        assert.match(link, /\saria-label=["'][^"']*opens in a new tab/i);
    }
});

test("Stylesheets refer to published assets", () => {
    for (const source of files) {
        if (!source.endsWith(".css")) continue;

        const css = readOutput(source);
        for (const [, reference] of css.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)) {
            checkAsset(reference, source);
        }
    }
});

test("Both license notices match their sources", () => {
    assert(readOutput("LICENSE") === readFileSync("LICENSE", "utf8"), "Project license differs");
    assert(readOutput("VITE-LICENSE.md") === readFileSync("node_modules/vite/LICENSE.md", "utf8"),
        "Vite license differs");
});
