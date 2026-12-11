# Ripple + Dial (Deck example, style 3)

Both motion styles in one 10-slide deck, on the same made-up app as the other examples. Open
[`ripple-dial.pptx`](ripple-dial.pptx) in PowerPoint (Microsoft 365 or 2019+) and start the slide show: slide 1
moves on by itself, the rest advance on click. The guide is [`DECK.md`](../../../DECK.md).

| Slides | Move | From |
| --- | --- | --- |
| 1 → 2 | a drop opens into rings; the dial's four parts wait, folded, inside the drop | Ripple |
| 2 → 3 | the rings condense onto the dial and fade; the parts open around the drop, which becomes the hub; labels fade up | both |
| 3 → 4 | the dial moves right and turns part 1 under the pointer; the first card rises | Dial |
| 4 → 5 | the dial shrinks into the section badge; the card's picture zooms past the edges; numbered markers land on it | Ripple |
| 5 → 6 → 7 → 8 | the dial comes back and turns one notch per section; cards leave up, new cards rise | Dial |
| 8 → 9 → 10 | the rings open again around "Thank you" while the parts fold into the drop, then everything folds back to the first drop | Ripple |

The screens are shared with [`dial-showcase`](../dial-showcase) (`img/` there).

## Build

```sh
npm install
bash build.sh        # build.js -> harden.py -> morph.py (spec.json) -> check_morph.py -> contact-sheet.png
python3 ../../scripts/morph_video.py ripple-dial.pptx ripple-dial.mp4 spec.json --width 1920   # preview video
```
