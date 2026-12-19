# Getting started with Vite

Follow the [development guide](development.md#run-the-website) to install
the project dependencies and start Vite. It serves [index.html](../index.html)
at `/` and reloads the page as you edit the source.

## How asset paths work

GitHub Pages serves the calculator under `/tolerance-identifier/`.
[vite.config.ts](../vite.config.ts) sets that base path for both the
production build and the local preview.

Keep public images and icons in [public/](../public/). Refer to them
from HTML or CSS with paths such as `/mark.svg`. During the build, Vite
rewrites that path to `/tolerance-identifier/mark.svg`.

Vite leaves ordinary strings in TypeScript alone. To switch icons,
use [setIcon](../src/ui/setIcon.ts). It changes the symbol after `#`
and keeps the path Vite put in the HTML.

After changing an asset, [check the production build](development.md#check-the-production-build).
An image can load at `/` during development and still fail on GitHub Pages.
