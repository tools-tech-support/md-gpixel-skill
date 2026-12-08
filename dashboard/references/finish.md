# Finish pass for dashboards

The last pass on every dashboard before it is shown. It removes the tells of a generated UI and keeps
the product. This file is adapted from **unslop** by Damir Sokolovsky
([@heydamir](https://x.com/heydamir), https://github.com/heydamir/unslop), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep
this credit in any copy. For a landing page, a deck or a full nine-pass run with image generation,
use the `unslop` skill itself; this file is the dashboard subset, so a dashboard needs only MD-GPixel.

Where this pass and Material clash, keep Material's semantics and accessibility and apply the
restraint to the decoration.

## 1. Audit

List every sign you find, one line each with where it lives.

| Area | Sign | Fix |
| --- | --- | --- |
| Colour | Gradient on a card, button, nav item or logo tile | One flat surface; the accent only where it means something |
| Colour | Coloured glow or coloured shadow | Remove; depth from surface steps and a hairline |
| Colour | Radial wash, blob or ring behind content | Remove |
| Colour | Several shades of the accent in one chart | Neutral steps; accent on the one series that matters |
| Colour | Status colours used as decoration | Status colours carry status only |
| Type | Headings at 700–900 | 400–500, hierarchy from size and colour; 600 for rare emphasis |
| Type | Uppercase labels with wide tracking | Sentence case, tracking 0 |
| Type | Negative tracking under 16px | 0 |
| Type | More than about six text sizes on a screen | A scale: 12, 13, 14, 16, 20, 24, 32 |
| Type | Figures in mixed formats | One format, `tabular-nums` |
| Icons | Emoji as icon, status or decoration | One line-icon set, 16–18px, stroke 1.5, text-role colour, or nothing |
| Icons | An icon tile on every stat card | Label, figure, change. An icon only when it tells cards apart |
| Spacing | Values off the 4px grid (5, 9, 13, 18…) | Steps of 4; 2px only inside small controls |
| Spacing | Sibling cards with different padding | One padding per card size |
| Copy | Greeting headline, exclamation marks, hype words | The page or period as the title, plain statements |
| Copy | A change with no reference (`+12%`) | `+12% vs last week` |
| Layout | A row of equal cards, each with the same mini chart | Compact stats, one main chart, varied widths |
| Layout | Every element a full pill | Controls 8–10px, cards 12–16px, panels 14–20px, inner = outer − padding |
| Motion | `transition: all`, hover scale or lift on cards | Colour or surface step on hover; a small scale-down on press |
| Motion | Pulsing or looping things that are not live | Static |
| Motion | Animating width, height, top or left | Transform and opacity; 120–180ms, `cubic-bezier(0.22, 1, 0.36, 1)` |

## 2. Direction

Write five lines from the product itself, never from a reference or a trend:

- **Product:** what it does and for whom.
- **Character:** two or three concrete words. Not clean, modern, sleek, minimal or premium.
- **World:** the place or material it belongs to. It tints the neutrals and gives the accent.
- **Moments:** the one or two places that get rich colour and detail, usually the main chart.
- **Signature:** one small detail only this product would have, used consistently.

On a screen that is already approved, use polish mode: fix only what the audit found and keep the
palette, type and layout.

## 3. Fix, in this order

1. **Spacing:** 4px grid; one row height and one gap per list; smaller gaps inside a group than
   between groups; nav rows 32–36px tall.
2. **Colour:** one neutral ramp; surfaces, borders and text stay neutral; one accent in the chrome;
   hairline borders at 6–10% of the text colour; contrast 4.5:1 for text.
3. **Icons:** one set, one size, one stroke.
4. **Copy:** short labels, no trailing periods on labels, every change says what it compares to.
5. **Type:** two weights, a short scale, sentence case, tabular figures.
6. **Layout:** the shell fills the viewport; sidebar 240–280px; content capped near 1440–1600px.
7. **Details:** one main chart that is clearly the largest thing; anything else that shows data is
   smaller and different in kind (a ranked list, a short table). Muted grid, quiet axis labels.
8. **Visuals:** no decorative filler. A dashboard almost never needs an illustration.
9. **Motion:** one short fade and rise on first load; nothing replays on a data refresh; a
   `prefers-reduced-motion` version.

## 4. Check

Render at 1440 and 390 (and both themes if there are two), compare with the audit list, and fix
anything still on it. Then run the token audit in [`../../DASHBOARD.md`](../../DASHBOARD.md).
