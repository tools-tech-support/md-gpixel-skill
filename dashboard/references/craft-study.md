# Studying dashboards with Craft Anything

Craft Anything (https://github.com/storytold/craft-anything, MIT or Apache-2.0) inspects a running
site from the outside and writes down what it sees. MD-GPixel uses it for two jobs: learning patterns
from references, and auditing our own build.

## Tools, in order

All of these belong to the `browser` toolset. Call `enable_toolset { "toolset": "browser" }` first if
they are not listed. They must run in **one MCP session**: each CLI command starts and closes its own
browser, so `web_site_open` in one command is gone by the next.

| # | Tool | Arguments | What it records |
| --- | --- | --- | --- |
| 1 | `web_site_open` | `url`, `width: 1440`, `settle_ms: 3500` (6000 for single-page apps) | Title, size, counts. Read the title: it shows a bot check or a login wall |
| 2 | `web_site_capture` | `output_directory`, `widths: [1440, 390]`, `noise_pass: true` | Screenshots, `capture.json` (fonts, sizes, weights, colours, radii, shadows, spacing, layout per width), `README.md`, and `noise-<width>.png` where something moved by itself |
| 3 | `web_page_states_capture` | `output_directory`, `max_states: 4–8` | Opens menus, tabs, dialogs and collapsed sections one at a time; `state-<n>.png` and `states.json` say what changed |
| 4 | `web_site_close` | — | |

Capture each page that matters: the main dashboard, one table page, one form or detail page. A
single-page app with hash routes needs one `web_site_open` per route.

Output folders must not exist yet. Use `design/research/<site>/<page>-capture` and `<page>-states`.

Without the MCP tools in the session, run the bundled script. It does the same four calls:

```sh
node <skill>/dashboard/scripts/craft-study.mjs design/research sites.json
```

```json
[{ "id": "our-build", "pages": [{ "name": "dashboard", "url": "http://localhost:3000/", "states": 8 }] }]
```

## Limits

- **Clean room is the default and stays on.** Only what a visitor sees is kept. Do not switch to Deep
  mode unless the user asks and owns the target.
- **Bot checks, logins, paywalls: stop.** A title like "Just a moment…" means the host refused an
  automated browser. Do not retry with another browser, change headers or solve a challenge. Then:
  1. If the product is open source, clone the official repo, serve it with
     `dashboard/scripts/static-serve.mjs <folder> <port>` and capture `http://127.0.0.1:<port>/…`.
     Serve files only; do not run a third party's install or build scripts for a study.
  2. If it needs a build, read the source instead (theme files, SCSS variables, layout components)
     and mark it "source read, not rendered".
  3. Otherwise ask the user for another reference, or for screenshots.
- **A page behind the project's own sign-in** is studied locally with demo data. Never type a real
  passcode or password into a page.
- **States pass** clicks things, so it runs the site's code. It never touches form controls or submit
  buttons. An empty result ("no menus… to open") is an answer: the page has no hidden states.
- **Motion** is seen two ways: the noise pass (what moves unprompted) and the CSS or source
  (transitions on hover and focus). Hover motion needs the source or a manual look.

## Reading the result

- `README.md` — the summary: fonts, sizes, colours, radii, spacing, layout at each width, headings.
- `capture.json` → `design` — every value with a count. High counts are the system, single counts
  are one-offs. `layouts` gives each section's padding, gap and items per row at each width.
- `states.json` — per control: its kind, what changed (`expanded`, a dialog, a new address).

Turn these into `design/research/patterns.md`. For each reference, ten lines or fewer:

```md
## <reference> (rendered | local copy | source read)
- Layout: sidebar, content cap, rows and their splits, gutter
- Type: family, body and secondary size, figure size, weights
- Surfaces: page, card, radius, shadow
- Interaction: menus, tabs, filters, row actions
- Motion: what moves, when, how long
- Keep: …
- Skip: …
```
