# MD-GPixel Deck category: slides that move with Morph

A PowerPoint deck whose slides flow into each other like one continuous scene: a ripple opens the talk, the next slide's pictures glide in from just past the edge, a screenshot zooms into the part you are talking about, numbered markers hop from slide to slide, and a carousel of screens rises and turns. All of it is PowerPoint's own **Morph** transition, written into the file by a script, so the deck plays in PowerPoint with no add-in and still opens everywhere else.

Deck is Material mode applied to slides (the look: tonal roles, one shape scale, one expressive shape) plus Stage's rule for motion: **every movement has a cause**. The motion explains what changed; it is never decoration added at the end.

Example: [`deck/examples/ripple-showcase`](deck/examples/ripple-showcase): 13 slides about a made-up app, every idea below used once, with its build script, sample screens and a contact sheet.

<img src="deck/examples/ripple-showcase/contact-sheet.png" width="720" alt="Contact sheet of the 13-slide example deck: a green drop, concentric rings with 'Product update', a dark card with '2.0', before/after screenshots, a zoomed bento board with numbered markers, a menu screenshot with four callouts, a carousel of five screens, a ripple around 'Till' with four KPI tiles, two till screens, 'Next' with three steps, and a closing drop">

## How Morph works (what the script relies on)

- The transition belongs to the slide it enters: slide 5's Morph animates from slide 4 to slide 5.
- PowerPoint pairs objects across the two slides **by name**. A name that starts with `!!` (for example `!!core`) forces the pair even when the objects differ in shape, size, colour, text or picture. Paired objects tween position, size, rotation, fill, line, transparency and text; pictures that differ cross-fade while they move.
- An object with no partner fades out (only on the old slide) or fades in (only on the new one).
- Morph is `p159:morph option="byObject"` inside `mc:AlternateContent`, with a fade fallback, exactly as PowerPoint writes it. PowerPoint for Microsoft 365, 2019 and later, on Windows, Mac and the web, plays it. LibreOffice, Keynote and PowerPoint 2016 show the fade, so the deck still works there.
- Duration is `p14:dur` in milliseconds; 1250 to 2000 reads as deliberate. `advTm` makes a slide move on by itself (the opening drop uses 700 ms).
- Anything past the slide edge is not shown in the slide show. That is what parking, zooms and floods are built on.

## The motion vocabulary

Each idea has a cause. Use a few, not all on every slide; one strong move per slide change.

| Idea | What moves | Cause it explains | In the example |
| --- | --- | --- | --- |
| **Ripple** | five rings and a dashed ring, stacked as a dot, grow into concentric rings around the cookie | the topic opens out from one point | slides 1 → 2 |
| **Flood** | the rings grow far past the slide (36 in. and up), so the innermost white ring becomes the page | the opening gives way to the content | 2 → 3 |
| **Parking** | the next slide's objects already sit just off an edge (`x = W + 0.3`, `y = H + 0.4`) on the slide before | new content arrives from somewhere | 2 → 3, 3 → 4, 9 → 10 |
| **Zoom past the edge** | the same picture, scaled up so the part that matters fills the slide and the rest runs off the right and bottom | "look closer at this" | 4 → 5 |
| **Hopping markers** | numbered dots `!!m1…` keep their names: on the list, then on the picture, then as the next slide's bullets | the same point, followed across views | 4 → 7 |
| **Carousel** | five screenshots in slots (outer, inner, centre); the next slide shifts the order; the centre card is painted last | "and the next one" | 8 → 9 |
| **Satellite** | a small second object (a phone) glides in and straddles the hero's edge | the same thing at another size | 8 → 9 |
| **Badge** | the cookie with the section number shrinks into the corner, and grows back for the next section | where we are in the talk | 3 → 4, 9 → 10 → 11 |
| **Gather and close** | the rings come back, then fold into the drop the deck started with | the end mirrors the start | 11 → 12 → 13 |
| **Text in place** | the title, caption or the cookie's label keep their names and change words | same slot, new content | every slide |

## Workflow

1. **Story first.** One message per slide; write the beats as a list: which object carries the eye from each slide to the next. If a slide change has no object that carries over, it is a section break: let the badge or the ripple carry it.
2. **Look from Material mode.** Tonal roles from one seed (`material/references/design-foundations.md`), flat surfaces and tonal containers (no gradients, no drop shadows on cards), one shape scale, and one expressive shape, the 9-scallop cookie, used as the ripple's drop and the section badge. Screenshots of the product in rounded frames; never a plate behind them.
3. **Write the deck with names.** Give every object that should move the same `!!name` on both slides (`objectName` in pptxgenjs). Names must be unique within a slide. Build each slide with helpers that take the name, so a slide is a list of positions: `rings(s, cx, cy, sizes)`, `core(s, cx, cy, d, label)`, `shot(s, '!!s-home', file, x, y, w, h)`.
4. **Park what comes next.** On the slide before, put the next slide's objects just off the edge they should arrive from, or tiny and fully transparent where they should grow from (the example parks the next ripple at the badge with `transparency: 100`).
5. **Post-process.** `deck/scripts/harden.py` (unique ids, no dangling content types), then `deck/scripts/morph.py` with a spec of durations and auto-advance, which also frames pictures named `!!s…` with rounded corners and a hairline. Morph goes in last: harden renumbers ids, Morph pairs by name, so the order is safe.
6. **Check.** `deck/scripts/check_morph.py` fails on bad XML values, duplicate ids, broken parts, a slide without Morph or a duplicate `!!` name, and prints how many objects each slide pairs with the one before (a slide that pairs 0 or 1 is a hard cut: make sure that is meant). `deck/scripts/contact_sheet.py` renders every slide's still frame with LibreOffice. Look at it the way Stage mode looks at a still: crops, parking, nothing important cut.
7. **Play it in PowerPoint** before handing over. The contact sheet shows frames, not motion; only PowerPoint (365, 2019+) plays Morph.

## Rules that save a rework

- **pptxgenjs mutates option objects:** build a fresh object for every call (a shared shadow once became `Infinity` and PowerPoint asked to repair the file).
- **Text margin is in points**, not inches; to inset a label beside a marker, put the text in its own box.
- **Paint order is the z order.** In a carousel, add the outer cards first and the centre card last on every slide; Morph tweens the z change.
- **Thai and other complex scripts:** no letter spacing; pick a font the presenter's PC has (Leelawadee UI on Windows).
- **No template transplant:** build the deck from a blank presentation; stacking a new style on an old corporate template leaves stale parts that make PowerPoint repair the file.
- **Pictures:** product screenshots at 1× of the size they are shown (a 1440 px screenshot for a full-width card is enough), so the file stays small. A video (`addMedia`) plays on click and does not morph; give it its own slide.
- **Reduced motion:** a viewer who cannot watch motion still gets every slide as a complete still. Never put information only in the movement.

## Studying someone else's Morph deck

Read the motion, not the artwork. Unzip the `.pptx` and, per slide, list the transition (`p159:morph`, `p14:dur`, `advTm`) and every object's name, geometry, position and size. Objects that keep their names across slides are the moves; objects far outside 0…13.33 × 0…7.5 in. are parked; groups of same-named ovals that change size are ripples. Rebuild those moves in your own look; copy no pictures, logos or text.

## Folder

- `deck/scripts/morph.py`, `harden.py`, `check_morph.py`, `contact_sheet.py`: the post-process and checks (Python 3, Pillow for the sheet).
- `deck/examples/ripple-showcase/`: `build.js` (pptxgenjs), `spec.json` (durations), `shots.mjs` (renders the neutral sample screens with the repo's headless Chrome), `img/`, `ripple-showcase.pptx`, `contact-sheet.png`, `README.md`.
