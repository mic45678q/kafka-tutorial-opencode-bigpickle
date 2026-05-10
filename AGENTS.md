# Kafka Tutorial — Agent Guide

## No build step
This is a flat static site. Open `index.html` directly in a browser. No server, bundler, or dependency install needed.

## Adding a new page requires 3 edits
1. **Create** the HTML file in `pages/` (copy `template.html`)
2. **Register** it in `assets/js/main.js` — add an entry to the `pages` array
3. **Add a TOC card** in `index.html` inside the `.toc-grid` div — the sidebar and prev/next nav are auto-generated from the `pages` array, but the landing page grid is hand-maintained

## Path conventions
- Files in `pages/` reference assets with `../assets/...`
- `index.html` (at root) references assets with `assets/...` (no `../`)
- Links from `index.html` to pages use `pages/01-introduction.html`

## `createPage()` helper in `main.js`
There's a `createPage(title, subtitle, content, currentNum)` function that returns a full HTML string — a faster alternative to copying `template.html` if adding pages programmatically.

## Template quirk
`template.html` has an HTML comment (`<!-- Replace XX... -->`) inside a `<script>` tag. This is invalid HTML-in-JS. Either remove the comment or use `//` instead when creating a real page.

## Verification
No tests, linter, or CI. Open the new page in a browser and check:
- Sidebar highlights the active page
- Prev/next links work and point to adjacent pages
- The page appears in the landing page grid
- Asset paths resolve correctly
