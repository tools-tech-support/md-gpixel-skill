// Style 2 "Dial", Material You: an 8-slide product tour walked with a circular progress dial (see DECK.md).
// Every object is a Material component or an M3 Expressive shape (deck/lib/m3deck.cjs). The moves:
//   1-2  container transform: the hero card collapses into the top app bar; the dial (wavy circular progress
//        around an expressive hub) comes out from behind it; the agenda list rows fade up one by one
//   3-6  one notch per part: the progress arc grows a quarter, the hub shape-morphs and turns 90 degrees
//        (cookie -> clover -> sunny -> flower), the navigation rail's indicator slides to the part,
//        the content card leaves upward while the next rises (shared axis Y), the stat card changes in place
//   7    the arc closes into a full circle, the hub becomes a circle with a check; done chips fill in
//   8    the top app bar grows back into the hero card (the end mirrors the start)
// Build: npm install && bash build.sh   (pptxgenjs -> harden.py -> morph.py -> check_morph.py)
const path = require("path");
const pptxgen = require("pptxgenjs");
const K = require("../../lib/m3deck.cjs");

const OUT = process.argv[2] || path.join(__dirname, "dial-showcase-raw.pptx");
const IMG = (f) => path.join(__dirname, "img", f);
const C = K.SCHEMES.blue;
const { W, H } = K;
const L = 0.6, R = W - 0.6;
const RATIO = 735 / 1440;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: "Segoe UI", bodyFontFace: "Segoe UI" };
pres.title = "Daybook 2.0 · product tour (MD-GPixel Morph example: Dial)";
pres.author = "MD-GPixel";
const k = K.kit(pres, { scheme: C });

const PARTS = [
  { t: "Home board", d: "today's steps at a glance", hub: "cookie4", shot: "home.png", ratio: RATIO,
    head: "Home is a bento board", body: "The big tile is the next step; done steps turn grey, later steps keep an outline.",
    chips: ["Bento board", "Status strip"], stat: ["4", "steps a day, one board"] },
  { t: "Night theme", d: "same board after dark", hub: "clover4", shot: "home-dark.png", ratio: RATIO,
    head: "Night theme from the same seed", body: "Every colour role flips together, so a night shift gets the same board without glare.",
    chips: ["Dark scheme", "Same layout"], stat: ["2", "themes from one seed"] },
  { t: "Till app", d: "nine keys, one screen", hub: "sunny", shot: "till.png", ratio: 0.75,
    head: "A calmer till", body: "Nine keys on one screen, the total in one place, payment one tap away.",
    chips: ["9 keys", "One total"], stat: ["0.4 s", "to open a sale"] },
  { t: "Rollout", d: "four weeks, every branch", hub: "flower", shot: "store.png", ratio: RATIO,
    head: "Rolled out in four weeks", body: "First branches on 14 March, every branch in April, old screens retired.",
    chips: ["14 March", "April"], stat: ["4", "weeks to every branch"] },
];
const RAIL = PARTS.map((p, i) => ({ label: p.t, icon: ["cookie4", "clover4", "sunny", "flower"][i] }));

// the dial: wavy circular progress around an expressive hub (hub turns 90 degrees per part, like a dial notch)
function dial(s, cx, cy, d, frac, hub, label, turn, o = {}) {
  k.ring(s, "!!prog", cx, cy, d, frac, { lw: o.lw || 8 });
  const hd = d * 0.62;
  k.badgeShape(s, "!!hub", hub, cx, cy, hd, o.fill || C.primary, label, { rot: turn, fs: o.fs || Math.round(hd * 13), color: C.onPrimary });
}
function hero(s, x, lines) { // the large top app bar / hero card; same name as the small bar it collapses into
  k.box(s, "!!bar", x, 0.35, 8.3, H - 0.7, C.pc, { r: K.SHAPE.xxl });
  k.T(s, "!!barO", lines[0], x + 0.75, 1.15, 6.8, 0.42, { fontSize: 16, bold: true, color: C.primary });
  k.display(s, "!!barT", [[lines[1] + "\n", 0], [lines[2], 1]], x + 0.75, 1.65, 7.0, 2.3, { fs: 58, color: C.onPc });
  k.T(s, "!!barS", lines[3], x + 0.75, 4.15, 6.4, 0.9, { fontSize: 17, color: C.onPc });
  k.fab(s, "!!cta", x + 0.75, 5.45, 3.1, 0.82, lines[4], { fill: C.primary, color: C.onPrimary, fs: 16 });
}
function topBar(s, title) { // small top app bar: the hero card, collapsed
  k.box(s, "!!bar", 0.35, 0.3, W - 0.7, 0.9, C.pc, { r: 0.45 });
  k.T(s, "!!barT", title, 1.6, 0.3, 8, 0.9, { valign: "middle", fontSize: 20, bold: true, color: C.onPc });
}
function card(s, i, y) { // M3 filled card: screenshot, headline, supporting text, chips
  const p = PARTS[i], x = 1.75, w = 6.85, h = 5.55, ih = 3.2;
  k.box(s, `!!card${i}`, x, y, w, h, C.cont, { r: K.SHAPE.xl });
  k.crop(s, `!!s-card${i}`, IMG(p.shot), x + 0.25, y + 0.25, w - 0.5, ih, p.ratio);
  k.T(s, `!!ch${i}`, p.head, x + 0.35, y + ih + 0.45, w - 0.7, 0.45, { fontSize: 20, bold: true });
  k.T(s, `!!cb${i}`, p.body, x + 0.35, y + ih + 0.92, w - 0.7, 0.6, { fontSize: 13.5, color: C.onVar });
  let cx = x + 0.35;
  p.chips.forEach((c, j) => { cx += k.chip(s, `!!cc${i}${j}`, c, cx, y + ih + 1.62, { selected: j === 0 }) + 0.12; });
}
function stat(s, i) { // outlined card whose number and label change in place
  k.box(s, "!!stat", 9.15, 5.35, 3.6, 1.5, "FFFFFF", { r: K.SHAPE.xl, line: C.outVar });
  k.T(s, "!!statV", PARTS[i].stat[0], 9.45, 5.48, 3.1, 0.75, { fontSize: 34, bold: true, color: C.primary, valign: "middle" });
  k.T(s, "!!statL", PARTS[i].stat[1], 9.45, 6.2, 3.1, 0.45, { fontSize: 13, color: C.onVar });
}

function build() {
  const COVER = ["Product tour", "Daybook", "2.0", "Four changes, walked one notch at a time.", "Start the tour  →"];
  // 1 cover: the hero card; the dial waits behind it at 0 %
  let s = k.page();
  dial(s, 10.2, 3.75, 6.2, 0.02, "cookie4", "", 0);
  hero(s, 0.35, COVER);

  // 2 agenda: the hero collapses into the top app bar; the dial comes forward; the list fades up row by row
  s = k.page();
  topBar(s, "Product tour");
  dial(s, 3.6, 4.25, 4.3, 0.02, "cookie4", "4 parts", 0, { fs: 20 });
  PARTS.forEach((p, i) => k.listItem(s, `!!ag${i}`, 6.6, 1.75 + i * 1.28, 6.13, p.t, p.d,
    { card: "FFFFFF", shape: RAIL[i].icon, n: String(i + 1), h: 1.08 }));

  // 3-6 one part per slide
  for (let i = 0; i < 4; i++) {
    s = k.page();
    topBar(s, `Part ${i + 1} of 4  ·  ${PARTS[i].t}`);
    k.rail(s, 0.3, 1.75, RAIL, i, { gap: 1.25 });
    if (i > 0) card(s, i - 1, -6.3);       // the old card leaves upward
    card(s, i, 1.55);
    if (i < 3) card(s, i + 1, H + 0.6);    // the next one waits below
    dial(s, 10.95, 3.15, 3.3, (i + 1) / 4, PARTS[i].hub, `0${i + 1}`, 90 * (i + 1), { fs: 26 });
    stat(s, i);
  }

  // 7 done: the arc closes, the hub becomes a circle with a check, four done chips
  s = k.page();
  topBar(s, "Four parts done");
  k.rail(s, 0.3, 1.75, RAIL, -1, { gap: 1.25 });
  card(s, 3, -6.3);
  dial(s, 5.0, 4.15, 4.4, 1, "circle", "✓", 0, { fs: 56 });
  PARTS.forEach((p, i) => k.chip(s, `!!done${i}`, p.t, 8.3, 2.3 + i * 0.85, { selected: true, w: 3.6, h: 0.56, fs: 15 }));

  // 8 close: the top app bar grows back into the hero card
  s = k.page();
  dial(s, 10.2, 3.75, 6.2, 1, "cookie4", "", 0);
  hero(s, 0.35, ["Thank you", "Any", "questions?", "Daybook 2.0 · out on 14 March.", "Try the preview  →"]);

  return pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));
}
build().catch((e) => { console.error(e); process.exit(1); });
