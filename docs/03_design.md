# Design

## Sitemap and wireframes
`diagrams/sitemap.mmd`, `diagrams/wireframes.md`.

## UML diagrams
`diagrams/usecase.mmd` (sequence), `diagrams/components.mmd` (class/component).

## Architecture and page structure
Static single page: `index.html` (semantic sections), `style.css`, `i18n.js`. No build, no server code.

## Navigation
Sticky header with anchor links; on <=700 px links collapse behind the menu button (`data-testid="menu"`). Language buttons stay visible in the header.

## Language switching
`i18n.js` holds a dictionary per language; `apply(lang)` updates `<html lang>`, `<title>`, meta description, texts, alt text and aria labels. Initial language: URL hash (#kk/#ru/#en) > localStorage > browser language > English.

## Storage
Only `localStorage` key `lang` (wrapped in try/catch). No cookies, no server data.

## Design decisions and trade-offs
1. Single page + JS dictionary instead of three separate HTML pages: one source of structure, easy to keep translations consistent; trade-off: text is injected by JS, so no-JS visitors and crawlers see less (mitigated by English `<title>` and meta in HTML).
2. Contact form without backend instead of PHP mail: no exposed address and no server secrets; trade-off: messages are not actually delivered (documented as a limitation).
3. Plain CSS instead of a framework: tiny page, no dependencies; trade-off: more hand-written CSS.

## Reused components
None. See `LICENSES.md`.

## Known limitation: no Content-Security-Policy
A CSP meta tag was suggested in the AI review (R-06) and not added. The site has no user-supplied HTML and no external assets; whether a meta CSP would conflict with content injected by the free host was not tested.
