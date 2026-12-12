# The Morph showcase (Deck example)

One 19-slide PowerPoint deck that tells one story (the launch talk of a made-up app, "Daybook 2.0") and uses every
motion of this reference on real slide content: the first style's ripple and album carousel, the Material motion
patterns and all twenty micro-transitions of [`motion/micro/`](../../../motion/micro). Open
[`showcase.pptx`](showcase.pptx) in PowerPoint (Microsoft 365 or 2019+) and start the slide show: slide 1 moves on by
itself, the rest advance on click. Guide: [`DECK.md`](../../../DECK.md); every object comes from the kit
[`deck/lib/m3deck.cjs`](../../lib/m3deck.cjs).

**The note under every slide** names what plays as that slide arrives: *Concept* (the story beat), *Material* (the
motion patterns and components) and *Micro* (the micro-transitions, by number). Slide 19 is the index: each
micro-transition and pattern with the slides that use it. `build.js` writes the notes and fails if any of the twenty
is left out.

| Slides | Beat | Material | Micro |
| --- | --- | --- | --- |
| 1 | a drop | state layer | |
| 2 | the rings ripple open, the title rises inside the drop | shape morph, shared axis Y | 13 |
| 3 | the hero grows out of the drop; the day's number | container transform, fade through | 02 |
| 4 | agenda: the hero becomes the top app bar | container transform, shared axis Y, list | 08 |
| 5 | the agenda card becomes the album's stage; it waits | container transform, M3 carousel, skeleton | |
| 6 | the screens arrive | fade through, M3 carousel | 12, 14 |
| 7 | night theme: the carousel turns one slot | M3 carousel, shape morph | 03, 06 |
| 8 | it turns two back; the audience reacts | M3 carousel, state layer | 19, 18 |
| 9 | chapter 01: the ripple returns | shape morph, dynamic colour, FAB | |
| 10 | the FAB's menu | FAB menu, state layer | 05 |
| 11 | the FAB becomes the home screen's frame | container transform, badge, checkbox | |
| 12 | the frame becomes the detail panel | container transform, shape morph, checkbox | 01, 20 |
| 13 | chapter 02 in its own colour | container transform, dynamic colour, text field | |
| 14 | taking a payment: clear, choose, correct | text field, menu, error colour, progress | 11, 16, 10 |
| 15 | paid | progress → check, snackbar | 07, 04, 17 |
| 16 | wrap-up as a bento | container transform, bento, wavy progress, chips | |
| 17 | the last tile becomes "What's next" | container transform, shape morph, dynamic colour, FAB | 09, 15 |
| 18 | close: the rings open around "Thank you" | shape morph | |
| 19 | index | | |

Motion is transform everywhere (surfaces transform, content fades through). The only objects that travel are named
`!!mv-`: the album's screens and indicator, the avatars, the FAB menu's actions, the confetti, the roadmap stack and
the search field's floating label.

## Build

```sh
# screens (repo root, needs `npm ci` there and a Chrome; CHROME_PATH may point at Chromium)
node deck/examples/showcase/shots.mjs                                   # green set -> img/green
node deck/examples/showcase/shots.mjs deck/examples/showcase/img/blue blue
python3 -c "from PIL import Image; Image.open('deck/examples/showcase/img/green/home.png').crop((0,0,800,659)).resize((1600,1318),Image.LANCZOS).save('deck/examples/showcase/img/green/home-detail.png')"
# deck (this folder)
npm install
bash build.sh        # build.js (+ spec.json) -> harden.py -> morph.py -> check_morph.py -> contact-sheet.png
python3 ../../scripts/morph_video.py showcase.pptx showcase.mp4 spec.json --width 1920   # preview video
```

`contact-sheet.png` is LibreOffice's still of each slide (LibreOffice has no Morph, it shows a fade).
