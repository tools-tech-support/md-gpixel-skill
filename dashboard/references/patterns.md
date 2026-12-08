# Dashboard patterns

What five well-known admin dashboards do, measured with Craft Anything on 2026-12-08, and what
MD-GPixel keeps from them. These are patterns: structure, proportion, behaviour. None of their
colours, fonts, images, logos, copy or code belong in a project.

## What was studied, and how

| Reference | How it was studied | Look |
| --- | --- | --- |
| Soft UI Dashboard 3 (Creative Tim) | Craft Anything capture + states on a local copy of the MIT repo: dashboard, tables, billing, profile | Light, zinc greys, one orange accent, Inter |
| Paper Dashboard 2 (Creative Tim) | Craft Anything capture + states on a local copy of the MIT repo: dashboard, tables, notifications | Light, warm paper grey, thin type, Montserrat |
| Angular Material Dashboard (Flatlogic) | Craft Anything capture + states on the live site: dashboard, table | Material 1, teal and red, Roboto |
| Vision UI Dashboard Chakra (Creative Tim) | Source read only (theme, layouts, views); not rendered | Dark glass, violet accent, gradients and blur |
| Impact Design System (Creative Tim) | Source read only (SCSS, partials, pages); not rendered | Light, blue header band, gradient icon circles |

The Creative Tim demo host answers automated browsers with a bot check. A bot check is never worked
around: study a local copy of the open-source repo, or read the source, and say which one was done.

## Measured values

| | Soft UI 3 | Paper 2 | Material (Flatlogic) | Vision UI | Impact |
| --- | --- | --- | --- | --- | --- |
| Sidebar | 250px, floating, 16px from the edge | 260px, attached | 110px icon rail | 260px, floating, 16px margin | 62px rail → 250px |
| Content cap | 1320px | none | none | none | none |
| Page / card | `#f4f4f5` / `#fff` | `#f4f3ef` / `#fff` | `#ececec` / `#fff` | dark image / glass | `#f8f9fe` / `#fff` |
| Card radius | 12px (controls 8, 6) | 12px (controls 3–4) | 2–3px | 20px (buttons 12, badges 8) | 6px (buttons 4) |
| Card shadow | `0 4px 6px -1px rgba(0,0,0,.1)` | `0 6px 10px -4px rgba(0,0,0,.15)` | Material elevation 1 | blur 120px, no shadow | `0 0 2rem rgba(136,152,170,.15)` |
| Body / secondary text | 14 / 12px | 14 / 12px | 16 / 14px | 14 / 12px | 16 / 13px |
| KPI figure | 20px, 700 | 28px, 400 | 36px | 18px, bold | 20px, 600 |
| Weights in use | 600 most, then 400, 700 | 400 only | 400, 500 | bold, medium, normal | 300–700 |
| Gutter | 24px | 30px | 16px | 18–24px | 30px |
| Breakpoints | 576, 768, 992, 1200 | 576, 768, 992 | Material | 768, 1024, 1440 | 576, 768, 992, 1200 |
| Transitions | 150–200ms | 150–300ms | Material standard | 200–350ms linear | 150ms ease, 400ms sidenav |

## What all five agree on

1. **Shell.** A sidebar of 250–260px (or an icon rail) plus one top row: page title or breadcrumb on
   the left; search, notifications and account on the right. Below about 1000–1200px the sidebar
   becomes a drawer.
2. **Row 1 is a KPI strip.** Four compact cards, 1 → 2 → 4 columns. Each has a muted label, one
   figure, and one supporting line: a change (`+55%`), or how fresh the number is (`In the last hour`).
3. **Row 2 has one main chart.** A wide time series beside a narrower companion, split about 2:1
   (8/4 columns, or 1.7fr/1.3fr). Paper gives the main chart the full row.
4. **Row 3 is a wide table beside a narrow list.** The table holds two-line cells (name over detail),
   a status, a figure, and a percentage with a 3px progress bar. The companion is a timeline or a
   ranked list, never a second table.
5. **Cards carry everything.** White cards on an off-white page, one radius for all cards, smaller
   radii for the controls inside them.
6. **One accent.** Each has a single brand hue for the active nav item and the primary action. Status
   colours (green, red, amber) appear only on status.
7. **Card header.** Title, then one muted line that says what the card shows or the period
   (`24 Hours Performance`, `30 done this month`).
8. **Menus.** Row actions and notifications open as small dropdowns anchored to their trigger. None
   uses a full-screen dialog for a simple choice.
9. **No self-running motion.** Craft Anything's noise pass found nothing that moves by itself on any
   rendered reference. Motion is hover, focus and menu feedback only.

## Where they differ, and what MD-GPixel does

| Topic | The references | MD-GPixel |
| --- | --- | --- |
| KPI icon | An icon tile or circle on every card | No tile by default. The figure is the content. Add an icon only when it tells cards apart |
| KPI emphasis | Soft UI fills one card with the accent, Impact uses gradient circles | All four cards share one surface. The primary one may use `primary-container` |
| Surfaces | Vision: glass, blur and gradients. Impact: gradient icon circles and progress bars | Flat Material surface roles. No gradient, glass or blur |
| Depth | Shadows from 6px to 32px blur | `surface-container` steps plus a hairline `outline-variant`. A small neutral shadow in light theme only |
| Table header | Uppercase 10–12px with tracking (four of five) | Sentence case, 12px, `on-surface-variant`, tracking 0 |
| Weights | 600–700 on most text (Soft UI, Vision) | 400 and 500. 600 for the KPI figure only |
| Hover | Lift of 1–20px with a deeper shadow (Impact) | A state layer: 8% `on-surface`. No movement |
| Easing | Linear, or an overshoot curve on search (Impact) | `cubic-bezier(0.22, 1, 0.36, 1)`, 120–180ms |
| Charts | Paper: three stacked hues and a four-hue pie. Vision: gradient area fill | One accent series over neutral steps. Several hues only when each one is a named series or status |
| Sidebar extras | "Upgrade to pro" and help cards with images | Only content the product needs there |
| Radius | 2px to 20px | Cards 12–16px, controls 8–10px, inner = outer − padding |

## Layout recipe

```
┌──────────┬───────────────────────────────────────────────┐
│ Sidebar  │ Title · context line            actions       │
│ 240–280  ├───────────┬───────────┬───────────┬───────────┤
│          │ KPI       │ KPI       │ KPI       │ KPI       │  compact, equal
│ nav rows ├───────────┴───────────┴─────┬─────┴───────────┤
│ 32–36px  │ Main chart (2fr)            │ Companion (1fr) │  the largest thing
│          ├─────────────────────────────┼─────────────────┤
│          │ Table (2fr)                 │ List (1fr)      │
└──────────┴─────────────────────────────┴─────────────────┘
```

- Shell fills the viewport. Content is fluid and capped near 1440–1600px.
- Gutter 16px on phones, 24px from 1040px. Card padding 20–24px, compact tiles 16px.
- 1 → 2 → 4 KPI columns at 0, 640 and 1040px. Two-column rows stack below 1040px.
- A long report-style dashboard (many sections on one page) uses the sidebar as a section index with
  scroll-spy, and numbers its sections.

## Component recipes

**KPI card.** Label (12–13px, `on-surface-variant`) → figure (24–32px, 600, `tabular-nums`) → one
supporting line (12–13px) that says what the figure compares to or counts. An optional status badge
sits top right: a 6px dot plus text, or a tonal chip. A thin progress bar is allowed when the figure
is a rate against a target.

**Chart card.** Title (16px, 500) and one muted line. A chart/table toggle on the right when the
numbers matter as much as the shape. Grid lines in `outline-variant`, axis labels 12px
`on-surface-variant`, direct value labels on the points that matter, a legend under the chart. A
tooltip on hover and on keyboard focus.

**Table.** Header 12px sentence case. Rows 44–52px with a hairline between them and no zebra. First
column carries the identity, numbers align right with `tabular-nums`, status is a dot plus text.
A percentage gets a 4px progress bar. Filters sit in one row above the table: chips for categories,
one select for the long list, a count on the right. Row hover is an 8% state layer.

**Sidebar.** Brand at the top, nav rows 32–36px with a 16–18px line icon and an 8–10px gap. The
active row is a surface step (`secondary-container`), not a gradient. Section labels in sentence
case, closer to their own items than to the group above.

**States.** Every card has an empty state in words (`No failed cases yet`), a loading state that keeps
the layout (dim the content, do not replace it with spinners), and an error line that says what is
still shown (`Showing the previous refresh`).

**Motion.** One fade-and-rise on first load (≤ 400ms, 40ms stagger, 8px travel). Bars and lines may
draw once. Nothing replays when data refreshes. Hover is a colour change; press may add a small scale-down.
`prefers-reduced-motion` turns all of it off.
