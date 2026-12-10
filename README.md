# MD-GPixel

**One design skill for coding agents: build real Material 3 Expressive interfaces, and make product shots of them that look like the real thing.**

MD-GPixel is an [Agent Skill](https://agentskills.io/) with two modes that share one standard: an interface that works like a real product, and a picture of it that reads like a real product shot.

| Mode | What it does | Guide |
| --- | --- | --- |
| **Material** | Design, implement, modernize and review production UI with Material 3 and Material 3 Expressive: tokens, theming, expressive components, motion, adaptive layouts, Compose / Flutter / Web / Wear OS mapping, accessibility reviews | [`MATERIAL.md`](MATERIAL.md) |
| **Stage** | Faux product UI for landing pages and docs: stills, feature cards, bento grids, hero shots and animated cursor walkthroughs in React and plain CSS, filmed and checked frame by frame | [`STAGE.md`](STAGE.md) |
| **Deck** | PowerPoint decks that move with Morph: a ripple opener, pictures that glide in, zooms, hopping markers and a carousel, written and checked by script | [`DECK.md`](DECK.md) |
| **Both** | A polished marketing still or demo *of* a Material app: Material decides the look, Stage decides the framing and motion | [`SKILL.md`](SKILL.md) |

## Samples made with MD-GPixel

Both samples were made with the skill's combined mode, starting from the prompts below and refined through the skill's rehearse-and-fix loop. The demo passes the rehearsal gate (`--gate`); the still passes film's checks with no issues. Their source is in [`examples/gpixel-m3-demo`](examples/gpixel-m3-demo) and [`examples/gpixel-m3-card`](examples/gpixel-m3-card).

### Animated demo: a Material 3 Expressive task app on a Pixel

<img src="docs/samples/gpixel-m3-demo.gif" width="360" alt="A Pixel phone running a green Material 3 Expressive task app: a task is tapped done, the count rolls from 3 to 4 of 5, a snackbar rises and lifts the New task button, then Undo walks it back">

> *"Make a landing-page demo of a Material 3 Expressive to-do app on a Pixel: tapping a task completes it, the progress updates, and Undo resets the loop."*

- **Material mode:** a tonal scheme seeded from a Pixel green, mapped to Material roles ([`m3-look.css`](examples/gpixel-m3-demo/m3-look.css)). It uses a display headline, a segmented list with large outer corners, an extended FAB, and a snackbar on the inverse surface.
- **One expressive lever:** the round checkbox squashes into a rounded square as it fills. That shape morph is what says "done".
- **Stage mode:** three beats (tap, the count rolls, the snackbar lifts the FAB), and a loop that resets with a visible cause (Undo).

### Still feature card (400 × 300)

<img src="docs/samples/gpixel-m3-card.png" width="432" alt="A feature card: a Pixel phone showing Today, 4 of 5 done and a task list, cropped off the right and bottom, with a 12-day streak card using a scalloped cookie shape straddling the phone's left edge">

> *"A 400 × 300 feature card for the same app that shows the daily progress and celebrates the streak."*

- The phone is drawn at text size, a gutter from the top, and runs off two edges.
- The satellite card uses Material 3 Expressive's scalloped "cookie" shape once, for the one thing worth celebrating.

### Reduced-motion poster

<img src="docs/samples/gpixel-m3-demo-poster.png" width="360" alt="The demo's poster frame: the task done, 4 of 5, the snackbar showing and the FAB lifted">

Every animated scene ships a poster: the payoff frame, shown to people who prefer reduced motion and used as the thumbnail.

### Deck that moves with Morph (13 slides, PowerPoint)

<img src="deck/examples/ripple-showcase/contact-sheet.png" width="720" alt="Contact sheet of the example deck: a ripple opener, a dark statement card, before/after screens, a zoom with numbered markers, a carousel of screens, a section ripple with KPI tiles and a closing drop">

> *"Copy the transition concept of this Morph template into an update deck about our latest UI work."*

- **Motion:** every slide enters with PowerPoint Morph; objects pair by `!!name`, the next slide's pictures wait just off the edge, a screenshot zooms past the edge, numbered markers hop across four slides, a carousel turns.
- **Look:** the same Pixel-green Material roles, with the cookie as the ripple's drop and the section badge.
- Source and the `.pptx`: [`deck/examples/ripple-showcase`](deck/examples/ripple-showcase); guide: [`DECK.md`](DECK.md).

## Install

```sh
npx skills add tools-tech-support/md-gpixel-skill
```

Or copy this folder into your agent's skills directory, for example `~/.claude/skills/md-gpixel`.

## Try it

Ask your agent for the outcome, not just a look:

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
node scripts/film.mjs "http://127.0.0.1:5173/?capture=gpixel-m3-demo" --select '#example' --gate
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
