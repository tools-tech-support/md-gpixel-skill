# Harmony (Deck example, style 3)

One Material motion language that harmonises three sources: the two earlier styles, two reference websites (a
bento of numbered tiles where the chosen tile expands; full-colour chapters, a curtain, a dashed path) and Material
You itself. 8 slides on the same made-up app. Open [`harmony.pptx`](harmony.pptx) in PowerPoint (Microsoft 365 or
2019+); the tiles of slide 1 fade up by themselves. Guide: [`DECK.md`](../../../DECK.md).

| Slides | Move | Material pattern |
| --- | --- | --- |
| 1 | a dark hero tile and four section tiles, each in its own tonal scheme with a big number on an expressive shape, fade up one by one | bento, entrance stagger |
| 1 → 2 | a press ripples tile 1, which expands while the others shrink into a strip and the hero slides away like a curtain; the tile's shape becomes the badge inside a progress dial | state layer, container transform |
| 2 → 3 | the tile goes full-bleed, its screen zooms past the edges, the numbered badges hop onto it | container transform, badges |
| 3 → 4 → 6 | the next tile expands from the strip while the last folds into it; the scene takes the chapter's colour; the dial gains a quarter; the highlight and text change in place; a dashed timeline for the rollout | container transform, dynamic colour, progress |
| 6 → 7 | every tile folds back into the bento, marked done; the hero returns with a full wavy progress | container transform, chips |
| 7 → 8 | the tiles gather into one FAB and its ripple opens once more | container transform, state layer |

Screens come from `../ripple-showcase/img` (green) and `../dial-showcase/img` (blue).

## Build

```sh
npm install
bash build.sh        # build.js -> harden.py -> morph.py (spec.json) -> check_morph.py -> contact-sheet.png
python3 ../../scripts/morph_video.py harmony.pptx harmony.mp4 spec.json --width 1920   # preview video
```
