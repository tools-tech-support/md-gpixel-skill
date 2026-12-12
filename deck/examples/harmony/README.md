# Harmony (Deck example, style 3)

One Material motion language that harmonises three sources: the two earlier styles, two reference websites (a
bento of numbered tiles where the chosen tile expands; full-colour chapters, a dashed path) and Material
You itself. 8 slides on the same made-up app. Open [`harmony.pptx`](harmony.pptx) in PowerPoint (Microsoft 365 or
2019+); the tiles of slide 1 fade in by themselves. Guide: [`DECK.md`](../../../DECK.md).

| Slides | Transform | Material pattern |
| --- | --- | --- |
| 1 | a dark hero tile and four section tiles, each in its own tonal scheme with a big number on an expressive shape, fade in one by one | bento, entrance stagger |
| 1 → 2 | a press ripples tile 1, which becomes the stage of chapter 1; the other tiles fade out, the chapter's content fades in; the rail of shapes and the dial live on the stage | state layer, container transform, fade through |
| 2 → 3 | the frame on the stage becomes a large frame with a close-up of the screen and numbered badges | container transform |
| 3 → 4 → 6 | the stage takes the next chapter's colour; the frame returns to chapter size; the dial gains a quarter and its hub changes number; the text fades through; a dashed path for the rollout | dynamic colour, container transform, progress, fade through |
| 6 → 7 | the stage folds back into tile 1; the other tiles and the hero fade back in, each tile marked done | container transform |
| 7 → 8 | the hero tile becomes one "Thank you" FAB and its ripple opens once more | container transform, state layer |

Screens come from `../ripple-showcase/img` (green) and `../dial-showcase/img` (blue).

## Build

```sh
npm install
bash build.sh        # build.js -> harden.py -> morph.py (spec.json) -> check_morph.py -> contact-sheet.png
python3 ../../scripts/morph_video.py harmony.pptx harmony.mp4 spec.json --width 1920   # preview video
```
