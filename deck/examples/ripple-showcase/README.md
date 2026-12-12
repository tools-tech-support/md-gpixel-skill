# Ripple (Deck example, style 1)

An 11-slide product update for a made-up app ("Daybook") in Material You, moving with PowerPoint Morph. Open
[`ripple-showcase.pptx`](ripple-showcase.pptx) in PowerPoint (Microsoft 365 or 2019+) and start the slide show:
slide 1 moves on by itself, the rest advance on click. Every slide change is a transform: a surface keeps its place in the story and changes its bounds, corners and colour; text and pictures never travel, they fade out and the new ones fade in (fade through). Guide: [`DECK.md`](../../../DECK.md); every object comes from
the kit [`deck/lib/m3deck.cjs`](../../lib/m3deck.cjs).

| Slides | Transform | Material pattern |
| --- | --- | --- |
| 1 → 2 → 3 | a FAB is pressed: its state layer grows from the press point and fades; the FAB extends into "Product update", then becomes the hero surface | state layer, container transform |
| 3 → 4 | the hero surface becomes the screenshot frame; the section badge stays where it is and morphs cookie → clover; the old text fades out, the new fades in | container transform, shape morph, fade through |
| 4 → 5 | the frame becomes a taller detail panel holding a close-up of the screen, with numbered badges | container transform |
| 5 → 6 → 7 | the panel becomes the carousel track; the screens fade in; the track narrows and the phone's frame fades in as a new surface; the night screens fade through | container transform, fade through |
| 7 → 8 → 9 | the track becomes a full-colour blue section surface (clover → sunny), then the left screen frame while the KPI card becomes the right one; the wavy progress grows from its left end | dynamic colour, container transform, progress |
| 9 → 10 → 11 | the left frame becomes the "Questions?" FAB (sunny → cookie), then closes back into the round FAB it came from | container transform, shape morph |

Screens: `img/` (green), made up by `shots.mjs`; the till chapter uses the blue set in `../dial-showcase/img`.

## Build

```sh
# screens (repo root, needs `npm ci` there and a Chrome; CHROME_PATH may point at Chromium)
node deck/examples/ripple-showcase/shots.mjs                                      # green set -> img/
node deck/examples/ripple-showcase/shots.mjs deck/examples/dial-showcase/img blue  # blue set
python3 -c "from PIL import Image; Image.open('deck/examples/ripple-showcase/img/home.png').crop((0,0,800,659)).resize((1600,1318),Image.LANCZOS).save('deck/examples/ripple-showcase/img/home-detail.png')"  # close-up for slide 5
# deck (this folder)
npm install
bash build.sh        # build.js -> harden.py -> morph.py (spec.json) -> check_morph.py -> contact-sheet.png
python3 ../../scripts/morph_video.py ripple-showcase.pptx ripple.mp4 spec.json --width 1920   # preview video
```

`contact-sheet.png` is LibreOffice's still of each slide (LibreOffice has no Morph, it shows a fade).
