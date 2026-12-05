# Pizarro Studios Design System — Prototype

**Status:** isolated visual prototype  
**Target:** Pizarro Studios public website  
**Production status:** not deployed; existing root `index.html` is unchanged.

## Preview

Open `index.html` directly, or run a local static server from the repository root:

```bash
python3 -m http.server 8080
```

Then visit:

`http://localhost:8080/design-system-prototype/`

## What is included

- `tokens.css` — shared color, typography, spacing, radius, shadow and layout tokens.
- `components.css` — reusable navigation, buttons, cards, tags, project panels, process steps, chart and responsive layout styles.
- `main.js` — mobile navigation, progressive reveal animation and an illustrative ECharts chart.
- `index.html` — standalone demonstration page.

## Brand decisions

This prototype deliberately preserves the existing Pizarro Studios visual language from the production website and `cinematic/brand-system/VISUAL-BIBLE.md`:

- Background: `#05070a`
- Panels: `#0a1015`, `#0d151b`
- System accent: cyan `#55d8e8`
- Human accent: amber `#e8934f`
- Primary text: `#edf4f5`
- Muted text: `#8a9aa0`

It does not introduce a generic purple/blue startup gradient. Cyan and amber retain their existing meanings.

## Tool adoption decisions

The current production website is plain static HTML/CSS/JavaScript with no build step. To avoid an unnecessary framework migration:

- **Anime.js** is used as a progressive enhancement for reveal motion.
- **Apache ECharts** is used for one clearly labeled illustrative chart.
- **React Bits** is not imported directly: its React component model would add a framework dependency to this static site.
- **KokonutUI** is not imported directly: its React/Tailwind component workflow does not match the existing no-build static site.
- **Watermelon UI** is treated as a layout reference rather than copied into the existing page; the prototype uses reusable local CSS components instead.

Anime.js and ECharts are loaded from pinned CDN versions in this prototype only. If the CDN is unavailable, the page remains readable and the chart has a text fallback. Before production adoption, vendor assets or approve the external dependency policy, verify current licenses, and test performance.

## Safety and release boundary

- This directory is separate from the production root page.
- No production files are changed by this prototype.
- No deployment or hosting configuration is changed.
- Sample chart values are illustrative and are not customer results.
- Project statuses intentionally distinguish MVP, internal MVP and interactive prototype.
- No credentials, customer data or private implementation details are included.

## Next review

Review the visual direction on desktop and mobile, verify the content and links, test keyboard navigation and reduced-motion behavior, and decide which components are ready to graduate into the production site. Production adoption requires explicit approval.
