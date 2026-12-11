# MD-GPixel Deck category: slides that move with Morph

A PowerPoint deck whose slides flow into each other like one continuous scene: a ripple opens the talk, the next slide's pictures glide in from just past the edge, a screenshot zooms into the part you are talking about, numbered markers hop from slide to slide, and a carousel of screens rises and turns. All of it is PowerPoint's own **Morph** transition, written into the file by a script, so the deck plays in PowerPoint with no add-in and still opens everywhere else.

Deck is Material mode applied to slides (the look: tonal roles, one shape scale, one expressive shape) plus Stage's rule for motion: **every movement has a cause**. The motion explains what changed; it is never decoration added at the end.

## Three styles

Each style is a complete example deck about the same made-up app ("Daybook"), with its build script, sample screens and a contact sheet. Pick the style that fits the story, then reuse its helpers.

| Style | Feels like | Best for | Example |
| --- | --- | --- | --- |
| **1 · Ripple** | rings open from a drop, pictures glide in, zoom, markers hop, a carousel turns | a product update or launch: one idea opening out | [`ripple-showcase`](deck/examples/ripple-showcase) (13 slides, green) |
| **2 · Dial** | a banner slides away from a four-part dial; the dial turns one notch per section, the active part takes the colour, cards stack upward | an agenda of 3 to 6 parts walked in order | [`dial-showcase`](deck/examples/dial-showcase) (7 slides, blue) |
| **3 · Ripple + Dial** | the ripple condenses into the dial, the drop becomes its hub, the dial shrinks into a badge for a zoom, then opens back into the ripple | a longer talk: a strong opening, a clear agenda, detail per part | [`ripple-dial`](deck/examples/ripple-dial) (10 slides, blue) |

<img src="deck/examples/ripple-showcase/contact-sheet.png" width="720" alt="Contact sheet of the 13-slide Ripple example: a green drop, concentric rings with 'Product update', a dark card with '2.0', before/after screenshots, a zoomed bento board with numbered markers, a menu screenshot with four callouts, a carousel of five screens, a ripple around 'Till' with four KPI tiles, two till screens, 'Next' with three steps, and a closing drop">

<img src="deck/examples/dial-showcase/contact-sheet.png" width="720" alt="Contact sheet of the 7-slide Dial example: a white banner over a half-visible four-part blue dial, the dial centred with four agenda labels in the corners, four section slides where the dial sits right with the active part blue under a pointer and a card with a screenshot on the left, and the banner back over the dial">

<img src="deck/examples/ripple-dial/contact-sheet.png" width="720" alt="Contact sheet of the 10-slide Ripple + Dial example: a blue drop, rings around 'Product tour', the dial with a cookie hub and four agenda labels, section slides with the dial on the right, a zoomed home screen with numbered markers and the dial as a small badge, rings around 'Thank you', and the closing drop">

A preview video of any of them: `deck/scripts/morph_video.py` (see Check, below).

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
| **Dial turn** (style 2) | four block arcs with the *same* geometry, placed only by rotation (`i·90° + turn`); each section turns the dial −90°, so the next part arrives under the pointer and takes the primary colour while the others go grey | "next part of the agenda" | dial 2 → 6 |
| **Banner slide-out** (style 2) | a white card that covers half the dial on the title slide slides off the left edge and comes back at the end | the cover opens onto the agenda | dial 1 → 2, 6 → 7 |
| **Card stack** (style 2) | one card per part: the current card leaves through the top (`y = −6.2`), the next was parked below (`y = H + 0.6`) and rises | the next part replaces this one | dial 3 → 6 |
| **Fade-up stagger** (style 2) | after the Morph ends, labels fade in and glide up 4 % of the slide, 250 ms apart, with no click (a slide animation, not Morph: `spec.json` `entrances`) | the parts are introduced one by one | dial 2, ripple-dial 3 |
| **Condense** (style 3) | the ripple's rings shrink onto the dial and fade, while the dial's parts, folded inside the drop, open around it; the drop becomes the hub | the opening turns into the agenda | ripple-dial 2 → 3 |

## Workflow

1. **Story first.** One message per slide; write the beats as a list: which object carries the eye from each slide to the next. If a slide change has no object that carries over, it is a section break: let the badge or the ripple carry it.
2. **Look from Material mode.** Tonal roles from one seed (`material/references/design-foundations.md`), flat surfaces and tonal containers (no gradients, no drop shadows on cards), one shape scale, and one expressive shape, the 9-scallop cookie, used as the ripple's drop and the section badge. Screenshots of the product in rounded frames; never a plate behind them.
3. **Write the deck with names.** Give every object that should move the same `!!name` on both slides (`objectName` in pptxgenjs). Names must be unique within a slide. Build each slide with helpers that take the name, so a slide is a list of positions: `rings(s, cx, cy, sizes)`, `core(s, cx, cy, d, label)`, `shot(s, '!!s-home', file, x, y, w, h)`.
4. **Park what comes next.** On the slide before, put the next slide's objects just off the edge they should arrive from, or tiny and fully transparent where they should grow from (the example parks the next ripple at the badge with `transparency: 100`).
5. **Post-process.** `deck/scripts/harden.py` (unique ids, no dangling content types), then `deck/scripts/morph.py` with a spec of durations, auto-advance and optional `entrances` (fade-up stagger), which also frames pictures named `!!s…` with rounded corners and a hairline. Morph goes in last: harden renumbers ids, Morph pairs by name, so the order is safe.
6. **Check.** `deck/scripts/check_morph.py` fails on bad XML values, duplicate ids, broken parts, a slide without Morph or a duplicate `!!` name, and prints how many objects each slide pairs with the one before (a slide that pairs 0 or 1 is a hard cut: make sure that is meant). `deck/scripts/contact_sheet.py` renders every slide's still frame with LibreOffice. Look at it the way Stage mode looks at a still: crops, parking, nothing important cut.
7. **Preview the motion as a video.** `python3 deck/scripts/morph_video.py deck.pptx out.mp4 spec.json [--hold 1.8] [--width 1920]` reads the `.pptx`, pairs objects by name the way Morph does, tweens position, size, rotation (shortest way round), geometry and colour, fades unpaired objects, plays the `entrances`, and records it with the repo's headless Chrome and ffmpeg. It is a close preview for review and sharing, not PowerPoint itself: text cross-fades where PowerPoint morphs letter by letter.
8. **Play it in PowerPoint** before handing over. Only PowerPoint (365, 2019+) plays Morph; for a true recording use PowerPoint's File › Export › Create a Video, or `deck/scripts/export_video.ps1` (the same through PowerPoint's COM API on Windows).

## Rules that save a rework

- **pptxgenjs mutates option objects:** build a fresh object for every call (a shared shadow once became `Infinity` and PowerPoint asked to repair the file).
- **Text margin is in points**, not inches; to inset a label beside a marker, put the text in its own box.
- **Paint order is the z order.** In a carousel, add the outer cards first and the centre card last on every slide; Morph tweens the z change.
- **Thai and other complex scripts:** no letter spacing; pick a font the presenter's PC has (Leelawadee UI on Windows).
- **No template transplant:** build the deck from a blank presentation; stacking a new style on an old corporate template leaves stale parts that make PowerPoint repair the file.
- **Pictures:** product screenshots at 1× of the size they are shown (a 1440 px screenshot for a full-width card is enough), so the file stays small. A video (`addMedia`) plays on click and does not morph; give it its own slide.
- **Rotation morphs the short way round.** A dial part going from 0° to 270° turns −90°, not +270°; keep every step at 90° or less so the direction never surprises.
- **Same geometry, different rotation:** a block arc's frame is the whole circle, so turning it turns it about the dial's centre. Change only `rotate` between slides; changing `angleRange` instead re-draws the arc.
- **Reduced motion:** a viewer who cannot watch motion still gets every slide as a complete still. Never put information only in the movement.

## Studying someone else's Morph deck

Read the motion, not the artwork. Unzip the `.pptx` and, per slide, list the transition (`p159:morph`, `p14:dur`, `advTm`) and every object's name, geometry, position and size. Objects that keep their names across slides are the moves; objects far outside 0…13.33 × 0…7.5 in. are parked; groups of same-named ovals that change size are ripples. Rebuild those moves in your own look; copy no pictures, logos or text.

## Folder

- `deck/scripts/morph.py`, `harden.py`, `check_morph.py`, `contact_sheet.py`: the post-process and checks (Python 3, Pillow for the sheet).
- `deck/scripts/morph_video.py` + `capture_frames.mjs`: the preview video (Python 3, the repo's headless Chrome, ffmpeg); `export_video.ps1`: the real PowerPoint export on Windows.
- `deck/examples/ripple-showcase/` (style 1): `build.js` (pptxgenjs), `spec.json` (durations), `shots.mjs` (renders the neutral sample screens with the repo's headless Chrome; `... img-dir blue` for the blue set), `img/`, `ripple-showcase.pptx`, `contact-sheet.png`, `README.md`.
- `deck/examples/dial-showcase/` (style 2, blue screens in its `img/`) and `deck/examples/ripple-dial/` (style 3, uses the same screens): `build.js`, `spec.json`, `build.sh`, the `.pptx`, `contact-sheet.png`, `README.md`.
