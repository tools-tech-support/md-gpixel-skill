# 20 micro-transitions in Material motion

A one-page gallery of small state changes, each written in the Material motion language: M3 easing and duration
tokens, M3 Expressive springs, tonal colour roles and expressive shapes. The list of interactions is a common
"high craft transitions" set; only the idea of each is used here, rebuilt as a Material component with Material
motion. No artwork, icons or code were copied.

Open [`index.html`](index.html) in a browser. Every card plays its own in-and-out cycle; add `?auto=0` to the URL to
stop the loop and use hover and click instead. With `prefers-reduced-motion` every change happens at once, without motion.

| # | Transition | Material pattern | What changes |
| --- | --- | --- | --- |
| 01 | 3D tilt | pointer, emphasized | a card leans toward the pointer (at most 8°) and settles back with the emphasized curve |
| 02 | Number pop-in | stagger, emphasized decelerate | each digit rises into place, 40 ms apart |
| 03 | Text state swaps | shared axis Y, spring | "Save changes" → "Saving…" → "Saved": the old label leaves up, the new rises; the button's width follows the label |
| 04 | Confetti burst | expressive shapes, spring | a burst of small cookie, clover and pill shapes in the scheme's tonal colours |
| 05 | Gooey plus reveal | FAB menu, shape morph | the FAB's plus turns into a close and three small actions bud out of it |
| 06 | Icon swap | rotate and fade, shape morph | play ↔ pause: the old icon turns and fades while the new one turns in |
| 07 | Success check | progress → fill → draw | a circular progress closes into a filled circle and the check draws itself |
| 08 | Avatar group hover | stagger, spring | overlapping avatars spread apart one after another and a label fades in |
| 09 | Card stack hover | fan out, spring | a stack of three cards fans out and back |
| 10 | Error state shake | error role, one shake | the field takes the error colour, shakes once and shows its supporting text |
| 11 | Input clear with dissolve | letters dissolve, label settles | the typed letters fade and blur out one by one; the label returns into the field |
| 12 | Skeleton loader and reveal | fade through | skeleton rows pulse, then fade out while the real rows fade in |
| 13 | Text reveal | line mask, emphasized decelerate | each line rises from behind its own mask |
| 14 | Shimmer text | loading, standard | a tonal sweep runs over the text while work is in progress |
| 15 | Organic shimmer | expressive shape, tonal light | a soft expressive shape turns and breathes behind a "Thinking" label |
| 16 | Dropdown menu morph | container transform | the menu button's surface grows into the menu; items fade in after it |
| 17 | Toast open / close | snackbar enter / exit | the snackbar rises with emphasized decelerate and leaves with emphasized accelerate |
| 18 | Like button | spring fill, burst, roll | the heart fills with a spring, a ring bursts once, the count rolls up |
| 19 | Learn more hover | state layer grows, spring | the state layer grows behind the link and the arrow nudges forward |
| 20 | Checkbox check | fill, the check draws itself | the box fills with primary and the check mark draws along its path |

## Tokens

- **Easing:** emphasized `cubic-bezier(.2, 0, 0, 1)`, emphasized decelerate `(.05, .7, .1, 1)`, emphasized accelerate
  `(.3, 0, .8, .15)`, standard `(.2, 0, 0, 1)` with its decelerate and accelerate.
- **Durations:** the M3 scale `--s2` 100 ms, `--s4` 200 ms, `--m2` 300 ms, `--m4` 400 ms, `--l2` 500 ms, `--l4` 600 ms,
  `--xl2` 900 ms: short for icons and selection, medium for components, long for surfaces.
- **Springs (M3 Expressive):** `--spring-fast` (stiffness 800, damping 0.6) and `--spring-default` (stiffness 380,
  damping 0.8), computed in `micro.js` into CSS `linear()` curves, so every browser with `linear()` easing plays them
  without a library.
- **Colour:** M3 colour roles from one seed, defined once in `:root` (`--primary`, `--pc` primary container, `--error`,
  the surface ladder `--lowest` … `--highest`); the demos use only the roles.

## Use one in a product

Copy the card's rules from `micro.css` (each block starts with its number) and its state logic from `micro.js`
(`demo.<name>`). Keep the tokens; change only the content. In a deck, the same patterns are what
[`DECK.md`](../../DECK.md) asks of a slide change: transform the surface, fade the content through. The showcase deck (`deck/examples/showcase`) uses all twenty on real slides of one story; each slide's note names the ones it plays, and its last slide lists where each one is.

## Record a preview

```sh
node motion/micro/record.mjs micro-transitions.mp4 14   # needs a Chrome (CHROME_PATH) and ffmpeg
```
