// The Material Morph showcase: ONE PowerPoint deck that holds every style of this reference (see DECK.md).
// It starts from the first style (a drop whose tonal rings ripple open, an album carousel of screens that turns
// one way and back), and the ripple returns to open each chapter:
//   opening   1-3   a drop; its rings ripple open around the title; the hero surface grows out of the drop
//   album     4-6   the hero becomes the carousel's stage; five screens turn one slot, then two back (M3 carousel)
//   01 Ripple       one surface carries the talk: FAB -> extended FAB -> hero -> frame -> detail -> section
//   02 Dial         a circular progress dial walks four parts; the first agenda row becomes the card
//   03 Harmony      a bento of tonal tiles; a tile becomes the stage of its chapter, then folds back
//   04 Micro        the twenty micro-transitions of motion/micro/, ten cards per slide, before -> after
//   close           the rings gather around one last drop
// Every object is a Material component or an M3 Expressive shape (deck/lib/m3deck.cjs). Motion is TRANSFORM
// (surfaces transform, content fades through); the only things that travel are named "!!mv-": the carousel's
// screens and indicator, and the few micro-transitions whose Material spec moves them.
// Build: npm install && bash build.sh   (build.js writes the raw deck and spec.json; then harden -> morph -> check)
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const K = require("../../lib/m3deck.cjs");

const OUT = process.argv[2] || path.join(__dirname, "showcase-raw.pptx");
const SPEC_OUT = process.argv[3] || path.join(__dirname, "spec.json");
const IMG = { green: (f) => path.join(__dirname, "img", "green", f), blue: (f) => path.join(__dirname, "img", "blue", f) };
const SC = K.SCHEMES, B = SC.blue;
const { W, H } = K;
const CX = W / 2, CY = H / 2, L = 0.6, R = W - 0.6;
const RATIO = 735 / 1440;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: "Segoe UI", bodyFontFace: "Segoe UI" };
pres.title = "Material Morph showcase: one deck, every style (Material design reference)";
pres.author = "Material design reference";
const k = K.kit(pres, { scheme: B });

// slide counter + spec: every k.page(bg, { ms, auto_ms, entr, shake }) records its own transition settings
const SPEC = { default_ms: 1100, slides: {}, entrances: {}, shakes: {}, transform: { fade_ms: 300, stagger_ms: 30, max_stagger_ms: 240 },
  round_prefix: ["!!s-", "!!mv-s-"], round_adj: 6000, round_caps: ["!!prog", "!!dial", "!!u7"], outline: "" };
let N = 0;
const page0 = k.page;
k.page = (bg, o = {}) => {
  N += 1;
  const s = page0(bg);
  const t = {};
  if (o.ms) t.ms = o.ms;
  if (o.auto_ms) t.auto_ms = o.auto_ms;
  if (Object.keys(t).length) SPEC.slides[N] = t;
  if (o.entr) SPEC.entrances[N] = o.entr;
  if (o.shake) SPEC.shakes[N] = o.shake;
  return s;
};

// ---------- the first style's ripple: five tonal rings and a dashed ring around an expressive drop ----------
function rings(s, cx, cy, ds, o = {}) {
  const sc = k.sc, fills = [sc.low, sc.cont, sc.high, sc.pc, "FFFFFF"];
  ds.forEach((d, i) => s.addShape(pres.shapes.OVAL, { objectName: `!!ring${i + 1}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d,
    fill: { color: fills[i], transparency: o.tr === undefined ? 0 : o.tr }, line: { type: "none" } }));
  const dd = o.dash === undefined ? ds[4] * 0.86 : o.dash;
  s.addShape(pres.shapes.OVAL, { objectName: "!!ringD", x: cx - dd / 2, y: cy - dd / 2, w: dd, h: dd, fill: { type: "none" },
    line: { color: sc.tertiary, width: 2.25, dashType: "dash", transparency: o.tr === undefined ? 0 : o.tr } });
}
const DOT = [0.34, 0.34, 0.34, 0.34, 0.34];
// the drop and rings as an invisible dot: on the slide before a ripple, so the ripple grows out of one point in place
function seed(s, cx, cy) {
  rings(s, cx, cy, DOT, { tr: 100, dash: 0.34 });
  k.shape(s, "!!core", "cookie9", cx - 0.17, cy - 0.17, 0.34, 0.34, k.sc.primary, { tr: 100 });
}
const core = (s, cx, cy, d, label, fs) => k.badgeShape(s, "!!core", "cookie9", cx, cy, d, k.sc.primary, label, { fs });

// chapter opener: the ripple returns at the left, the chapter's name at the right
const XC = 2.75;
function chapter(num, name, sub, moves, sc) {
  k.sc = sc;
  const s = k.page(sc.surface, { ms: 1200 });
  rings(s, XC, CY, [10.2, 8.5, 6.9, 5.4, 4.2]);
  core(s, XC, CY, 3.2, [{ text: num, options: { fontSize: 60, bold: true, breakLine: true } }, { text: "of 04", options: { fontSize: 16 } }]);
  k.T(s, "!!dvO", `Chapter ${num}`, 6.6, 1.55, 6, 0.45, { fontSize: 16, bold: true, color: sc.primary });
  k.T(s, "!!dvT", name, 6.6, 2.0, 6.2, 1.1, { fontSize: 54, bold: true, valign: "middle" });
  k.T(s, "!!dvS", sub, 6.6, 3.2, 6.0, 0.95, { fontSize: 17, color: sc.onVar });
  let x = 6.6, y = 4.45;
  moves.forEach((m, j) => { // chips wrap to a second row before the margin
    const w = 0.3 + m.length * 13 * 0.0105 + (j === 0 ? 0.28 : 0);
    if (x + w > R) { x = 6.6; y += 0.56; }
    x += k.chip(s, `!!dvc${j}`, m, x, y, { selected: j === 0 }) + 0.14;
  });
  return s;
}

// ---------- the album: an M3 carousel of screens (the gimmick of the first deck) ----------
const SLOT = [{ cx: 2.1, w: 3.6 }, { cx: 3.95, w: 4.8 }, { cx: CX, w: 6.6 }, { cx: W - 3.95, w: 4.8 }, { cx: W - 2.1, w: 3.6 }];
const CARD_Y = 3.55;
const ALBUM = {
  home: [IMG.green("home.png"), "Home · the bento board"],
  reports: [IMG.green("reports.png"), "Reports · every report, one frame"],
  store: [IMG.green("store.png"), "Store · the day's operation"],
  night: [IMG.blue("home-dark.png"), "Night theme · the same seed after dark"],
  signin: [IMG.blue("signin.png"), "Sign-in · one calm door"],
};
function album(s, order, active) {
  k.box(s, "!!hero", L, 5.0, R - L, 1.95, k.sc.cont, { r: K.SHAPE.xxl }); // the hero surface, transformed into the stage
  [0, 4, 1, 3, 2].forEach((slot) => { // paint outer -> inner -> centre: the centre screen is on top
    const id = order[slot], sl = SLOT[slot], h = sl.w * RATIO;
    k.crop(s, `!!mv-s-${id}`, ALBUM[id][0], sl.cx - sl.w / 2, CARD_Y - h / 2, sl.w, h, RATIO);
  });
  k.T(s, `!!cap`, ALBUM[order[2]][1], CX - 3.5, 5.95, 7, 0.5, { align: "center", fontSize: 17, bold: true, valign: "middle" });
  const n = 5, gap = 0.14, small = 0.16, big = 0.62, total = small * (n - 1) + big + gap * (n - 1);
  let x = CX - total / 2;
  for (let i = 0; i < n; i++) { // M3 carousel indicator: the active item is a long pill
    const w = i === active ? big : small;
    k.box(s, `!!mv-ind${i}`, x, 6.5, w, small, i === active ? k.sc.primary : k.sc.outVar, { r: small / 2 });
    x += w + gap;
  }
  k.T(s, "!!title", "The album", L, 0.45, 8, 0.6, { fontSize: 28, bold: true, valign: "middle" });
  k.T(s, "!!sub", "Five screens of one app in an M3 carousel: it turns one way, then back", L, 1.02, 10, 0.4, { fontSize: 14, color: k.sc.onVar });
}

async function build() {
  // ===== opening (the first style) =====
  // 1 a drop (moves on by itself)
  k.sc = B;
  let s = k.page(B.surface, { ms: 800, auto_ms: 900 });
  rings(s, CX, CY, DOT, { dash: 0.34 });
  core(s, CX, CY, 0.5, "", 6);
  k.box(s, "!!hero", CX - 0.25, CY - 0.25, 0.5, 0.5, B.primary, { r: 0.25 });

  // 2 the rings ripple open around the title; the hero waits behind the drop, the same size
  s = k.page(B.surface, { ms: 1500 });
  rings(s, CX, CY, [14.6, 12.0, 9.5, 7.2, 5.4]);
  k.box(s, "!!hero", CX - 1.6, CY - 1.6, 3.2, 3.2, B.primary, { r: 1.6 });
  core(s, CX, CY, 4.0, "Material\nMorph", 36);
  k.T(s, "!!date", "Material design reference  ·  the showcase", CX - 3, 6.72, 6, 0.4, { align: "center", fontSize: 13, color: B.onVar });

  // 3 the rings flood the slide; the hero surface grows out of the drop (container transform)
  s = k.page(B.surface, { ms: 1300 });
  rings(s, CX, CY, [44, 40, 36, 32, 28], { dash: 26 });
  k.box(s, "!!hero", 0.6, 0.85, W - 1.2, 5.8, B.primary, { r: K.SHAPE.xxl });
  k.T(s, "!!over", "Material design reference  ·  one deck, every style", 1.2, 1.4, 7, 0.4, { fontSize: 15, bold: true, color: B.invPrimary });
  k.display(s, "!!disp", [["One deck,\n", 0], ["four chapters", 1]], 1.2, 1.95, 6.2, 2.3, { fs: 50, color: "FFFFFF", hi: B.pc });
  k.T(s, "!!lede", "Every slide change is a Material transform. The album turns, the ripple returns to open each chapter.",
    1.2, 4.4, 5.6, 1.0, { fontSize: 16, color: B.pc });
  [["01", "Ripple", "a press opens the talk"], ["02", "Dial", "a dial walks the agenda"], ["03", "Harmony", "tiles become chapters"],
    ["04", "Micro", "twenty small transitions"]].forEach(([n, t, d], j) => {
    const y = 1.45 + j * 1.18;
    k.box(s, `!!row${j}`, 7.55, y, 4.75, 1.02, "FFFFFF", { r: K.SHAPE.lg, tr: 88 });
    k.badgeShape(s, `!!rowN${j}`, ["cookie4", "clover4", "sunny", "flower"][j], 8.1, y + 0.51, 0.66, B.pc, n, { fs: 15, color: B.onPc });
    k.T(s, `!!rowH${j}`, t, 8.65, y + 0.14, 3.5, 0.4, { fontSize: 18, bold: true, color: "FFFFFF" });
    k.T(s, `!!rowS${j}`, d, 8.65, y + 0.52, 3.5, 0.36, { fontSize: 13, color: B.pc });
  });

  // ===== the album =====
  // 4 the hero becomes the carousel's stage; the screens rise into their slots
  s = k.page(B.surface, { ms: 1200, entr: { names: ["!!mv-s-reports", "!!mv-s-store", "!!mv-s-home", "!!mv-s-night", "!!mv-s-signin"],
    stagger_ms: 90, dur_ms: 500, dx: 0, dy: 0.05, fade_ms: 300 } });
  album(s, ["reports", "store", "home", "night", "signin"], 2);
  // 5 it turns one slot: the night theme comes to the centre
  s = k.page(B.surface, { ms: 1300 });
  album(s, ["store", "home", "night", "signin", "reports"], 3);
  // 6 and two back the other way: the reports come to the centre
  s = k.page(B.surface, { ms: 1500 });
  album(s, ["signin", "reports", "store", "home", "night"], 1);
  seed(s, XC, CY);

  // ===== 01 Ripple =====
  chapter("01", "Ripple", "A pressed FAB opens the talk, and one surface carries it: FAB, hero, frame, detail, section.",
    ["Container transform", "State layer", "Shape morph"], SC.green);
  s = await require("./chapters/ripple.cjs")({ k, K, IMG, pres });
  seed(s, XC, CY);

  // ===== 02 Dial =====
  chapter("02", "Dial", "A circular progress dial walks the agenda: a quarter per part, its hub morphing in place.",
    ["Progress", "Shape morph", "Fade through"], SC.blue);
  s = await require("./chapters/dial.cjs")({ k, K, IMG, pres });
  seed(s, XC, CY);

  // ===== 03 Harmony =====
  chapter("03", "Harmony", "A bento of tonal tiles: a press turns a tile into the stage of its chapter, in its colour.",
    ["Container transform", "Dynamic colour", "Bento"], SC.amber);
  s = await require("./chapters/harmony.cjs")({ k, K, IMG, pres });
  seed(s, XC, CY);

  // ===== 04 Micro-transitions =====
  chapter("04", "Micro", "Twenty small state changes in Material motion, the same ones as motion/micro/ on the web.",
    ["Fade through", "Shape morph", "Spring-like"], SC.teal);
  s = await require("./chapters/micro.cjs")({ k, K, IMG, pres });
  k.sc = B;
  seed(s, CX, CY);

  // ===== close: the rings open once more around the last drop =====
  s = k.page(B.surface, { ms: 1500 });
  rings(s, CX, CY, [14.6, 12.0, 9.5, 7.2, 5.4]);
  core(s, CX, CY, 4.0, "Thank\nyou", 40);
  k.T(s, "!!date", "Material design reference  ·  the showcase", CX - 3, 6.72, 6, 0.4, { align: "center", fontSize: 13, color: B.onVar });

  await pres.writeFile({ fileName: OUT });
  fs.writeFileSync(SPEC_OUT, JSON.stringify(SPEC, null, 1) + "\n");
  console.log("wrote", OUT, "slides", N, "spec", SPEC_OUT);
}
build().catch((e) => { console.error(e); process.exit(1); });
