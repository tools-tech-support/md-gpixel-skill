# MD-GPixel

**One design skill for coding agents: build real Material 3 Expressive interfaces and production dashboards, and make product shots of them that look like the real thing.**

MD-GPixel (v1.1.0) is an [Agent Skill](https://agentskills.io/) with two core modes—plus a dedicated Dashboard category—that share one standard: an interface that works like a real product, and a picture of it that reads like a real product shot.

| Mode | What it does | Guide |
| --- | --- | --- |
| **Material** | Design, implement, modernize and review production UI with Material 3 and Material 3 Expressive: tokens, theming, expressive components, motion, adaptive layouts, Compose / Flutter / Web / Wear OS mapping, accessibility reviews | [`MATERIAL.md`](MATERIAL.md) |
| **Material → Dashboard** | Build or redesign admin, operations, telemetry, and finance dashboards: study references with Craft Anything, apply measured dashboard patterns in the project's Material theme, run the built-in finish pass, and verify with the token audit | [`DASHBOARD.md`](DASHBOARD.md) |
| **Stage** | Faux product UI for landing pages and docs: stills, feature cards, bento grids, hero shots and animated cursor walkthroughs in React and plain CSS, filmed and checked frame by frame | [`STAGE.md`](STAGE.md) |
| **Deck** | PowerPoint decks that move with Morph: a ripple opener, pictures that glide in, zooms, hopping markers and a carousel, written and checked by script | [`DECK.md`](DECK.md) |
| **Both** | A polished marketing still or demo *of* a Material app: Material decides the look, Stage decides the framing and motion | [`SKILL.md`](SKILL.md) |

## Samples made with MD-GPixel

Every sample below is rendered directly from React and plain CSS source in Chromium at 2× DPI and verified against the repository's quality gates: the three dashboards pass the computed-style token audit (zero off-grid spacing, zero weights ≥ 700, zero gradients or coloured shadows), the filmed scenes pass `scripts/film.mjs` (`--strict` / `--gate`) with zero issues, and every stylesheet passes `npm run check:css`.

| # | Sample | Mode | Design focus | Source |
| --- | --- | --- | --- | --- |
| 1 | [Operations & Release Readiness Dashboard](#1-operations--release-readiness-dashboard-light) | Material → Dashboard | Light cool-neutral + indigo seed, single emphasized KPI card, UAT burn-up | [`examples/gpixel-dashboard-ops`](examples/gpixel-dashboard-ops) |
| 2 | [Cloud Telemetry Dashboard](#2-cloud-telemetry-dashboard-dark) | Material → Dashboard | Flat dark surface ladder (`#0f1215` → `#20262e`), 1px hairlines, teal SLO chart | [`examples/gpixel-dashboard-dark`](examples/gpixel-dashboard-dark) |
| 3 | [Finance & Treasury Dashboard](#3-finance--treasury-dashboard-editorial) | Material → Dashboard | Warm stone/paper neutral, forest emerald seed, serif headings, paired cashflow bars | [`examples/gpixel-dashboard-finance`](examples/gpixel-dashboard-finance) |
| 4 | [Animated Material 3 Expressive Task App](#4-animated-material-3-expressive-task-app-on-a-pixel) | Both (Material + Stage) | Pixel green tonal scheme, shape-morphing checkbox, Undo loop + reduced-motion poster | [`examples/gpixel-m3-demo`](examples/gpixel-m3-demo) |
| 5 | [Dark Media Player Feature Card](#5-dark-material-3-expressive-media-player-card) | Both (Material + Stage) | Warm terracotta dark theme, cookie artwork, wavy progress track, satellite card | [`examples/gpixel-m3-dark-card`](examples/gpixel-m3-dark-card) |
| 6 | [Adaptive Two-Pane Workspace](#6-adaptive-two-pane-workspace-expanded-1120--720) | Material 3 Expressive | Plum tonal palette, 88dp rail + FAB, 320dp list, 28px detail sheet, floating toolbar | [`examples/gpixel-m3-adaptive`](examples/gpixel-m3-adaptive) |
| 7 | [Light Feature Bento Grid](#7-light-feature-bento-grid) | Stage | Five distinct tile kinds on light, one dark contrast stat tile, per-tile Stages | [`examples/bento`](examples/bento) |
| 8 | [Dark Ruled Developer Bento](#8-dark-ruled-developer-bento) | Stage | 1px hairlines without gaps, mixed spans (`2+1`, `1+2`, `3`), CLI hero + scrubbers | [`examples/ruled-bento`](examples/ruled-bento) |
| 9 | [Multi-Tone Hero Feature Grid](#9-multi-tone-hero-feature-grid) | Stage | Interactive drafting tile paired with violet glass, orange keycaps, and dark media | [`examples/hero-grid`](examples/hero-grid) |
| 10 | [Product Design Styles & Looks Specimen](#10-product-design-styles--looks-specimen-9-identities) | Stage | Nine distinct visual identities side by side—from quiet workspace to dimensional paper | [`examples/looks`](examples/looks) |

---

### Dashboards

#### 1. Operations & Release Readiness Dashboard (Light)

<img src="docs/samples/dashboard-ops-light.png" width="820" alt="Light Material Operations and Release Readiness Dashboard with a 240px sidebar, four KPI cards where only the leading card uses primary-container, a 2fr/1fr UAT burn-up chart and squad breakdown, and a service readiness table paired with a release timeline">

> *"Design a light Material release readiness dashboard that answers whether v4.8 is on track for sign-off—4 KPIs, a burn-up chart with squad pass rates, a service readiness table, and a release timeline."*

- **Disciplined emphasis:** Cool-neutral Material surface ladder with an indigo seed; only the leading KPI card (`Passed checks`) uses `primary-container`, while the other three stay neutral with tabular figures and zero decorative icon tiles.
- **Measured dashboard rhythm:** 240px left rail, `2fr / 1fr` main chart + squad completion breakdown, and `2fr / 1fr` service readiness table + milestone timeline—every gap and padding sits strictly on the 4px grid.
- **Audit-clean tokens:** 5 distinct text sizes (`12`–`24px`), weights capped at `600`, zero gradients, zero coloured shadows, and semantic status pills restricted to real readiness states (`Ready`, `Pending`, `Blocked`).

Source: [`examples/gpixel-dashboard-ops`](examples/gpixel-dashboard-ops)

#### 2. Cloud Telemetry Dashboard (Dark)

<img src="docs/samples/dashboard-telemetry-dark.png" width="820" alt="Dark Cloud Telemetry Dashboard built on a flat dark surface ladder from #0f1215 to #20262e with 1px hairlines and zero shadows, featuring four telemetry KPIs, a teal edge latency percentile chart against a 60 ms SLO line, five POP region latencies, an active incidents table, and recent deployments">

> *"Build a dark edge-telemetry dashboard with zero glow or blur: track global p95 latency against a 60 ms SLO, regional POP latency, active incidents, and recent edge deployments."*

- **Flat dark hierarchy:** Four deliberate surface steps (`#0f1215` → `#20262e`) separated by crisp 1px hairlines—no box-shadows, no backdrop blur, and no neon glow.
- **One accent, clear SLO threshold:** A single teal accent traces p95 latency and active controls against a dashed `60 ms SLO` reference line, while warning amber flags only the out-of-budget `gru1` POP and active Sev-2/Sev-3 incidents.
- **Built for long sessions:** Dense, even 4px-grid spacing, `tabular-nums` on every latency and traffic figure, and restrained contrast across all five POP regions, incidents, and deployments.

Source: [`examples/gpixel-dashboard-dark`](examples/gpixel-dashboard-dark)

#### 3. Finance & Treasury Dashboard (Editorial)

<img src="docs/samples/dashboard-finance-editorial.png" width="820" alt="Warm Editorial Finance and Treasury Dashboard on warm stone and paper neutrals with a forest emerald accent and serif display headlines, showing four treasury KPIs, a paired inflow versus operating burn bar chart, treasury allocation breakdown, department budget variance table, and upcoming vendor renewals">

> *"Create a warm editorial finance and treasury dashboard with serif headlines, forest emerald accents, monthly inflow vs. burn bars, treasury allocation, department budget variance, and upcoming renewals."*

- **Editorial tone without losing precision:** Warm stone and paper neutral surfaces paired with a forest emerald seed and serif display typography for headings, while every currency figure stays crisp in tabular sans-serif.
- **Clean comparison visuals:** Paired monthly inflow vs. operating burn bars sit beside a four-segment treasury allocation bar (`US T-Bills`, `Money market`, `Operating checking`, `Payroll reserve`) with yield-bearing vs. liquid summary.
- **Actionable controls below the fold:** Department budget variance table highlights the single over-budget line (`Cloud & Infra +6.8%`) alongside upcoming annual vendor renewals (`Review`, `Approved`, `Auto-renew`).

Source: [`examples/gpixel-dashboard-finance`](examples/gpixel-dashboard-finance)

---

### Material 3 Expressive

#### 4. Animated Material 3 Expressive Task App on a Pixel

<img src="docs/samples/gpixel-m3-demo.gif" width="360" alt="A Pixel phone running a green Material 3 Expressive task app: a task is tapped done, the count rolls from 3 to 4 of 5, a snackbar rises and lifts the New task button, then Undo walks it back">

> *"Make a landing-page demo of a Material 3 Expressive to-do app on a Pixel: tapping a task completes it, the progress updates, and Undo resets the loop."*

- **Material mode:** Tonal scheme seeded from a Pixel green mapped to Material roles ([`m3-look.css`](examples/gpixel-m3-demo/m3-look.css)), pairing a display headline, segmented list with large outer corners, extended FAB, and an inverse-surface snackbar.
- **One expressive lever:** The circular checkbox squashes into a rounded squircle as it fills—the shape morph itself communicates "done".
- **Stage choreography & reduced-motion poster:** Three rehearsed beats (tap, rolling count, snackbar lifting the FAB) reset cleanly via Undo, paired with a static reduced-motion payoff frame in [`docs/samples/gpixel-m3-demo-poster.png`](docs/samples/gpixel-m3-demo-poster.png).

Source: [`examples/gpixel-m3-demo`](examples/gpixel-m3-demo)

#### 5. Dark Material 3 Expressive Media Player Card

<img src="docs/samples/m3-expressive-dark-mobile.png" width="480" alt="Dark Material 3 Expressive media player feature card on an Android Pixel with a warm terracotta tonal theme, 12-lobed scalloped cookie album badge for Amber Drift, wavy SVG playback progress track, terracotta squircle Pause button, and a Spatial Audio satellite card straddling the phone's left edge">

> *"Make a dark 460 × 320 feature card of a Material 3 Expressive media player on a Pixel in warm terracotta—scalloped artwork badge, wavy progress bar, squircle Pause button, and a Spatial Audio satellite pill."*

- **Expressive shape language:** Combines a 12-lobed scalloped "cookie" artwork badge, a Material 3 Expressive wavy SVG progress track with vertical playhead, and an active squircle Pause control in warm terracotta.
- **Stage framing & satellite discipline:** The Android Pixel runs off the right and bottom edges at readable UI scale while the `Spatial Audio` satellite card overlaps the phone's left bezel (`left: 28px`) without obscuring copy or controls.
- **Responsive & strict-film verified:** Adapts cleanly to compact width (`< 440px`) and passes `scripts/film.mjs --still --strict` with zero overlap, clipping, or squeeze findings.

Source: [`examples/gpixel-m3-dark-card`](examples/gpixel-m3-dark-card)

#### 6. Adaptive Two-Pane Workspace (Expanded 1120 × 720)

<img src="docs/samples/m3-adaptive-workspace.png" width="820" alt="Material 3 Expressive expanded two-pane workspace in a plum tonal palette with an 88dp navigation rail and compose FAB, a 320dp list pane with pill search and filter chips, a 28px-radius detail sheet containing a squircle checklist and inline voice summary waveform card, and a floating docked toolbar at the bottom">

> *"Design an expanded Material 3 Expressive two-pane workspace in a plum tonal palette: 88dp navigation rail with compose FAB, 320dp list pane with pill search and filter chips, 28px-radius detail sheet with checklist and voice summary, and a floating docked toolbar."*

- **Canonical expanded adaptive layout:** An 88dp Material 3 navigation rail (with primary-container compose FAB and pill indicators) anchors a 320dp master list pane and a generous `28px`-radius elevated detail sheet.
- **Expressive workspace details:** Pill search field, filter chips, squircle-checked sign-off checklist, and an inline voice summary card with a full-width SVG audio waveform.
- **Floating docked toolbar:** Contextual document actions sit in a pill-shaped floating toolbar anchored cleanly above the bottom edge of the detail sheet, verified with zero layout issues under `--strict`.

Source: [`examples/gpixel-m3-adaptive`](examples/gpixel-m3-adaptive)

---

### Stage Illustrations & Design Styles

#### 7. Light Feature Bento Grid

<img src="docs/samples/stage-bento-light.png" width="780" alt="Light five-tile feature bento grid for a spend management app: a 2x1 receipts ledger window hero, a contrasting dark 2-days close stat tile, a cropped corporate card object tile, an inline approval request component, and a three-merchants-to-one-account connector diagram">

> *"Build a light five-tile feature bento grid for a team spend app—mix a hero ledger window, one dark stat tile, a physical card object, an inline approval button, and a merchant-coding connector diagram."*

- **No two adjacent tiles repeat the same kind:** Pairs a single hero UI window (`Receipts`) with a contrasting dark stat tile (`2 days`), a cropped physical object (`Cards`), a micro-component (`Approvals`), and a line diagram (`Coding`).
- **True 1:1 Stage tiles:** Every tile mounts its own `<Stage>` pinned to the tile's bottom crop edge with page-level copy beside it—never scaling one giant picture down.
- **Staggered single-beat choreography:** Each tile plays one quiet, purposeful beat on entry (receipt drop-in, countdown, card rise, button press, connector draw) and settles cleanly in reduced motion.

Source: [`examples/bento`](examples/bento)

#### 8. Dark Ruled Developer Bento

<img src="docs/samples/stage-ruled-bento-dark.png" width="780" alt="Dark ruled developer feature bento inside one rounded container with 1px hairline dividers and no gaps: a 2x1 CLI terminal window running halite create, a 4ms median read stat, a primary-to-six-replicas region topology diagram, a 2x1 point-in-time restore scrubber, and a full-width bleeding driver strip">

> *"Make a dark ruled bento grid for an edge database product: 1px hairlines with no gaps, mixed spans, a single CLI hero window, a 4ms stat, replica topology, restore scrubber, and a full-width ORM driver strip."*

- **Ruled container architecture:** One outer dark frame subdivided by 1px hairlines across mixed spans (`2 + 1`, `1 + 2`, and a `3`-wide band)—no card gaps or heavy drop shadows.
- **Developer-native artifacts:** One grey-light terminal window (`halite create shop` with migration progress), a `4ms` latency stat, a multi-region replica graph, an interactive point-in-time restore scrubber, and a bleeding ORM driver strip.
- **Discipline across density:** Only two of five cells depict UI chrome, keeping high visual variety and crisp legibility on dark surfaces.

Source: [`examples/ruled-bento`](examples/ruled-bento)

#### 9. Multi-Tone Hero Feature Grid

<img src="docs/samples/stage-hero-grid.png" width="640" alt="Image-led multi-tone hero feature grid combining a light interactive UI drafting board, a violet glass revenue trend window, tactile orange bilingual keycaps, a dark audio playback card, and a quiet tonal detail tile">

> *"Create an image-led multi-tone hero grid pairing a neutral UI drafting canvas with a violet glass revenue chart, tactile orange keycaps, and a dark player tile."*

- **Balanced tonal contrast:** Anchors the grid with a crisp neutral drafting board (segmented control, stepper, publish state button, selection frame) balanced by violet glass (`$12,480 +18%`), warm orange keycaps, and a dark media surface.
- **One moving focal point:** Only the drafting tile animates through a scripted cursor sequence, while the four surrounding stills hold quiet visual weight.
- **Clean crop geometry:** Keycaps, sliders, and windows are sized mathematically so cropped edges cut cleanly through generous surfaces rather than thin slivers.

Source: [`examples/hero-grid`](examples/hero-grid)

#### 10. Product Design Styles & Looks Specimen (9 Identities)

<img src="docs/samples/stage-looks-and-styles.png" width="820" alt="Nine-panel design style specimen grid showing three invitation dialog variants (Quiet workspace, Technical product, Consumer app) alongside six domain product studies (Developer console, Financial overview, Creative workspace, Team conversation, Research notebook, Dimensional surfaces)">

> *"Show a specimen grid of nine distinct product design identities—from quiet workspace, technical Radix-style indigo, and roomy consumer app to dark console, financial overview, open canvas, chat, research notebook, and dimensional paper."*

- **Same structure, different DNA:** The top row renders the exact same invitation dialog across three distinct token sets (`Quiet workspace`, `Technical product`, `Consumer app`) to show how typography, corner radius, and control density define brand feel.
- **Six domain product studies:** The remaining six panels demonstrate how MD-GPixel adapts to developer consoles, financial overviews, creative canvases, team messaging, research notebooks, and tactile dimensional surfaces.
- **Reusable token recipes:** Each look lives in isolated scoped CSS so agents can inspect and adopt token patterns without cross-contamination.

Source: [`examples/looks`](examples/looks)

### Decks that move with Morph (three styles, PowerPoint)

<img src="deck/examples/ripple-showcase/contact-sheet.png" width="720" alt="Contact sheet of the example deck: a ripple opener, a dark statement card, before/after screens, a zoom with numbered markers, a carousel of screens, a section ripple with KPI tiles and a closing drop">

> *"Copy the transition concept of this Morph template into an update deck about our latest UI work."*

- **Motion:** every slide enters with PowerPoint Morph; objects pair by `!!name`, the next slide's pictures wait just off the edge, a screenshot zooms past the edge, numbered markers hop across four slides, a carousel turns.
- **Look:** the same Pixel-green Material roles, with the cookie as the ripple's drop and the section badge.
- Source and the `.pptx`: [`deck/examples/ripple-showcase`](deck/examples/ripple-showcase); guide: [`DECK.md`](DECK.md).
- Two more styles on the same app: **Dial** ([`deck/examples/dial-showcase`](deck/examples/dial-showcase): a four-part dial turns one notch per section, a banner slides away, cards stack upward, labels fade up one by one) and **Ripple + Dial** ([`deck/examples/ripple-dial`](deck/examples/ripple-dial): the ripple condenses into the dial and opens again at the end). `deck/scripts/morph_video.py` renders any of them as a preview MP4.

<img src="deck/examples/dial-showcase/contact-sheet.png" width="720" alt="Contact sheet of the Dial example: a banner over a half-visible blue dial, the dial with four agenda labels, four section slides with the active part under a pointer, and the closing banner">

## Install

```sh
npx skills add tools-tech-support/md-gpixel-skill
```

Or copy this folder into your agent's skills directory, for example `~/.claude/skills/md-gpixel`.

## Try it

Ask your agent for the outcome, not just a look:

- "Build a light Material operations & release readiness dashboard with a 240px sidebar, 4 KPI cards, a burn-up chart, and a service table—then run the finish pass and token audit."
- "Redesign our dark cloud telemetry dashboard on a flat surface ladder with 1px hairlines, a single accent color, and a 60 ms SLO latency chart."
- "Design a warm editorial finance & treasury dashboard with serif headings, monthly inflow vs. burn comparison, and department budget variance."
- "Redesign our Compose settings screen in Material 3 Expressive and keep the existing architecture."
- "Review this Flutter screen against Material 3 and fix the accessibility issues."
- "Make a hero demo of our app: a cursor creates an invoice and the total rolls up."
- "A bento grid of four feature tiles for our launch page, in our brand colors."
- "A marketing still of our Material app's onboarding on a Pixel."

## Stage preview and tools

Stage mode includes a React kit, more than 60 example scenes, and a playground. You need Node 20.19 or later:

```sh
npm install
npm run dev            # playground; open the URL Vite prints
npm run typecheck
npm run check:css
node scripts/film.mjs "http://127.0.0.1:5173/?capture=gpixel-m3-demo" --select '#example' --gate
node scripts/film.mjs "http://127.0.0.1:5173/?capture=gpixel-dashboard-ops" --select '#example' --still --strict
node dashboard/scripts/token-audit.mjs design/research/<build>/dashboard-capture
```

Filming uses `playwright-core` with a locally installed Chrome (or set `CHROME_PATH`). To use the kit in your own project, copy `kit/` into it and `import { Stage, Window, Phone, type Act } from './kit'`.

The Python helpers for Material mode use only the Python 3 standard library:

```sh
python material/scripts/analyze_project.py /path/to/project
python material/scripts/score_design.py material/templates/design-review-evidence.json
```

## Layout

```
SKILL.md            entry point: picks the mode
MATERIAL.md         Material mode guide
material/           references, templates, examples, Python helpers
DASHBOARD.md        Dashboard category guide (study with Craft Anything, build, finish, check)
dashboard/          dashboard pattern study, finish pass, study and token-audit scripts
STAGE.md            Stage mode guide
kit/                React kit (stage, frames, motion, parts)
examples/           gold scenes, product studies, specimens, MD-GPixel samples
references/         framing, craft, motion, verification rules
teaching/           bad/good pairs
playground/         preview app
scripts/            film, layout and verification tools
docs/samples/       the README samples
```

## License

MIT. See [`LICENSE`](LICENSE) and [`NOTICE.md`](NOTICE.md) for third-party artwork and brand marks, which keep their own terms.
