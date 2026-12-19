import {copyFileSync} from "node:fs";

copyFileSync("LICENSE", "dist/LICENSE");
copyFileSync("node_modules/vite/LICENSE.md", "dist/VITE-LICENSE.md");
