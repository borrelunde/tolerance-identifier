import {execFileSync} from "node:child_process";
import {existsSync, readFileSync} from "node:fs";
import {posix as path} from "node:path";
import GithubSlugger from "github-slugger";
import MarkdownIt from "markdown-it";

// Use Git's spelling even on case-insensitive file systems. Include new guides
// before staging, but skip ignored dependencies and generated files.
const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    {encoding: "utf8"}).split("\0").filter(file => file && existsSync(file));
const paths = new Set([".", ...files]);
for (const file of files) {
    for (let dir = path.dirname(file); dir !== "."; dir = path.dirname(dir)) {
        paths.add(dir);
    }
}

const guides = files.filter(file => file.endsWith(".md"));
const parser = new MarkdownIt({html: true});
const headings = new Map();
const links = [];

function report(file, line, message) {
    console.error(`${file}:${line} ${message}`);
    process.exitCode = 1;
}

function collectLinks(file, token, line) {
    if (token.type === "image" && !token.content.trim()) report(file, line, "Missing image description");
    const url = token.attrGet("href") ?? token.attrGet("src");
    if (url !== null) links.push({file, line, url});

    // The README uses a picture element for its light and dark screenshots.
    if (token.type === "html_block" || token.type === "html_inline") {
        for (const [, value] of token.content.matchAll(/\b(?:src|srcset|href)=["']([^"']+)["']/gi)) {
            for (const item of value.split(",")) {
                links.push({file, line, url: item.trim().split(/\s+/)[0]});
            }
        }
    }
}

for (const file of guides) {
    const slugger = new GithubSlugger();
    const anchors = new Set();
    const source = readFileSync(file, "utf8");
    const lines = source.split(/\r?\n/);
    const tokens = parser.parse(source, {});
    let previousLevel = 0;
    for (const [index, token] of tokens.entries()) {
        const line = (token.map?.[0] ?? 0) + 1;
        // A missing space makes a heading an ordinary paragraph. Inspect
        // paragraph starts only, leaving fences and table cells alone.
        if (token.type === "paragraph_open" && /^ {0,3}#{1,6}[^#\s\d]/.test(lines[line - 1])) {
            report(file, line, "Missing space after heading marker");
        }
        if (token.type === "heading_open") {
            const level = Number(token.tag.slice(1));
            if (previousLevel && level > previousLevel + 1) report(file, line, "Skipped heading level");
            if (/^ {0,3}#{1,6}\s{2,}/.test(lines[line - 1])) report(file, line, "Extra heading space");
            previousLevel = level;
            const title = tokens[index + 1].children.map(child => child.content).join("");
            anchors.add(slugger.slug(title));
        }
        collectLinks(file, token, line);
        for (const child of token.children ?? []) collectLinks(file, child, line);
    }
    headings.set(file, anchors);
}

for (const {file, line, url} of links) {
    if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(url)) continue;
    const [location, fragment] = url.split("#");
    let target, anchor;
    try {
        target = decodeURIComponent(location.split("?")[0]);
        anchor = decodeURIComponent(fragment ?? "");
    } catch {
        report(file, line, `Invalid URL encoding: ${url}`);
        continue;
    }
    const base = target.startsWith("/") ? "." : path.dirname(file);
    const destination = target ? path.join(base, target).replace(/\/$/, "") : file;
    const anchors = headings.get(destination);
    if (!paths.has(destination) || (anchor && anchors && !anchors.has(anchor))) {
        report(file, line, `Unknown ${paths.has(destination) ? "heading" : "path"}: ${url}`);
    }
}

if (!process.exitCode) console.log(`Checked ${guides.length} Markdown files.`);
