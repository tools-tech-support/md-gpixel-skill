// Chapter 02 "Dial": a product tour walked with a circular progress dial (see DECK.md). Motion is TRANSFORM:
// surfaces transform, content fades through, and the dial never moves: it transforms in place.
//   1-2  container transform: the hero card collapses into the top app bar; the agenda rows fade in one by one
//   2-3  the first agenda row becomes the content card (list item -> detail)
//   3-6  one notch per part: the wavy arc grows a quarter, the hub shape-morphs and turns 90 degrees in place,
//        the card's content fades through, the stat changes in place, the rail's active pill fades to the part
//   7    the arc closes into a full circle, the hub becomes a circle with a check; the card widens into the summary
module.exports = async function dial({ k, K, IMG }) {
const C = K.SCHEMES.blue;
k.sc = C;
const { W, H } = K;
const L = 0.6, R = W - 0.6;
const RATIO = 735 / 1440;
const IMG_ = IMG.blue;
const PARTS = [
  { t: "Home board", d: "today's steps at a glance", hub: "cookie4", shot: "home.png", ratio: RATIO,
    head: "Home is a bento board", body: "The big tile is the next step; done steps turn grey, later steps keep an outline.",
    chips: ["Bento board", "Status strip"], stat: ["4 steps", "a day, on one board"] },
  { t: "Night theme", d: "same board after dark", hub: "clover4", shot: "home-dark.png", ratio: RATIO,
    head: "Night theme from the same seed", body: "Every colour role flips together, so a night shift gets the same board without glare.",
    chips: ["Dark scheme", "Same layout"], stat: ["2", "themes from one seed"] },
  { t: "Till app", d: "nine keys, one screen", hub: "sunny", shot: "till.png", ratio: 0.75,
    head: "A calmer till", body: "Nine keys on one screen, the total in one place, payment one tap away.",
    chips: ["9 keys", "One total"], stat: ["0.4 s", "to open a sale"] },
  { t: "Rollout", d: "four weeks, every branch", hub: "flower", shot: "store.png", ratio: RATIO,
    head: "Rolled out in four weeks", body: "First branches on 14 March, every branch in April, old screens retired.",
    chips: ["14 March", "April"], stat: ["4 weeks", "to every branch"] },
];
const RAIL = PARTS.map((p, i) => ({ label: ["Home", "Night", "Till", "Launch"][i], icon: ["cookie4", "clover4", "sunny", "flower"][i] }));

// the dial: wavy circular progress around an expressive hub (hub turns 90 degrees per part, like a dial notch)
function dial(s, cx, cy, d, frac, hub, label, turn, o = {}) {
  k.ring(s, "!!prog", cx, cy, d, frac, { lw: o.lw || 8 });
  const hd = d * 0.62;
  k.badgeShape(s, "!!hub", hub, cx, cy, hd, o.fill || C.primary, label, { rot: turn, fs: o.fs || Math.round(hd * 13), color: C.onPrimary });
}
function hero(s, x, lines) { // the hero card; same name as the small top app bar it collapses into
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
const CARD = "!!ag0Bg"; // the first agenda row's surface: it becomes the card and stays the card
function card(s, i) { // M3 filled card: screenshot, headline, supporting text, chips (the content fades through)
  const p = PARTS[i], x = 1.75, y = 1.55, w = 6.85, h = 5.55, ih = 3.2;
  k.box(s, CARD, x, y, w, h, C.cont, { r: K.SHAPE.xl });
  k.crop(s, `!!s-card${i}`, IMG_(p.shot), x + 0.25, y + 0.25, w - 0.5, ih, p.ratio);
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

const DIAL = { cx: 10.95, cy: 3.15, d: 3.3 }; // one place, one size, all the way through
  const COVER = ["Product tour", "Daybook", "2.0", "Four changes, walked one notch at a time.", "Start the tour  →"];
  // 1 cover: the hero card; the dial waits at 0 %
  let s = k.page(C.surface);
  hero(s, 0.35, COVER);
  dial(s, DIAL.cx, DIAL.cy, DIAL.d, 0.02, "cookie4", "", 0);
  k.T(s, "!!cap", "4 parts  ·  one notch each", 9.15, 5.55, 3.6, 0.5, { fontSize: 15, bold: true, color: C.primary, align: "center" });

  // 2 agenda: the hero collapses into the top app bar; the rows fade in one by one; the hub says what is coming
  s = k.page(C.surface, { ms: 1200, entr: { names: PARTS.map((_, i) => ["Bg", "L", "LT", "H", "S"].map((p) => `!!ag${i}${p}`)), stagger_ms: 120, dur_ms: 300, dx: 0, dy: 0, fade_ms: 300 } });
  topBar(s, "Agenda");
  dial(s, DIAL.cx, DIAL.cy, DIAL.d, 0.02, "cookie4", "4 parts", 0, { fs: 20 });
  PARTS.forEach((p, i) => k.listItem(s, `!!ag${i}`, 0.6, 1.6 + i * 1.3, 8.0, p.t, p.d,
    { card: "FFFFFF", shape: RAIL[i].icon, n: String(i + 1), h: 1.1 }));

  // 3-6 one part per slide: the first row's surface is the card; its content fades through part by part
  for (let i = 0; i < 4; i++) {
    s = k.page(C.surface, i === 0 ? { ms: 1200 } : {});
    topBar(s, `Part ${i + 1} of 4  ·  ${PARTS[i].t}`);
    k.rail(s, 0.3, 1.75, RAIL, i, { gap: 1.25 });
    card(s, i);
    dial(s, DIAL.cx, DIAL.cy, DIAL.d, (i + 1) / 4, PARTS[i].hub, `0${i + 1}`, 90 * (i + 1), { fs: 26 });
    stat(s, i);
  }

  // 7 done: the arc closes, the hub becomes a circle with a check; the card widens into the summary
  s = k.page(C.surface, { ms: 1200 });
  topBar(s, "Four parts done");
  k.box(s, CARD, 0.6, 1.55, 8.25, 5.55, C.cont, { r: K.SHAPE.xl });
  k.T(s, "!!sumH", "Everything in this update", 1.0, 1.95, 7, 0.5, { fontSize: 20, bold: true });
  PARTS.forEach((p, i) => {
    k.chip(s, `!!done${i}`, p.t, 1.0, 2.75 + i * 0.85, { selected: true, w: 3.4, h: 0.56, fs: 15 });
    k.T(s, `!!doneS${i}`, p.d, 4.65, 2.75 + i * 0.85, 3.7, 0.56, { fontSize: 13.5, color: C.onVar, valign: "middle" });
  });
  dial(s, DIAL.cx, DIAL.cy, DIAL.d, 1, "circle", "✓", 0, { fs: 56 });
  k.box(s, "!!stat", 9.15, 5.35, 3.6, 1.5, "FFFFFF", { r: K.SHAPE.xl, line: C.outVar });
  k.T(s, "!!statV", "4 / 4", 9.45, 5.48, 3.1, 0.75, { fontSize: 34, bold: true, color: C.primary, valign: "middle" });
  k.T(s, "!!statL", "parts done", 9.45, 6.2, 3.1, 0.45, { fontSize: 13, color: C.onVar });

  return s;
};
