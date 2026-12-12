# Material design reference

**One design reference for coding agents: real Material 3 Expressive interfaces and dashboards, product shots of them, PowerPoint decks that move with Material transforms, and a set of Material micro-transitions.**

This repository is an [Agent Skill](https://agentskills.io/) (installed as `md-gpixel`, v1.1.0) with these modes, all held to one standard: an interface that works like a real product, and motion that shows how things are related.

| Mode | What it does | Guide |
| --- | --- | --- |
| **Material** | Design, implement, modernize and review production UI with Material 3 and Material 3 Expressive: tokens, theming, expressive components, motion, adaptive layouts, Compose / Flutter / Web / Wear OS mapping, accessibility reviews | [`MATERIAL.md`](MATERIAL.md) |
| **Material → Dashboard** | Build or redesign admin, operations, telemetry, and finance dashboards: study references with Craft Anything, apply measured dashboard patterns in the project's Material theme, run the built-in finish pass, and verify with the token audit | [`DASHBOARD.md`](DASHBOARD.md) |
| **Stage** | Faux product UI for landing pages and docs: stills, feature cards, bento grids, hero shots and animated cursor walkthroughs in React and plain CSS, filmed and checked frame by frame | [`STAGE.md`](STAGE.md) |
| **Deck** | PowerPoint decks that move with Morph as Material transforms (container transform, fade through, shape morph): one showcase deck that tells a story and uses every transition on real slides (the album carousel, the ripple, every Material pattern and all 20 micro-transitions), built from M3 components with a kit, audited by script, with a preview video | [`DECK.md`](DECK.md) |
| **Both** | A polished marketing still or demo *of* a Material app: Material decides the look, Stage decides the framing and motion | [`SKILL.md`](SKILL.md) |

## The Morph showcase: one story, every transition

One PowerPoint file, [`deck/examples/showcase/showcase.pptx`](deck/examples/showcase) (19 slides), tells one story, the launch talk of a made-up app, and uses every motion of this reference on real slide content: the first style's ripple and **album** carousel of screens, the Material motion patterns (state layer, container transform, fade through, shared axis, shape morph, dynamic colour, FAB menu, text field, menu, checkbox, progress, snackbar, bento) and **all twenty micro-transitions below**, each where the story needs it. Under every slide a note says what plays as it arrives (concept, Material patterns, micro-transitions); the last slide is an index of every transition and its slides.

Every slide change is a **transform**, as in Material's motion guidance: a surface keeps its identity and changes its bounds, corners and colour into the next screen, while the content on it fades through. Only the carousel's screens and the few components whose Material spec moves them (avatars, FAB menu actions, confetti, a fanned stack, a floating label) travel. `deck/scripts/morph.py` writes it that way and `deck/scripts/check_morph.py` audits every slide change. Guide: [`DECK.md`](DECK.md).

<img src="deck/examples/showcase/contact-sheet.png" width="760" alt="Contact sheet of the 19-slide story showcase: a drop; tonal rings ripple open around 'Daybook 2.0'; a blue cover with the number 1,482; an agenda under a top app bar with four avatars; the album loading as skeletons, then an M3 carousel of app screens with a theme button, an icon button, a link and a like button; the green chapter 01 opener with rings and a FAB, then its FAB menu; the home screen in a frame with a stat card and a checklist, then a detail panel with the card tilted and the boxes checked; the teal chapter 02 section with a payment card; a till screen with a cleared search, an amount field in error, an open menu and a card-reader ring; the payment done with a check, confetti and a snackbar; a bento of the parts; 'What's next' with a fanned stack of three cards; the rings around 'Thank you'; and an index of where each transition plays">

`deck/scripts/morph_video.py` renders the deck as a preview MP4 without PowerPoint; `deck/scripts/export_video.ps1` makes the real PowerPoint export on Windows.

## 20 micro-transitions

[`motion/micro/`](motion/micro) is one page of twenty small state changes in the Material motion language: 3D tilt, number pop-in, text state swaps, confetti burst, gooey plus reveal, icon swap, success check, avatar group hover, card stack hover, error shake, input clear with dissolve, skeleton reveal, text reveal, shimmer text, organic shimmer, dropdown menu morph, toast open and close, like button, learn more hover and a checkbox whose check draws itself. Each uses the M3 easing and duration tokens and the M3 Expressive springs; the table in its [README](motion/micro/README.md) names the Material pattern behind each one.

## Install

```sh
npx skills add tools-tech-support/material-design-reference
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
- "Turn this update into a Morph deck like the showcase: the album carousel for the screens, a FAB that becomes the frame, a note under every slide."
- "Add the success check and the dropdown menu morph from the micro-transitions to our form."

## Stage preview and tools

Stage mode includes a React kit and a playground that shows every scene you put in `scenes/<name>/index.tsx`. You need Node 20.19 or later:

```sh
npm install
npm run dev            # playground; open the URL Vite prints
npm run typecheck
npm run check:css
node scripts/film.mjs "http://127.0.0.1:5173/?capture=<scene>" --select '#example' --gate
node scripts/film.mjs "http://127.0.0.1:5173/?capture=<scene>" --select '#example' --still --strict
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
material/           references, templates, Python helpers
DASHBOARD.md        Dashboard category guide (study with Craft Anything, build, finish, check)
dashboard/          dashboard pattern study, finish pass, study and token-audit scripts
STAGE.md            Stage mode guide
kit/                React kit (stage, frames, motion, parts)
DECK.md             Deck category guide (Morph as Material transforms)
deck/               deck kit, post-process and audit scripts, the showcase deck
motion/micro/       20 micro-transitions in Material motion
scenes/             your Stage scenes (empty; the playground lists what you add)
references/         framing, craft, motion, verification rules
playground/         preview app
scripts/            film, layout and verification tools
```

## License

MIT. See [`LICENSE`](LICENSE) and [`NOTICE.md`](NOTICE.md) for third-party artwork and brand marks, which keep their own terms.
