# Deck category: slides that move with Morph

A PowerPoint deck whose slides flow into each other like one continuous Material You screen: a FAB is pressed and its state layer opens the talk, the FAB becomes a hero surface, the hero becomes a screenshot frame, a progress dial gains a quarter per part, and expressive shapes morph from one form into the next. All of it is PowerPoint's own **Morph** transition, written into the file by a script, so the deck plays in PowerPoint with no add-in and still opens everywhere else.

Deck is Material mode applied to slides plus Stage's rule for motion: **every movement has a cause**. Three rules make it Material and not a collage:

1. **Objects are Material.** Every object on a slide is a Material 3 component (FAB, card, chip, navigation rail, tabs, top app bar, list item, badge, snackbar, carousel, wavy progress) or an M3 Expressive shape (cookie, clover, sunny, flower, pill). Shapes, banners or wheels copied from a template are not; their *motion idea* is rebuilt with Material objects. The kit `deck/lib/m3deck.cjs` draws them all.
2. **Motion is transform, not travel.** A slide change is a Material transition pattern (container transform, fade through, shape morph, state layer, progress): a *surface* keeps its identity and changes its bounds, corner radius and colour into the next screen; the *content* on it (text, pictures, icons) never slides or scales across the slide, it fades out and the next content fades in (fade through). Objects are never parked off the slide and flown in, and never go back and forth. See [Motion is transform](#motion-is-transform).
3. **Ideas are harmonised.** Ideas from other decks or websites are translated into those patterns instead of being pasted next to them. Harmonise, never combine: one deck speaks one motion language.

## Three styles

Each style is a complete example deck about the same made-up app ("Daybook"), with its build script, spec, contact sheet and a preview video command. Pick the style that fits the story; all three use the same kit and the same transform grammar.

| Style | What transforms | Best for | Example |
| --- | --- | --- | --- |
| **1 · Ripple** | one surface carries the whole talk: a pressed FAB (state layer) extends, becomes the hero, the screenshot frame, a detail panel, the carousel track, a full-colour section, a screen frame and finally the FAB again; a section badge stays in its corner and shape-morphs per section; a wavy progress grows from its left end | a product update or launch: one idea opening out | [`ripple-showcase`](deck/examples/ripple-showcase) (11 slides, green and blue) |
| **2 · Dial** | the hero card collapses into the top app bar; a wavy circular progress "dial" stays in place and gains a quarter per part while its hub shape-morphs; the first agenda row becomes the content card, whose content fades through part by part; the card widens into the summary | an agenda of 3 to 6 parts walked in order | [`dial-showcase`](deck/examples/dial-showcase) (8 slides, blue) |
| **3 · Harmony** | a bento of numbered tonal tiles; a press turns tile 1 into the stage of the chapter, which takes each chapter's colour while its frame, dial and text change in place; the stage folds back into the bento, and the hero tile becomes one FAB | a longer talk: a strong opening, a clear map, detail per part | [`harmony`](deck/examples/harmony) (8 slides, four schemes) |

<img src="deck/examples/ripple-showcase/contact-sheet.png" width="720" alt="Contact sheet of the 11-slide Ripple example: a FAB, an extended FAB 'Product update', a green hero surface, a section with a clover badge and a framed home screen, a tall detail panel with a close-up and numbered badges, an M3 carousel with tabs, the narrower carousel beside a phone, a blue section surface with a sunny badge and KPI cards, two till screen frames with wavy progress, a 'Questions?' FAB over a timeline, and the round FAB again">

<img src="deck/examples/dial-showcase/contact-sheet.png" width="720" alt="Contact sheet of the 8-slide Dial example: a blue hero card beside a wavy circular progress dial, the top app bar with the dial and a four-row agenda list, four part slides with a navigation rail and one content card whose screenshot and chips change, the dial filling a quarter at a time with a morphing hub, a summary card with done chips and a full ring with a check, and the hero card again">

<img src="deck/examples/harmony/contact-sheet.png" width="720" alt="Contact sheet of the 8-slide Harmony example: a dark hero tile and four tonal section tiles with big numbers on expressive shapes, a green chapter stage with a highlighted headline, a screen, chips, a rail of shapes and a progress dial, a large close-up frame with badges, the stage in blue, amber and teal in turn, the bento again marked done, and a single 'Thank you' FAB">

Preview video of any of them: `deck/scripts/morph_video.py` (see Workflow, step 7).

## How Morph works (what the script relies on)

- The transition belongs to the slide it enters: slide 5's Morph animates from slide 4 to slide 5.
- PowerPoint pairs objects across the two slides **by name**. A name that starts with `!!` (for example `!!core`) forces the pair even when the objects differ in shape, size, colour, text or picture. Paired objects tween position, size, rotation, fill, line, transparency and text; pictures that differ cross-fade while they move. The transform grammar below uses that only for surfaces and shapes.
- An object with no partner fades out (only on the old slide) or fades in (only on the new one).
- Morph is `p159:morph option="byObject"` inside `mc:AlternateContent`, with a fade fallback, exactly as PowerPoint writes it. PowerPoint for Microsoft 365, 2019 and later, on Windows, Mac and the web, plays it. LibreOffice, Keynote and PowerPoint 2016 show the fade, so the deck still works there.
- Duration is `p14:dur` in milliseconds; 900 to 1200 reads as deliberate for a transform (the M3 long durations, emphasized easing). `advTm` makes a slide move on by itself (the opening press uses 900 ms).
- Morph pairs unnamed look-alikes too (the same text, the same picture). That is why content that changes place must change name, and why `check_morph.py` flags the same content appearing somewhere new.

## Motion is transform

The house rule, from Material's "understanding motion": a transition shows how two screens are related by transforming what they share, not by moving things around. `morph.py` enforces it while writing the file, and `check_morph.py` audits it.

| Kind of object | What it does across a slide change | How the script makes sure |
| --- | --- | --- |
| **Surface** (a `!!` rectangle or rounded rectangle: FAB, card, tile, app bar, frame) | keeps its name and transforms: new bounds, corner radius and colour. It may grow, shrink, open or close; it is never just carried to a new place at the same size | `check_morph.py` fails "surface moves without transforming" when a paired surface moves more than 0.25 in. at nearly the same size |
| **Content** (a picture, or any shape with text) | stays where it is or fades through: when its box or its text changes, `morph.py` renames it `name~N`, so the old one fades out during the Morph and the new one fades in after it | `morph.py` `transform` (`fade_ms`, `stagger_ms`, `max_stagger_ms`); `check_morph.py` fails "content travels" and "same content at a new place" |
| **Expressive shape, ring, ripple, progress** | transforms in place: the centre stays put while it morphs, turns, fills or grows; a progress line grows from its anchored end | `check_morph.py` fails "shape travels" unless an edge stays anchored |
| **Indicator** (rail, tabs) | one name per destination (`!!railInd{i}`, `!!tabInd{i}`), so the old pill fades out and the new one fades in, as in M3 | kit names |
| **New object** (no partner) | a new surface fades in during the Morph; new content and new non-surface shapes fade in after it, in reading order, 30 ms apart | `morph.py` entrances |
| **Anything** | never parked off the slide, never A → B → A across three slides | `check_morph.py` fails "parked off-slide" and "back and forth" |

`check_morph.py deck.pptx` prints `problems [...] N` and exits 1 on any finding; `--loose` skips the transform audit (only for studying someone else's deck). `deck/scripts/pptx_objs.py` is the shared reader both scripts use.

### Material motion vocabulary

Each move is a Material transition pattern played by Morph. Use a few per deck, one strong move per slide change.

| Move | Material pattern | How it is written | Where |
| --- | --- | --- | --- |
| **Press** | state layer | `k.ripple`: a translucent circle, a dot at the press point on one slide, large and fully transparent on the next, so it grows and fades in place | Ripple 1 → 3, Harmony 1 → 2, 7 → 8 |
| **Become the next screen** | container transform | the same `!!name` on a FAB, card or tile with a new box, radius and colour: FAB → extended FAB → hero → frame; hero card → top app bar; tile → stage | all three |
| **Change the content** | fade through | content keeps its name only when nothing changes; otherwise `morph.py` gives it a new name and it fades through | every slide |
| **Shape morph** | M3 Expressive shapes | `k.shape` / `k.badgeShape`: custom geometry with the same 96 points for every shape, so Morph morphs cookie → clover → sunny → flower → circle point by point, in place | the section badge (Ripple), the dial hub (Dial), the tile shapes (Harmony) |
| **Progress that grows** | wavy linear / circular progress | `k.wavy`, `k.ring`: the wave keeps its point count and its start while its length changes; the track hides at 100 % | Dial 2 → 7, Harmony 4 → 6, Ripple 8 → 9 |
| **Active item** | navigation rail, tabs | the indicator of the new item fades in, the old one fades out | Dial 3 → 6, Ripple 6 → 7 |
| **Colour follows the chapter** | dynamic colour | each section has its own tonal scheme; the surface takes it while it transforms | Ripple 7 → 8, Harmony 3 → 6 |
| **Closer look** | container transform | the frame becomes a larger panel holding a close-up picture (a crop of the screen at 2×), never a picture scaled past the slide edge | Ripple 4 → 5, Harmony 2 → 3 |
| **Rows arrive** | entrance after the transition | `spec.json` `entrances`: rows fade in 120 to 160 ms apart, no click, no travel; a list row is one group | Dial 2, Harmony 1 |

Ideas taken from outside, and how they were harmonised (the method, not the artwork):

| Source idea | Became |
| --- | --- |
| a ripple of rings from a drop (a Morph template) | the state layer of a pressed FAB, growing in place |
| a wheel of pie quarters turning under a pointer (a Morph template) | a wavy circular progress indicator that fills a quarter per part while its hub shape-morphs |
| a banner sliding off the cover (a Morph template) | the hero card collapsing into the top app bar (container transform) |
| a bento of numbered tiles, the chosen one expands (a portfolio site) | section tiles with tonal schemes; container transform from tile to chapter stage and back |
| full-colour scenes per chapter, a dashed path to follow, two-tone headlines (a storytelling site) | dynamic colour per section, a dashed timeline, light + bold display lines and a tonal highlight block |

## Workflow

1. **Story first.** One message per slide; write the beats as a list: which object carries the eye from each slide to the next. Then pick the **surface** that carries each change (it transforms) and the content that fades through. If a slide change has no surface that carries over, it is a section break: let the badge, the dial or a tile carry it in place.
2. **Look from Material mode.** Tonal schemes from one seed per section (`deck/lib/m3deck.cjs` `SCHEMES`, see `material/references/design-foundations.md`), flat surfaces and tonal containers (no gradients, no drop shadows), the M3 shape scale (`SHAPE`), display type with weight contrast, screenshots of the product in rounded frames.
3. **Write the deck with the kit and with names.** `const k = K.kit(pres, { scheme })`, then `k.fab`, `k.box` (cards, tiles, app bars), `k.chip`, `k.rail`, `k.tabs`, `k.listItem`, `k.badge`, `k.wavy`, `k.ring`, `k.shape`, `k.crop`… Give every surface that should transform the same `!!name` on both slides; names must be unique within a slide. Content may keep its name too: `morph.py` renames it when it changes.
4. **Let new things fade, not fly.** Do not park objects off the slide. A new surface simply appears on the next slide and fades in during the Morph; new content fades in after it (step 5). A state layer starts as a dot at the press point.
5. **Post-process.** `deck/scripts/harden.py` (unique ids, no dangling content types), then `deck/scripts/morph.py` with a spec of durations, auto-advance, `transform` (fade-through timing), `entrances` and `round_caps` (round ends for progress lines); it also frames pictures named `!!s…` with rounded corners. Morph goes in last: harden renumbers ids, Morph pairs by name.
6. **Check.** `deck/scripts/check_morph.py` fails on bad XML values, duplicate ids, broken parts, a slide without Morph, a duplicate `!!` name or any transform finding (see [Motion is transform](#motion-is-transform)), and prints how many objects each slide pairs with the one before (0 or 1 is a hard cut: make sure that is meant). `deck/scripts/contact_sheet.py` renders every slide's still frame with LibreOffice.
7. **Preview the motion as a video.** `python3 deck/scripts/morph_video.py deck.pptx out.mp4 spec.json [--hold 1.8] [--width 1920]` reads the `.pptx`, pairs objects by name the way Morph does, tweens position, size, rotation (shortest way round), custom geometry point by point, crops and colour, fades unpaired objects, plays the entrances written in each slide's timing, and records it with the repo's headless Chrome and ffmpeg. It is a close preview, not PowerPoint itself: text cross-fades where PowerPoint morphs letter by letter.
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
- **Rotation morphs the short way round.** A shape going from 0° to 270° turns −90°, not +270°; keep every step at 90° or less so the direction never surprises.
- **Same words, new place, new name.** Two text boxes that say the same thing on consecutive slides get paired by Morph even without a name; vary the wording ("4 steps", not "4" twice) or keep it in place.
- **Reduced motion:** a viewer who cannot watch motion still gets every slide as a complete still. Never put information only in the movement.

## Studying someone else's Morph deck

Read the motion, not the artwork. Unzip the `.pptx` and, per slide, list the transition (`p159:morph`, `p14:dur`, `advTm`) and every object's name, geometry, position and size. Objects that keep their names across slides are the moves; objects far outside 0…13.33 × 0…7.5 in. are parked; groups of same-named ovals that change size are ripples; `check_morph.py --loose` lists the pairs without the audit. Rebuild those moves with Material objects and translate each into a transform (see the tables above); copy no pictures, logos, shapes or text.

## Folder

- `deck/lib/m3deck.cjs`: the Material You kit (schemes, shape scale, expressive shapes, components) for pptxgenjs.
- `deck/scripts/morph.py`, `harden.py`, `check_morph.py`, `pptx_objs.py`, `contact_sheet.py`: the post-process, the transform audit and checks (Python 3, Pillow for the sheet).
- `deck/scripts/morph_video.py` + `capture_frames.mjs`: the preview video (Python 3, the repo's headless Chrome, ffmpeg); `export_video.ps1`: the real PowerPoint export on Windows.
- `deck/examples/ripple-showcase/` (style 1): `build.js`, `spec.json`, `build.sh`, `shots.mjs` (renders the made-up sample screens with the repo's headless Chrome; `... <dir> blue` for the blue set), `img/` (green screens, plus `home-detail.png`, the close-up for slide 5), the `.pptx`, `contact-sheet.png`, `README.md`.
- `deck/examples/dial-showcase/` (style 2, `img/` holds the blue screens) and `deck/examples/harmony/` (style 3, uses both sets): `build.js`, `spec.json`, `build.sh`, the `.pptx`, `contact-sheet.png`, `README.md`.
