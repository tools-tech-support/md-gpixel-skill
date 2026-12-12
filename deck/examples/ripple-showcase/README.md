# Ripple (Deck example, style 1)

An 11-slide product update for a made-up app ("Daybook") in Material You, moving with PowerPoint Morph. Open
[`ripple-showcase.pptx`](ripple-showcase.pptx) in PowerPoint (Microsoft 365 or 2019+) and start the slide show:
slide 1 moves on by itself, the rest advance on click. Guide: [`DECK.md`](../../../DECK.md); every object comes from
the kit [`deck/lib/m3deck.cjs`](../../lib/m3deck.cjs).

| Slides | Move | Material pattern |
| --- | --- | --- |
| 1 → 2 → 3 | a FAB is pressed: its ripple floods the slide, it extends into "Product update", then grows into the hero container; the cookie "character" steps out of it | state layer, container transform |
| 3 → 4 | the hero becomes the screenshot frame; the character shape-morphs into a clover badge; the word strip runs off left | container transform, shape morph |
| 4 → 5 | the frame zooms past the edges; the numbered badges hop from the list onto the screen | container transform, badges |
| 5 → 6 → 7 | the frame becomes the carousel track; the multi-browse carousel moves one item while the tab indicator slides; a phone glides in; a snackbar rises | carousel, tabs, snackbar |
| 7 → 8 → 9 | a full-colour blue chapter: the character becomes a sunny shape "Till", KPI cards and a wavy progress; then the cards leave up and the two screens rise | dynamic colour, shared axis, progress |
| 9 → 10 → 11 | the badges come back on a dashed timeline; everything gathers into the FAB it came from | badges, container transform |

Screens: `img/` (green), made up by `shots.mjs`; the till chapter uses the blue set in `../dial-showcase/img`.

## Build

```sh
# screens (repo root, needs `npm ci` there and a Chrome; CHROME_PATH may point at Chromium)
node deck/examples/ripple-showcase/shots.mjs                                      # green set -> img/
node deck/examples/ripple-showcase/shots.mjs deck/examples/dial-showcase/img blue  # blue set
# deck (this folder)
npm install
bash build.sh        # build.js -> harden.py -> morph.py (spec.json) -> check_morph.py -> contact-sheet.png
python3 ../../scripts/morph_video.py ripple-showcase.pptx ripple.mp4 spec.json --width 1920   # preview video
```

`contact-sheet.png` is LibreOffice's still of each slide (LibreOffice has no Morph, it shows a fade).
