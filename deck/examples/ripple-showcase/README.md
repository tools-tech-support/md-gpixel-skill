# Ripple showcase (Deck example)

A 13-slide product-update deck for a made-up app ("Daybook") that moves with PowerPoint Morph. Open
[`ripple-showcase.pptx`](ripple-showcase.pptx) in PowerPoint (Microsoft 365 or 2019+) and start the slide show: slide 1
moves on by itself, the rest advance on click. The guide is [`DECK.md`](../../../DECK.md).

| Slides | Move |
| --- | --- |
| 1 → 2 → 3 | ripple opens from a drop, then floods the slide; the statement card and screenshot glide in from the right |
| 3 → 4 | the drop shrinks into the section badge; "before" rises from below; "after" lands beside it |
| 4 → 5 → 6 → 7 | zoom past the edge; numbered markers hop from the list onto the picture, onto the menu, then into a list |
| 8 → 9 | five screens rise as a carousel, then turn two slots to the night theme while a phone glides in |
| 9 → 10 → 11 | the ripple returns around the badge for section two, then washes out as two screens rise |
| 12 → 13 | the rings gather around "Next", then fold back into the drop the deck began with |

All screens are made up (`shots.mjs`, rendered from HTML), in the Pixel-green look of the skill's samples
(`examples/gpixel-m3-demo/m3-look.css`). No real product, brand or data.

## Build

```sh
# screens (repo root, needs `npm ci` there and a Chrome; CHROME_PATH may point at Chromium)
node deck/examples/ripple-showcase/shots.mjs
# deck (this folder)
npm install
bash build.sh        # build.js -> harden.py -> morph.py (spec.json) -> check_morph.py -> contact-sheet.png
```

`contact-sheet.png` is LibreOffice's still of each slide (LibreOffice has no Morph, it shows a fade).
