# Design (always loaded)

Source: direction B, "the receipt", from the Daftr repo's `docs/design-reviews/10.8-landing/`.

- **The look is fixed.** Any change to the look (layout, palette, type, new sections) needs a new design review sheet in the Daftr repo first, and the owner picks. The navbar, the hero's paper, the day's slider, the monitor, the download ticket, the needs, the questions, the help, What's new and the drawings were changed with the owner on 2026-12-31, from pictures of the page. Text-only fixes and fixes that restore the chosen look are exempt.
- **Tokens only.** Colours come from `src/styles/tokens.css` (Daftr's doc 29 palette and officehut's `--oh-*`). No raw hex, `rgb()` or `hsl()` outside it; `pnpm check` fails on them. Type sizes, spacing and radii follow the sheet's values; a new one is added as a token, not repeated as a one-off.
- **officehut first**, page CSS (`src/styles/site.css`) second. No other UI library, no icon pack, no CSS framework.
- **Banned AI-template look:** gradient blobs, glassmorphism, generic three-icon feature grids, floating device mockups, emoji in headings, stock illustrations, fake logos, testimonials, invented stats.
- **A screenshot is a whole window** of the app (from the Daftr repo's `docs/screenshots/` or `docs/user-guide/shots/`), large enough to read, never a cut piece; `width`, `height` and `alt` set. **A scene** (`DayScene.tsx`) shows what the program does with a few simple shapes, says it is a drawing with example figures, and links to the real screen in the guide (owner, 2026-12-31).
- **Never the same drawing twice in view:** a scene has no icon the tab or the title already shows.
- **Type:** the app's IBM Plex Sans Arabic (Arabic and Latin), self-hosted in `public/fonts`, at most two weights (400 and 700). Body line length is capped (`max-inline-size` in `ch`).
- **Motion:** tied to what the drawing shows, once when it is first seen, and always behind `prefers-reduced-motion` (`Seen.tsx`). What plays by itself (the day's slider) can be paused and waits under the pointer (owner, 2026-12-31).
- **Drawings:** Daftr's own, in one style: [drawings](drawings.md). Never an icon library.
- **Accessibility:** WCAG AA contrast, a visible focus ring, copy buttons and the language switch reachable by keyboard, correct `lang` and `dir` per page, the page readable with JavaScript off.
- **Logical CSS only**, and every change in both languages (`rtl-and-languages.md`).
