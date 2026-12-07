---
name: md-gpixel
description: MD-GPixel — one design skill for real interfaces and for product illustrations. Material mode designs, implements, modernizes and reviews production UI with Material 3 and Material 3 Expressive (theming, tokens, expressive components, motion, adaptive layouts, Compose/Flutter/Web mapping, accessibility reviews). Stage mode builds faux product UI that looks like a real product — stills, feature cards, bento grids, hero shots and animated cursor walkthroughs in React and plain CSS — and films the result to check it. Use for any UI design, Material Design, mockup, product demo, hero or feature-card illustration, or interface review; use both modes together for a polished demo of a Material app.
license: MIT
compatibility: Agent Skills-compatible clients. Material mode has no runtime dependencies (optional Python helpers). Stage mode needs Node 20.19+ and `npm install` in this folder for its preview and filming tools.
metadata:
  author: MD-GPixel
  version: "1.0.0"
---

# MD-GPixel

Two disciplines, one standard: **an interface that works like a real product, and a picture of it that reads like a real product shot.** Pick the mode from the outcome the person wants, read that mode's guide in full, then follow it.

## Pick the mode

| The person wants | Mode | Read |
| --- | --- | --- |
| A real screen, component, theme or app built, modernized or reviewed (Android/Compose, Flutter, Web, Wear OS) | **Material** | [`MATERIAL.md`](MATERIAL.md) |
| A Material question answered with platform, version and source | **Material** (Explain) | [`MATERIAL.md`](MATERIAL.md) |
| A fake or mocked UI, a hero or feature-card illustration, a bento grid, a product demo, a cursor walkthrough | **Stage** | [`STAGE.md`](STAGE.md) |
| A marketing still or demo *of* a Material app | **Both** | Below, then both guides |

When unsure, ask what will ship: code in a product (Material) or an image/animation on a page (Stage).

## Both modes together

A Stage scene of a Material 3 Expressive product. Material decides **what the product looks like**; Stage decides **how it is framed and how it moves**.

1. **Look first, from Material.** Build a small token set from `material/references/design-foundations.md` and `material/references/expressive-principles.md`: a tonal palette (primary, secondary, tertiary, surface containers), the type scale, a shape scale with one expressive shape used for emphasis, and the state-layer opacities. Map those tokens onto the kit's CSS tokens (`references/looks.md`) the way you would map any product's look.
2. **Pick one expressive lever per scene.** A shape morph on the pressed control, a container that grows into the next screen, a hero number in display type — one, with a reason. Everything else stays in quiet surface tones (Stage's restraint rules still apply).
3. **Frame with Stage.** Start from the closest gold example and crop with `references/framing.md`. A still is filmed with `--still` until film reports no issues.
4. **Animated scenes only: choreograph and rehearse.** Script beats with the `Act` API and film with `--gate` until the rehearsal passes. Every transition follows Material's motion rules: a cause, a meaning, and a reduced-motion poster (`material/references/motion-and-feedback.md`, `references/motion.md`).
5. **Never claim the scene is the shipped app.** It is an illustration; real implementation goes through Material mode's workflow and verification.

The examples `examples/gpixel-m3-card` (still) and `examples/gpixel-m3-demo` (animated) are the reference for this combined mode.

## Shared rules

- **Task before treatment.** Know the user, the primary task and what the eye should land on before styling anything.
- **Restraint is a feature.** One focal object and one expressive lever. In Stage scenes, real words go only where the story is; in Material mode, production UI always carries real, complete copy.
- **Evidence over confidence.** Don't claim a build, test, API check, accessibility pass or a clean rehearsal you didn't run.
- **Preserve the codebase.** In someone's project, inspect architecture and conventions first; never migrate frameworks or upgrade dependencies as incidental design work.

## Folder map

- `MATERIAL.md`, `material/` — Material mode guide, references, templates, examples and Python helpers.
- `STAGE.md`, `kit/`, `examples/`, `references/`, `teaching/`, `playground/`, `scripts/` — Stage mode guide, React kit, gold examples, rules, bad/good pairs, preview app and filming tools.
