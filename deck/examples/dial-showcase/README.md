# Dial (Deck example, style 2)

An 8-slide product tour for the same made-up app, walked with a Material circular progress "dial". Open
[`dial-showcase.pptx`](dial-showcase.pptx) in PowerPoint (Microsoft 365 or 2019+); every slide advances on click,
and on slide 2 the agenda rows fade in by themselves after the Morph. Guide: [`DECK.md`](../../../DECK.md).

| Slides | Transform | Material pattern |
| --- | --- | --- |
| 1 → 2 | the hero card collapses into the top app bar; the dial stays where it is; the four agenda rows fade in one by one | container transform, entrance stagger |
| 2 → 3 | the first agenda row's surface becomes the content card; the other rows fade out | container transform |
| 3 → 4 → 6 | per part: the wavy arc gains a quarter, the hub shape-morphs (cookie, clover, sunny, flower) in place, the rail indicator of the new item fades in; the card stays and its content fades through | progress, shape morph, navigation rail, fade through |
| 6 → 7 | the arc closes into a full circle; the hub becomes a circle with a check; the card widens into the summary with done chips | progress, container transform, chips |
| 7 → 8 | the top app bar grows back into the hero card | container transform |

The motion idea comes from a Morph template with a turning wheel, a cover banner and a card stack; each became a
Material pattern (circular progress, top app bar, shared axis), with Material objects only. Screens: `img/`, the
ripple example's made-up screens rendered in blue (`shots.mjs ... blue`).

## Build

```sh
npm install
bash build.sh        # build.js -> harden.py -> morph.py (spec.json) -> check_morph.py -> contact-sheet.png
python3 ../../scripts/morph_video.py dial-showcase.pptx dial.mp4 spec.json --width 1920   # preview video
```
