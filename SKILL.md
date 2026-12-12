---
name: md-gpixel
description: MD-GPixel — one design skill for real interfaces, product illustrations and decks. Material mode designs, implements, modernizes and reviews production UI with Material 3 and Material 3 Expressive (theming, tokens, expressive components, motion, adaptive layouts, Compose/Flutter/Web mapping, accessibility). Stage mode builds faux product UI that looks real — stills, feature cards, bento grids, hero shots and animated cursor walkthroughs in React and CSS — and films it to check it. The Dashboard category builds admin, analytics and report dashboards, studied with the Craft Anything MCP tools and finished in the project's Material theme. The Deck category builds PowerPoint decks whose Morph transitions are Material transforms (container transform, fade through, shape morph) and checks them by script. Use for any UI design, Material Design, dashboard, mockup, product demo, hero or feature card, slide deck with Morph, or interface review; use both modes together for a polished demo of a Material app.
license: MIT
compatibility: Agent Skills-compatible clients. Material mode has no runtime dependencies (optional Python helpers). Stage mode needs Node 20.19+ and `npm install` in this folder for its preview and filming tools. The Dashboard category uses the Craft Anything MCP tools; its helper scripts need Node and the Craft Anything CLI.
metadata:
  author: MD-GPixel
  version: "1.1.0"
---

# MD-GPixel

Two disciplines, one standard: **an interface that works like a real product, and a picture of it that reads like a real product shot.** Pick the mode from the outcome the person wants, read that mode's guide in full, then follow it.

## Pick the mode

| The person wants | Mode | Read |
| --- | --- | --- |
| A real screen, component, theme or app built, modernized or reviewed (Android/Compose, Flutter, Web, Wear OS) | **Material** | [`MATERIAL.md`](MATERIAL.md) |
| A Material question answered with platform, version and source | **Material** (Explain) | [`MATERIAL.md`](MATERIAL.md) |
| A dashboard built, redesigned or reviewed: admin panel, analytics, monitoring, status or KPI report | **Material → Dashboard** | [`DASHBOARD.md`](DASHBOARD.md), then [`MATERIAL.md`](MATERIAL.md) |
| A slide deck that moves: PowerPoint Morph transitions, a showcase or update deck, studying another deck's motion | **Material → Deck** | [`DECK.md`](DECK.md), then [`MATERIAL.md`](MATERIAL.md) |
| A fake or mocked UI, a hero or feature-card illustration, a bento grid, a product demo, a cursor walkthrough | **Stage** | [`STAGE.md`](STAGE.md) |
| A marketing still or demo *of* a Material app | **Both** | Below, then both guides |

When unsure, ask what will ship: code in a product (Material) or an image/animation on a page (Stage).

## Dashboard category

A dashboard is Material mode with a fixed flow: **frame** the question it answers, **study** the current screen and the references with Craft Anything (clean room; a bot check or login is never worked around), **build** with the dashboard recipe in the project's own Material theme, **finish** with the built-in pass, then **check** with a render and a token audit. [`DASHBOARD.md`](DASHBOARD.md) has every step. The finish pass lives in this skill, so a dashboard is done with two tools: Craft Anything to look, MD-GPixel to build and finish.

## Deck category

A deck is Material mode on slides with Stage's motion rule (every movement has a cause): **story** as beats with the object that carries the eye, **look** from Material roles with one expressive shape, **names** that pair objects across slides (`!!name`), **transform** (surfaces transform at every slide change, content fades through, nothing travels or bounces), then **post-process** (`deck/scripts/harden.py`, `morph.py`) and **check** (`check_morph.py` with its transform audit, a contact sheet, a play in PowerPoint). Every object is a Material component or an M3 Expressive shape from the kit `deck/lib/m3deck.cjs`, and outside motion ideas are harmonised into Material transition patterns, never pasted beside them. [`DECK.md`](DECK.md) has the Material motion vocabulary (container transform, fade through, shape morph in place, press ripple, progress that grows from its start, colour per chapter), one showcase deck that tells a story and uses every transition on real slides (`deck/examples/showcase`: the ripple opening, the album carousel, every Material pattern and all 20 micro-transitions, a note under each slide naming them) and `deck/scripts/morph_video.py` for a preview video.

## Both modes together

A Stage scene of a Material 3 Expressive product. Material decides **what the product looks like**; Stage decides **how it is framed and how it moves**.

1. **Look first, from Material.** Build a small token set from `material/references/design-foundations.md` and `material/references/expressive-principles.md`: a tonal palette (primary, secondary, tertiary, surface containers), the type scale, a shape scale with one expressive shape used for emphasis, and the state-layer opacities. Map those tokens onto the kit's CSS tokens (`references/looks.md`) the way you would map any product's look.
2. **Pick one expressive lever per scene.** A shape morph on the pressed control, a container that grows into the next screen, a hero number in display type — one, with a reason. Everything else stays in quiet surface tones (Stage's restraint rules still apply).
3. **Frame with Stage.** Crop with `references/framing.md`. A still is filmed with `--still` until film reports no issues.
4. **Animated scenes only: choreograph and rehearse.** Script beats with the `Act` API and film with `--gate` until the rehearsal passes. Every transition follows Material's motion rules: a cause, a meaning, and a reduced-motion poster (`material/references/motion-and-feedback.md`, `references/motion.md`).
5. **Never claim the scene is the shipped app.** It is an illustration; real implementation goes through Material mode's workflow and verification.

The 20 micro-transitions in `motion/micro/` (a gallery with the Material pattern behind each) are the reference for small motion in this combined mode.

## Shared rules

- **Task before treatment.** Know the user, the primary task and what the eye should land on before styling anything.
- **Restraint is a feature.** One focal object and one expressive lever. In Stage scenes, real words go only where the story is; in Material mode, production UI always carries real, complete copy.
- **Evidence over confidence.** Don't claim a build, test, API check, accessibility pass or a clean rehearsal you didn't run.
- **Preserve the codebase.** In someone's project, inspect architecture and conventions first; never migrate frameworks or upgrade dependencies as incidental design work.

## Folder map

- `MATERIAL.md`, `material/` — Material mode guide, references, templates and Python helpers.
- `DASHBOARD.md`, `dashboard/` — Dashboard category guide, the five-dashboard pattern study, Craft Anything study instructions, the finish pass and Node scripts (study runner, static server, token audit).
- `DECK.md`, `deck/` — Deck category guide, Morph post-process, checks and preview video (`deck/scripts`), and the Material You deck kit (`deck/lib`), and the showcase deck (one story that uses every transition).
- `STAGE.md`, `kit/`, `references/`, `playground/`, `scripts/` — Stage mode guide, React kit, rules, preview app (your scenes go in `scenes/`) and filming tools.
- `motion/micro/` — 20 micro-transitions in Material motion: an HTML/CSS gallery, the pattern and tokens behind each, a preview video.
