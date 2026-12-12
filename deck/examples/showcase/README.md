# The Morph showcase (Deck example)

One 33-slide PowerPoint deck that holds every deck style of this reference, about a made-up app ("Daybook").
Open [`showcase.pptx`](showcase.pptx) in PowerPoint (Microsoft 365 or 2019+) and start the slide show: slide 1
moves on by itself, the rest advance on click. Guide: [`DECK.md`](../../../DECK.md); every object comes from the kit
[`deck/lib/m3deck.cjs`](../../lib/m3deck.cjs).

| Slides | Part | What transforms |
| --- | --- | --- |
| 1-3 | Opening | a drop; its tonal rings ripple open around "Material Morph", then flood the slide while the hero surface grows out of the drop |
| 4-6 | The album | the hero becomes the stage of an M3 carousel; five screens rise into their slots, turn one slot, then two back the other way |
| 7 | Chapter 01 | the ripple returns around "01" |
| 8-13 | Ripple | a pressed FAB extends, becomes the hero, the screenshot frame, a detail panel, then a full-colour section; the badge shape-morphs in place |
| 14 | Chapter 02 | the ripple around "02" |
| 15-21 | Dial | the hero card becomes the top app bar; the agenda's first row becomes the card; the dial fills a quarter per part, its hub morphs |
| 22 | Chapter 03 | the ripple around "03" |
| 23-27 | Harmony | a bento of tonal tiles; tile 1 becomes the chapter's stage, takes the next chapter's colour, then folds back into the bento |
| 28 | Chapter 04 | the ripple around "04" |
| 29-32 | Micro | the twenty micro-transitions of [`motion/micro/`](../../../motion/micro), ten cards per slide, before → after |
| 33 | Close | the rings open once more around "Thank you" |

Motion is transform everywhere (surfaces transform, content fades through). The only objects that travel are named
`!!mv-`: the album's screens and indicator, and the micro-transitions whose Material spec moves them.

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
