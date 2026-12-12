# MD-GPixel Deck category: slides that move with Morph

A PowerPoint deck whose slides flow into each other like one continuous Material You screen: a FAB is pressed and its ripple opens the talk, a card grows into the next slide, a screenshot zooms into the part you are talking about, a progress dial gains a quarter per part, and expressive shapes morph from one form into the next. All of it is PowerPoint's own **Morph** transition, written into the file by a script, so the deck plays in PowerPoint with no add-in and still opens everywhere else.

Deck is Material mode applied to slides plus Stage's rule for motion: **every movement has a cause**. Two rules make it Material and not a collage:

1. **Objects are Material.** Every object on a slide is a Material 3 component (FAB, card, chip, navigation rail, tabs, top app bar, list item, badge, snackbar, carousel, wavy progress) or an M3 Expressive shape (cookie, clover, sunny, flower, pill). Shapes, banners or wheels copied from a template are not; their *motion idea* is rebuilt with Material objects. The kit `deck/lib/m3deck.cjs` draws them all.
2. **Motion is Material motion, harmonised.** Ideas from other decks or websites are translated into the Material transition patterns (container transform, shared axis, fade through, shape morph, state-layer ripple, progress) instead of being pasted next to them. Harmonise, never combine: one deck speaks one motion language.

## Three styles

Each style is a complete example deck about the same made-up app ("Daybook"), with its build script, spec, contact sheet and a preview video command. Pick the style that fits the story; all three use the same kit.

| Style | What moves | Best for | Example |
| --- | --- | --- | --- |
| **1 · Ripple** | a pressed FAB ripples, extends and grows into the hero (container transform); an expressive "character" shape travels and changes shape per section; scenes change colour per section; zoom with hopping badges; an M3 multi-browse carousel with a sliding tab indicator; everything gathers back into the FAB | a product update or launch: one idea opening out | [`ripple-showcase`](deck/examples/ripple-showcase) (11 slides, green and blue) |
| **2 · Dial** | the hero card collapses into the top app bar; a wavy circular progress "dial" gains a quarter per part while its hub shape-morphs and turns a notch; the navigation rail's indicator slides; content cards leave up and rise (shared axis); a stat card changes in place | an agenda of 3 to 6 parts walked in order | [`dial-showcase`](deck/examples/dial-showcase) (8 slides, blue) |
| **3 · Harmony** | a bento of numbered section tiles, each in its own tonal scheme; a press expands one tile while the others shrink into a strip and the hero slides away like a curtain; the dial, the zoom and the badges live inside the expanded tile; tiles fold back into the bento, then into one FAB | a longer talk: a strong opening, a clear map, detail per part | [`harmony`](deck/examples/harmony) (8 slides, four schemes) |

<img src="deck/examples/ripple-showcase/contact-sheet.png" width="720" alt="Contact sheet of the 11-slide Ripple example: a FAB, an extended FAB 'Product update', a green hero container with 'A calmer back office' and a cookie shape '2.0', a section with a clover badge, list items and a framed home screen, a zoomed home screen with numbered badges, an M3 carousel with tabs, the carousel moved with a phone and a snackbar, a blue scene with a sunny shape 'Till' and KPI cards with wavy progress, two till screens, a dashed timeline, and the FAB again">

<img src="deck/examples/dial-showcase/contact-sheet.png" width="720" alt="Contact sheet of the 8-slide Dial example: a blue hero card over a wavy circular progress dial, the top app bar with the dial and a four-row agenda list, four part slides with a navigation rail, a card with a screenshot and chips, the dial filling a quarter at a time with a morphing hub and a stat card, a done slide with a full ring and check, and the hero card again">

<img src="deck/examples/harmony/contact-sheet.png" width="720" alt="Contact sheet of the 8-slide Harmony example: a dark hero tile and four tonal section tiles with big numbers on expressive shapes, an expanded green tile with a highlighted headline, a screen, numbered chips, a progress dial and a strip of small tiles, a full-bleed zoom with badges, the blue, amber and teal tiles expanded in turn, the bento again with done chips, and a single 'Thank you' FAB">

Preview video of any of them: `deck/scripts/morph_video.py` (see Workflow, step 7).

## How Morph works (what the script relies on)

- The transition belongs to the slide it enters: slide 5's Morph animates from slide 4 to slide 5.
- PowerPoint pairs objects across the two slides **by name**. A name that starts with `!!` (for example `!!core`) forces the pair even when the objects differ in shape, size, colour, text or picture. Paired objects tween position, size, rotation, fill, line, transparency and text; pictures that differ cross-fade while they move.
- An object with no partner fades out (only on the old slide) or fades in (only on the new one).
- Morph is `p159:morph option="byObject"` inside `mc:AlternateContent`, with a fade fallback, exactly as PowerPoint writes it. PowerPoint for Microsoft 365, 2019 and later, on Windows, Mac and the web, plays it. LibreOffice, Keynote and PowerPoint 2016 show the fade, so the deck still works there.
- Duration is `p14:dur` in milliseconds; 1250 to 2000 reads as deliberate. `advTm` makes a slide move on by itself (the opening drop uses 700 ms).
- Anything past the slide edge is not shown in the slide show. That is what parking, zooms and floods are built on.

## Material motion vocabulary

Each move is a Material transition pattern played by Morph. Use a few per deck, one strong move per slide change.

| Move | Material pattern | How it is written | Where |
| --- | --- | --- | --- |
| **Press ripple** | state layer | `k.ripple`: a translucent circle, a dot at the press point on one slide, large and fully transparent on the next, so it grows and fades during the Morph | Ripple 1 → 3, Harmony 1 → 2, 7 → 8 |
| **Grow into the next screen** | container transform | the same `!!name` on a FAB, card or tile with a new box and radius: FAB → extended FAB → hero; hero card → top app bar; tile → expanded tile → full-bleed | all three |
| **Leave up, rise from below** | shared axis (Y) | park the next card at `y = H + 0.6`, send the old one to `y = -6.3` | Dial 3 → 6, Ripple 8 → 9 |
| **Shape morph** | M3 Expressive shapes | `k.shape` / `k.badgeShape`: custom geometry with the same 96 points for every shape, so Morph morphs cookie → clover → sunny → flower → circle point by point; `rot` turns the shape a notch | the character (Ripple), the dial hub (Dial), the tile badges (Harmony) |
| **Progress that grows** | wavy linear / circular progress | `k.wavy`, `k.ring`: the wave keeps its point count while its length changes; the track hides at 100 % | Dial 2 → 7, Harmony, Ripple 8 → 9 |
| **Indicator that slides** | navigation rail, tabs | one `!!railInd` / `!!tabInd` pill moves to the active item | Dial 3 → 6, Ripple 6 → 7 |
| **Carousel step** | M3 multi-browse carousel | items keep their height and change width (large, medium, small); `k.crop` masks the screen instead of squashing it | Ripple 6 → 7 |
| **Colour follows the chapter** | dynamic colour | each section has its own tonal scheme; the slide background and containers take it | Ripple 7 → 8, Harmony 3 → 6 |
| **Zoom past the edge** | container transform | the frame and its screenshot scale so the part that matters fills the slide | Ripple 4 → 5, Harmony 2 → 3 |
| **Hopping badges** | badge | numbered `!!m1…` badges keep their names: on a list, on the picture, on a timeline | Ripple 4 → 5 → 10, Harmony 2 → 3 |
| **Fade-up stagger** | entrance after the transition | `spec.json` `entrances`: rows fade in and rise 4 % of the slide, 160–250 ms apart, no click; a list row is one group | Dial 2, Harmony 1 |
| **Text in place** | — | the title, the badge label or a stat keeps its name and changes words | every slide |

Ideas taken from outside, and how they were harmonised (the method, not the artwork):

| Source idea | Became |
| --- | --- |
| a ripple of rings from a drop (a Morph template) | the state-layer ripple of a pressed FAB |
| a wheel of pie quarters turning under a pointer (a Morph template) | a wavy circular progress indicator whose expressive hub turns a notch per part |
| a banner sliding off the cover (a Morph template) | the hero card collapsing into the top app bar (container transform) |
| a bento of numbered tiles, the chosen one expands while the others shrink (a portfolio site) | section tiles with tonal schemes; container transform into the expanded tile plus a strip of mini tiles |
| full-colour scenes per chapter, a curtain that opens, a dashed path to follow, two-tone headlines, a word marquee (a storytelling site) | dynamic colour per section, the hero tile sliding away, a dashed timeline, light + bold display lines and a tonal highlight block, a word strip that runs off |

## Workflow

1. **Story first.** One message per slide; write the beats as a list: which object carries the eye from each slide to the next. If a slide change has no object that carries over, it is a section break: let the badge, the dial or a tile carry it.
2. **Look from Material mode.** Tonal schemes from one seed per section (`deck/lib/m3deck.cjs` `SCHEMES`, see `material/references/design-foundations.md`), flat surfaces and tonal containers (no gradients, no drop shadows), the M3 shape scale (`SHAPE`), display type with weight contrast, screenshots of the product in rounded frames.
3. **Write the deck with the kit and with names.** `const k = K.kit(pres, { scheme })`, then `k.fab`, `k.box` (cards, tiles, app bars), `k.chip`, `k.rail`, `k.tabs`, `k.listItem`, `k.badge`, `k.wavy`, `k.ring`, `k.shape`, `k.crop`… Give every object that should move the same `!!name` on both slides; names must be unique within a slide.
4. **Park what comes next.** On the slide before, put the next slide's objects just off the edge they should arrive from, or tiny and fully transparent where they should grow from.
5. **Post-process.** `deck/scripts/harden.py` (unique ids, no dangling content types), then `deck/scripts/morph.py` with a spec of durations, auto-advance, `entrances` and `round_caps` (round ends for progress lines); it also frames pictures named `!!s…` with rounded corners. Morph goes in last: harden renumbers ids, Morph pairs by name.
6. **Check.** `deck/scripts/check_morph.py` fails on bad XML values, duplicate ids, broken parts, a slide without Morph or a duplicate `!!` name, and prints how many objects each slide pairs with the one before (0 or 1 is a hard cut: make sure that is meant). `deck/scripts/contact_sheet.py` renders every slide's still frame with LibreOffice.
7. **Preview the motion as a video.** `python3 deck/scripts/morph_video.py deck.pptx out.mp4 spec.json [--hold 1.8] [--width 1920]` reads the `.pptx`, pairs objects by name the way Morph does, tweens position, size, rotation (shortest way round), custom geometry point by point, crops and colour, fades unpaired objects, plays the `entrances`, and records it with the repo's headless Chrome and ffmpeg. It is a close preview, not PowerPoint itself: text cross-fades where PowerPoint morphs letter by letter.
8. **Play it in PowerPoint** before handing over. Only PowerPoint (365, 2019+) plays Morph; for a true recording use File › Export › Create a Video, or `deck/scripts/export_video.ps1` (the same through PowerPoint's COM API on Windows).

## Rules that save a rework

- **pptxgenjs mutates option objects:** build a fresh object for every call (a shared shadow once became `Infinity` and PowerPoint asked to repair the file).
- **Text margin is in points**, not inches; to inset a label beside a marker, put the text in its own box.
- **Paint order is the z order.** In a carousel, add the outer cards first and the centre card last on every slide; Morph tweens the z change.
- **Thai and other complex scripts:** no letter spacing; pick a font the presenter's PC has (Leelawadee UI on Windows).
- **No template transplant:** build the deck from a blank presentation; stacking a new style on an old corporate template leaves stale parts that make PowerPoint repair the file.
- **Pictures:** product screenshots at 1× of the size they are shown (a 1440 px screenshot for a full-width card is enough), so the file stays small. A video (`addMedia`) plays on click and does not morph; give it its own slide.
- **Shape morph needs equal point counts.** Morph tweens two custom shapes point by point only when both have the same number of points; the kit samples every expressive shape to 96, starting at 12 o'clock and going clockwise, so any two morph cleanly.
- **Material objects only.** If a slide needs something the kit lacks, add it to the kit as a Material component; do not draw a one-off decoration.
- **Rotation morphs the short way round.** A dial part going from 0° to 270° turns −90°, not +270°; keep every step at 90° or less so the direction never surprises.
- **Reduced motion:** a viewer who cannot watch motion still gets every slide as a complete still. Never put information only in the movement.

## Studying someone else's Morph deck

Read the motion, not the artwork. Unzip the `.pptx` and, per slide, list the transition (`p159:morph`, `p14:dur`, `advTm`) and every object's name, geometry, position and size. Objects that keep their names across slides are the moves; objects far outside 0…13.33 × 0…7.5 in. are parked; groups of same-named ovals that change size are ripples. Rebuild those moves with Material objects and translate each into a Material transition pattern (see the table above); copy no pictures, logos, shapes or text.

## Folder

- `deck/lib/m3deck.cjs`: the Material You kit (schemes, shape scale, expressive shapes, components) for pptxgenjs.
- `deck/scripts/morph.py`, `harden.py`, `check_morph.py`, `contact_sheet.py`: the post-process and checks (Python 3, Pillow for the sheet).
- `deck/scripts/morph_video.py` + `capture_frames.mjs`: the preview video (Python 3, the repo's headless Chrome, ffmpeg); `export_video.ps1`: the real PowerPoint export on Windows.
- `deck/examples/ripple-showcase/` (style 1): `build.js`, `spec.json`, `build.sh`, `shots.mjs` (renders the made-up sample screens with the repo's headless Chrome; `... <dir> blue` for the blue set), `img/` (green screens), the `.pptx`, `contact-sheet.png`, `README.md`.
- `deck/examples/dial-showcase/` (style 2, `img/` holds the blue screens) and `deck/examples/harmony/` (style 3, uses both sets): `build.js`, `spec.json`, `build.sh`, the `.pptx`, `contact-sheet.png`, `README.md`.
