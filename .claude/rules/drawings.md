---
paths:
  - "src/art.ts"
  - "src/components/**"
  - "src/styles/**"
  - "scripts/brand-guide.mjs"
---

# Drawings

The owner's house style, chosen on 2026-12-31: small, friendly, flat drawings with a body and a colour. Thin line icons were tried first and turned down: they look like any icon library.

## How one is drawn

- `0 0 48 48`, shown at 40 to 84 px. Made here by hand, never taken from a library, a stock site or a generator.
- Flat fills, round corners (4 to 7 for a body, 1 to 3 for a detail). **No outlines, no gradients, no shadows.** A line is only a detail inside a shape: writing, a tick, a cord.
- **One body colour in a light and a dark tone, white paper, and one touch of gold.** The gold is the part that matters (the scanner's light, the ribbon, the lock's hole), as in Daftr's logo. Green only for money, goods coming in and "it works".

| Name | Value | For |
|---|---|---|
| `--art-blue` | `#4a7fd1` | The body |
| `--art-navy` | `#1b3f78` | Its dark parts, stands, slots |
| `--art-sky` | `#c3dafb` | Its light parts, screens |
| `--art-paper` | `#fff` | Paper, labels |
| `--art-gold`, `--art-gold-deep`, `--art-gold-soft` | `#f2b51c`, `#c98a10`, `#ffe3a3` | The one accent; cardboard |
| `--art-green`, `--art-mint` | `#2f9e62`, `#a9e2c2` | Money, a tick |

- **It shows a thing from a bookshop or its computer** that the words beside it name: a till, a label, a shelf, a drawer, a notebook. No rockets, light bulbs, handshakes, globes or abstract shapes.
- Neighbours must be told apart by their outline, not only by colour. Look at all of them together, on white and on navy, before showing them.

## Where

- Beside a title, a list row or an empty place, one for each idea. **Not where a picture or another drawing already does the work**, not on download buttons, and never a large scene beside a heading: the owner removed those.
- Decorative: `aria-hidden="true"`, and the words say it all without them.
- On navy, the navy parts disappear: use them on white, on paper or on a light tint.

## How it moves

- Pointing at the drawing, or at the row, card or button around it, moves the one part that moves in life: the light sweeps, the book leans, the lock lifts, the bars grow. Half a second to a second and a half, once. Keyboard focus does the same.
- When it is first seen it may come in piece by piece, once. Nothing loops.
- Everything stands still under `prefers-reduced-motion`.

## In this repository

- The drawings are `src/art.ts`, the only place, for the pages and for the guide. `StationeryArt.tsx` shows them (`<Art name>`); `src/styles/art.css` moves them: a part gets a `go-…` class.
- The values are in `src/styles/tokens.css`. After a change to a drawing, its colours or its motion, run `pnpm brand-guide`: the guide has copies.
- The sentence about where they are not used covers the download section, and the headings of the day and of "works offline".
