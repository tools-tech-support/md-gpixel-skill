# MD-GPixel — Dashboard category

Use this guide when the surface is a dashboard: an admin panel, an analytics or monitoring screen, a
status or progress report, a KPI page. It is Material mode with three things added: a study step done
with **Craft Anything**, the dashboard patterns that study produced, and a built-in finish pass. A
dashboard therefore needs two tools and no others: **Craft Anything** to look, **MD-GPixel** to build
and finish.

Read [`MATERIAL.md`](MATERIAL.md) for the Material rules this guide relies on. Read
[`dashboard/references/patterns.md`](dashboard/references/patterns.md) before designing.

## The flow

| Step | Do | Output |
| --- | --- | --- |
| 1. Frame | Name the users, the one question the dashboard answers, and the 3–5 numbers that answer it | Five lines in the project's `DESIGN-FLOW.md` |
| 2. Study | Run Craft Anything on the current screen and on 1–3 references | `design/research/<site>/…` and `design/research/patterns.md` |
| 3. Build | Lay out with the dashboard recipe, theme with Material roles from the project's own brand | The screen, in the project's stack |
| 4. Finish | Run the finish pass | A changed screen and a short list of what changed |
| 5. Check | Render, run the token audit, compare with the baseline | Evidence, recorded in `DESIGN-FLOW.md` |

### 1. Frame

A dashboard answers a question. Write it down ("Are we on track to close UAT?") and rank the content
by how directly it answers. The top row holds the answer, the main chart shows the trend behind it,
and the tables below hold the detail for someone who needs to act.

### 2. Study — Craft Anything

Full instructions: [`dashboard/references/craft-study.md`](dashboard/references/craft-study.md).

- Capture **the project's own screen first**. It is the baseline for step 5.
- Capture each reference: tokens and layout at 1440 and 390, the noise pass (what moves by itself),
  and the states pass (menus, tabs, dialogs, collapsed sections).
- Stay in clean room. Never get past a bot check, a login or a paywall; study a local copy of an
  open-source repo instead, or ask the user.
- Write `design/research/patterns.md`: layout, type, interaction, motion, and keep/skip, in ten lines
  or fewer per reference.

When no reference is given, the patterns file in this skill is the reference. It already holds the
measured study of five dashboards.

**Borrow patterns, never products.** Structure, proportion and behaviour carry over. Colours, fonts,
images, logos, copy and code do not.

### 3. Build — Material roles, the project's own theme

- **Theme.** Seed the tonal palette from the project's brand colour. Map every colour to a role
  (`primary`, `on-primary`, `primary-container`, `surface`, `surface-container-low` … `-highest`,
  `on-surface`, `on-surface-variant`, `outline`, `outline-variant`, `error`). Status colours are a
  separate small set (good, warn, bad, neutral) with a container tone each, and they carry status
  only. Chart series colours are checked for contrast against the surface and against each other.
- **Layout.** Use the recipe in the patterns file: shell, KPI strip, one main chart with a companion,
  then tables. Keep the product's own sections and their order.
- **Components.** KPI card, chart card, table, filters, sidebar and states are specified in the
  patterns file. Use Material components for controls (buttons, chips, switches, menus).
- **Content.** Real labels and plausible data from the project. Every figure says what it counts and
  every change says what it compares to.
- **Accessibility.** Contrast 4.5:1 for text and 3:1 for chart marks, visible focus, tables with
  `scope` on headers, charts with a text alternative or a table view, touch targets of 40px or more (nav and table rows on a mouse-first desktop layout may be 32–36px).
- **Preserve behaviour.** In an existing project keep every id, data attribute, event and data call.
  Change the look, not the logic.

### 4. Finish

Run [`dashboard/references/finish.md`](dashboard/references/finish.md): audit, five-line direction,
nine passes, in that order. This pass is built in, so a dashboard does not need a separate finishing
skill. On a screen the user already approved, run it in polish mode.

### 5. Check

1. Render at 1440 and 390, in each theme. No sideways scroll, no console errors.
2. Capture the result with Craft Anything and run the token audit:

   ```sh
   node <skill>/dashboard/scripts/token-audit.mjs design/research/<build>/dashboard-capture
   ```

   It lists spacing off the 4px grid, text sizes off the scale, weights of 700 and up, radii off the
   scale, and coloured shadows. Fix what it lists, or say why a value stays.
3. Compare with the baseline capture: fewer text sizes, fewer off-grid values, the same content.
4. Never compare the build pixel-for-pixel against a reference. It shares patterns; it should not
   look the same.
5. Say what was not tested (live data, actions that write, sign-in).

## Rules that settle most decisions

- One question, one main chart, one accent.
- The figure is the content of a KPI card. Decoration around it is noise.
- Colour means something or it is neutral.
- Depth comes from surface steps and hairlines before shadows.
- Hover changes colour, never position.
- Nothing animates on a data refresh.
- A dashboard is used for hours: quiet chrome, dense but even spacing, tabular figures.

## Files

- [`dashboard/references/patterns.md`](dashboard/references/patterns.md) — the five-dashboard study,
  measured values, layout and component recipes.
- [`dashboard/references/craft-study.md`](dashboard/references/craft-study.md) — running Craft
  Anything: tools, order, limits, bot checks.
- [`dashboard/references/finish.md`](dashboard/references/finish.md) — the finish pass (adapted from
  unslop by Damir Sokolovsky, CC BY 4.0).
- `dashboard/scripts/craft-study.mjs`, `craft-rpc.mjs` — run the study when the MCP tools are not
  loaded. `static-serve.mjs` — serve a local copy of a static site. `token-audit.mjs` — the audit.
