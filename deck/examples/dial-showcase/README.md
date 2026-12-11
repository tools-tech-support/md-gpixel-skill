# Dial showcase (Deck example, style 2)

A 7-slide product tour for a made-up app ("Daybook") that turns a four-part dial with PowerPoint Morph. Open
[`dial-showcase.pptx`](dial-showcase.pptx) in PowerPoint (Microsoft 365 or 2019+) and start the slide show; every
slide advances on click, and on slide 2 the four agenda labels fade up by themselves after the Morph. The guide is
[`DECK.md`](../../../DECK.md).

| Slides | Move |
| --- | --- |
| 1 → 2 | the banner slides off the left edge; the dial, half hidden behind it, turns one notch and settles in the middle |
| 2 | after the Morph, the four labels fade up one after another (250 ms apart, `spec.json` `entrances`) |
| 2 → 3 | the dial moves right and turns part 1 under the pointer; part 1 keeps the colour, the others go grey; the first card rises |
| 3 → 4 → 5 → 6 | the dial turns −90° per section, the hub number and title change in place, the old card leaves through the top, the next one rises from below |
| 6 → 7 | the banner glides back from the left over the dial, which lights up whole: the end mirrors the start |

The motion idea comes from a "steel blue" Morph template (a dial of pie quarters, a banner, a card stack); the
deck redraws it in the MD-GPixel look: block arcs with a gap, Material blue roles (seed `0061A4`, teal tertiary),
flat tonal surfaces. The screens are the ripple example's made-up screens rendered in blue:
`node deck/examples/ripple-showcase/shots.mjs deck/examples/dial-showcase/img blue` (repo root).

## Build

```sh
npm install
bash build.sh        # build.js -> harden.py -> morph.py (spec.json) -> check_morph.py -> contact-sheet.png
python3 ../../scripts/morph_video.py dial-showcase.pptx dial.mp4 spec.json --width 1920   # preview video
```
