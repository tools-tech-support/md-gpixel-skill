// The Material Morph showcase: ONE PowerPoint deck that tells one story ("Daybook 2.0", a launch talk) and,
// along the way, uses every motion of this reference ON REAL SLIDE CONTENT (see DECK.md):
//   - the first style: a drop whose tonal rings ripple open, and the album carousel of screens (the gimmick)
//   - the Material motion patterns: state layer, container transform, fade through, shared axis, shape morph,
//     dynamic colour, M3 carousel, FAB menu, text field, menu, checkbox, progress, snackbar, bento
//   - all twenty micro-transitions of motion/micro/, each one where the story needs it
// Under every slide a one-line note says what plays as the slide arrives: Concept, Material, Micro.
// The last slide is the index: every micro-transition and Material pattern with the slides that use it.
//   1-3   opening      a drop; rings ripple open, the title rises line by line; the hero grows out of the drop
//   4     agenda       the hero becomes the top app bar; the rows rise; the presenters' avatars open up
//   5-8   the album    the agenda card becomes the carousel's stage; skeletons -> screens; it turns, and back
//   9-12  01 Home      the ripple returns; a FAB menu; the FAB becomes the frame, then the detail panel
//   13-15 02 Till      dynamic colour; text fields, a menu, an error, a card reader that turns into a check
//   16-17 wrap-up      a bento of the parts; the last tile becomes "What's next"
//   18    close        the rings open once more          19  index
// Every object is a Material component or an M3 Expressive shape (deck/lib/m3deck.cjs). Motion is TRANSFORM
// (surfaces transform, content fades through); the only things that travel are named "!!mv-" (carousel items
// and indicator, avatars, FAB menu actions, confetti, a fanned stack, a floating label).
// Build: npm install && bash build.sh   (build.js writes the raw deck and spec.json; then harden -> morph -> check)
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const K = require("../../lib/m3deck.cjs");

const OUT = process.argv[2] || path.join(__dirname, "showcase-raw.pptx");
const SPEC_OUT = process.argv[3] || path.join(__dirname, "spec.json");
const IMG = { green: (f) => path.join(__dirname, "img", "green", f), blue: (f) => path.join(__dirname, "img", "blue", f) };
const SC = K.SCHEMES, B = SC.blue, G = SC.green, T = SC.teal, A = SC.amber;
const { W, SHAPE } = K;
const ERR = K.ERROR, SYM = "Segoe UI Symbol";
const CX = W / 2, CY = 3.45, L = 0.6, R = W - 0.6; // content lives in y 0.35-6.85; the note sits under it
const RATIO = 735 / 1440;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: "Segoe UI", bodyFontFace: "Segoe UI" };
pres.title = "Material Morph showcase: one story, every transition (Material design reference)";
pres.author = "Material design reference";
const k = K.kit(pres, { scheme: B });

// ---------- the twenty micro-transitions of motion/micro/ and the Material patterns, with where they play ----------
const MICRO = ["3D tilt", "Number pop-in", "Text state swap", "Confetti burst", "Gooey plus reveal (FAB menu)", "Icon swap",
  "Success check", "Avatar group", "Card stack", "Error state shake", "Input clear", "Skeleton reveal", "Text reveal",
  "Shimmer text", "Organic shimmer", "Dropdown morph", "Toast open/close", "Like button", "Learn more hover", "Checkbox check"];
const USED = { micro: {}, mat: {} };

// slide counter + spec: every k.page(bg, { ms, auto_ms, entr, shake }) records its own transition settings
const SPEC = { default_ms: 1100, slides: {}, entrances: {}, shakes: {}, transform: { fade_ms: 300, stagger_ms: 30, max_stagger_ms: 240 },
  round_prefix: ["!!s-", "!!mv-s-"], round_adj: 6000, round_caps: ["!!payR", "!!wp"], outline: "" };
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

// the note under every slide: what plays as this slide arrives (concept, Material patterns, micro-transitions)
function note(s, concept, mats, micros = []) {
  mats.forEach((m) => (USED.mat[m] = USED.mat[m] || []).push(N));
  micros.forEach((i) => (USED.micro[i] = USED.micro[i] || []).push(N));
  const c = k.sc, lab = (t) => ({ text: t + "  ", options: { bold: true, color: c.primary } });
  const val = (t, last) => ({ text: t + (last ? "" : "      "), options: { color: c.onVar } });
  const mic = micros.length ? micros.map((i) => `${String(i).padStart(2, "0")} ${MICRO[i - 1]}`).join(" · ") : "none (Morph only)";
  k.T(s, "!!note", [lab("Concept"), val(concept), lab("Material"), val(mats.join(" · ")), lab("Micro"), val(mic, true)],
    L, 6.9, R - L, 0.5, { fontSize: 9.5, valign: "middle" });
}

// ---------- the first style's ripple: five tonal rings and a dashed ring around an expressive drop ----------
function rings(s, cx, cy, ds, o = {}) {
  const sc = k.sc, fills = [sc.low, sc.cont, sc.high, sc.pc, "FFFFFF"];
  ds.forEach((d, i) => s.addShape(pres.shapes.OVAL, { objectName: `!!ring${i + 1}`, x: cx - d / 2, y: cy - d / 2, w: d, h: d,
    fill: { color: fills[i], transparency: o.tr === undefined ? 0 : o.tr }, line: { type: "none" } }));
  const dd = o.dash === undefined ? ds[4] * 0.86 : o.dash;
  s.addShape(pres.shapes.OVAL, { objectName: "!!ringD", x: cx - dd / 2, y: cy - dd / 2, w: dd, h: dd, fill: { type: "none" },
    line: { color: sc.tertiary, width: 2.25, dashType: "dash", transparency: o.tr === undefined ? 0 : o.tr } });
}
const DOT = [0.34, 0.34, 0.34, 0.34, 0.34], OPEN = [14.6, 12.0, 9.5, 7.2, 5.4];
// the drop and rings as an invisible dot: on the slide before a ripple, so the ripple grows out of one point in place
function seed(s, cx, cy) {
  rings(s, cx, cy, DOT, { tr: 100, dash: 0.34 });
  k.shape(s, "!!core", "cookie9", cx - 0.17, cy - 0.17, 0.34, 0.34, k.sc.primary, { tr: 100 });
}
const core = (s, cx, cy, d, label, fs) => k.badgeShape(s, "!!core", "cookie9", cx, cy, d, k.sc.primary, label, { fs });

// small helpers
const C = (s, name, text, x, y, w, h, o = {}) => k.T(s, name, text, x, y, w, h, Object.assign({ align: "center", valign: "middle" }, o));
const rbox = (s, name, x, y, w, h, fill, o = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: name, x, y, w, h,
  rectRadius: Math.min(o.r === undefined ? SHAPE.lg : o.r, Math.min(w, h) / 2), rotate: o.rot || 0,
  fill: { color: fill, transparency: o.tr || 0 }, line: o.line ? { color: o.line, width: o.lw || 1 } : { type: "none" } });
function avatars(s, x, y, d, step, ring) { // the presenters: one avatar group (#8)
  const cols = [B.primary, G.primary, T.primary, A.primary];
  ["N", "A", "P", "K"].forEach((l, j) => s.addText(l, { objectName: `!!mv-av${j}`, shape: pres.shapes.OVAL, x: x + j * step, y, w: d, h: d,
    fill: { color: cols[j] }, line: { color: ring, width: 2 }, fontFace: "Segoe UI", fontSize: Math.round(d * 24), bold: true, color: "FFFFFF",
    align: "center", valign: "middle", margin: 0 }));
}
const bar = (s, title) => { // the top app bar (the opening's hero surface, transformed)
  k.box(s, "!!hero", 0.35, 0.35, W - 0.7, 0.95, B.cont, { r: SHAPE.xl });
  k.T(s, "!!barT", title, 0.95, 0.35, 6, 0.95, { fontSize: 24, bold: true, valign: "middle" });
};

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
const slotBox = (slot) => { const sl = SLOT[slot], h = sl.w * RATIO; return [sl.cx - sl.w / 2, CARD_Y - h / 2, sl.w, h]; };
const PAINT = [0, 4, 1, 3, 2]; // outer -> inner -> centre: the centre item is on top
function stage(s) { k.box(s, "!!card", L, 5.0, R - L, 1.75, B.cont, { r: SHAPE.xxl }); }
function indicator(s, active) { // M3 carousel indicator: the active item is a long pill
  const n = 5, gap = 0.14, small = 0.16, big = 0.62, total = small * (n - 1) + big + gap * (n - 1);
  let x = CX - total / 2;
  for (let i = 0; i < n; i++) {
    const w = i === active ? big : small;
    k.box(s, `!!mv-ind${i}`, x, 6.52, w, small, i === active ? B.primary : B.outVar, { r: small / 2 });
    x += w + gap;
  }
}
function album(s, order, active, under) {
  bar(s, "The album");
  stage(s);
  if (under) under(s); // anything that sits on the stage under the caption (the shimmer)
  PAINT.forEach((slot) => k.crop(s, `!!mv-s-${order[slot]}`, ALBUM[order[slot]][0], ...slotBox(slot), RATIO));
  C(s, "!!cap", ALBUM[order[2]][1], CX - 3.5, 5.95, 7, 0.5, { fontSize: 17, bold: true });
  indicator(s, active);
}
// bar actions: the theme button (#3 text state swap) and the icon button (#6 icon swap)
function themeButtons(s, night) {
  const w = night ? 2.2 : 1.8, x = W - 3.1 - w / 2;
  k.box(s, "!!thm", x, 0.575, w, 0.5, night ? B.tertiary : B.primary, { r: 0.25 });
  C(s, "!!thmT", night ? "Night theme  ✓" : "Day theme", x, 0.575, w, 0.5, { fontSize: 13, bold: true, color: "FFFFFF" });
  k.shape(s, "!!ico", night ? "cookie4" : "circle", W - 1.3, 0.515, 0.62, 0.62, night ? B.primary : B.sc);
  C(s, "!!icoG", night ? "☾" : "☀", W - 1.3, 0.515, 0.62, 0.62, { fontSize: 17, color: night ? "FFFFFF" : B.onSc, fontFace: SYM });
}
// stage actions: "See every screen" (#19 learn more hover) and the like button (#18)
function stageActions(s, after) {
  k.box(s, "!!lm", L + 0.25, 5.95, after ? 2.5 : 0.1, 0.5, B.pc, { r: 0.25, tr: after ? 0 : 100 });
  C(s, "!!lmT", "See every screen  →", L + 0.25, 5.95, 2.5, 0.5, { fontSize: 13, bold: true, color: B.primary });
  k.ripple(s, "!!lkR", R - 1.65, 6.2, after ? 1.4 : 0.2, ERR, after ? 100 : 70);
  C(s, "!!lkH", after ? "♥" : "♡", R - 2.0, 5.85, 0.7, 0.7, { fontSize: 24, color: after ? ERR : B.onVar, fontFace: SYM });
  k.T(s, "!!lkN", after ? "13" : "12", R - 1.25, 5.85, 0.7, 0.7, { fontSize: 18, bold: true, color: after ? ERR : B.onVar, valign: "middle" });
}

// ---------- chapter 01: the section badge, the stat card (#1 3D tilt) and the rollout checklist (#20) ----------
const badge = (s, kind, label, fill) => k.badgeShape(s, "!!badge", kind, L + 0.55, 0.95, 1.1, fill || k.sc.tertiary, label, { fs: 20 });
function statCard(s, tilt) {
  const r = tilt ? -6 : 0;
  rbox(s, "!!stat", L, 1.75, 3.95, 1.6, "FFFFFF", { line: G.outVar, rot: r });
  C(s, "!!statT", [{ text: "Today in this branch", options: { fontSize: 12, color: G.onVar, breakLine: true } },
    { text: "1,482 bills", options: { fontSize: 28, bold: true, color: G.primary } }], L, 1.75, 3.95, 1.6, { rotate: r });
  if (tilt) k.shape(s, "!!ptr", "circle", L + 3.35, 1.55, 0.28, 0.28, G.primary, { tr: 60 }); // the pointer
}
function checklist(s, done) {
  k.box(s, "!!chk", L, 3.55, 3.95, 3.25, G.low, { r: SHAPE.lg });
  k.T(s, "!!chkH", "Before the rollout", L + 0.35, 3.8, 3.4, 0.4, { fontSize: 16, bold: true });
  ["Data moved to the cloud", "Staff trained", "Printers set up"].forEach((t, j) => {
    const y = 4.4 + j * 0.7;
    rbox(s, `!!cb${j}`, L + 0.35, y, 0.42, 0.42, done ? G.primary : "FFFFFF", { r: 0.07, line: done ? null : G.onVar, lw: 2 });
    if (done) C(s, `!!cbC${j}`, "✓", L + 0.35, y, 0.42, 0.42, { fontSize: 16, bold: true, color: "FFFFFF" });
    k.T(s, `!!cbL${j}`, t, L + 0.95, y, 2.8, 0.42, { fontSize: 14, valign: "middle" });
  });
}

// ---------- chapter 02: the payment card (text fields #10 #11, menu #16, reader ring #7, confetti #4) ----------
const RC = { x: 11.55, y: 4.75, d: 1.1 }; // the card reader's ring
function payCard(s, st) { // st 0 = ready, 1 = working (error, menu, cleared search), 2 = paid
  k.box(s, "!!pay", 7.9, 0.9, 4.8, 5.6, "FFFFFF", { r: SHAPE.xl, line: T.outVar });
  k.T(s, "!!payH", st === 2 ? "Paid  ·  19.55" : "Take payment", 8.2, 1.15, 4.2, 0.45, { fontSize: 20, bold: true });
  if (st < 2) {
    k.box(s, "!!fs", 8.2, 1.8, 4.2, 0.66, T.high, { r: 0.08 }); // search field (filled)
    if (st === 0) {
      k.T(s, "!!mv-fsL", "Search receipts", 8.35, 1.84, 2.4, 0.22, { fontSize: 9.5, color: T.primary });
      k.T(s, "!!fsV", "Receipt 0412", 8.35, 2.06, 3, 0.32, { fontSize: 14 });
      C(s, "!!fsX", "×", 11.95, 1.93, 0.36, 0.4, { fontSize: 15, color: T.onVar });
    } else k.T(s, "!!mv-fsL", "Search receipts", 8.35, 1.8, 3, 0.66, { fontSize: 14, color: T.onVar, valign: "middle" });
    k.box(s, "!!fa", 8.2, 2.7, 4.2, 0.66, "FFFFFF", { r: 0.08, line: st ? ERR : T.outline, lw: st ? 2 : 1 }); // amount (outlined)
    k.T(s, "!!faL", "Amount", 8.35, 2.74, 1.6, 0.22, { fontSize: 9.5, color: st ? ERR : T.onVar });
    k.T(s, "!!faV", "0.00", 8.35, 2.96, 2, 0.32, { fontSize: 14 });
    if (st) k.T(s, "!!faH", "Enter an amount above 0", 8.2, 3.4, 4.2, 0.28, { fontSize: 10.5, color: ERR });
    k.box(s, "!!dd", 8.2, 3.85, 2.4, st ? 1.8 : 0.5, st ? "FFFFFF" : T.pc, { r: 0.2, line: st ? T.outVar : null }); // dropdown -> menu
    k.T(s, "!!ddT", st ? "Pay with  ▴" : "Pay with  ▾", 8.4, 3.85, 2.1, 0.5, { fontSize: 13, bold: true, color: st ? T.primary : T.onPc, valign: "middle" });
    if (st) ["Card", "Cash", "Voucher"].forEach((t, j) => {
      if (j === 0) k.box(s, "!!ddH", 8.3, 4.37, 2.2, 0.4, T.sc, { r: 0.1 });
      k.T(s, `!!ddI${j}`, t, 8.45, 4.37 + j * 0.42, 1.9, 0.4, { fontSize: 12.5, valign: "middle" });
    });
  } else {
    [["4 items", "19.55"], ["Card ending 4412", "approved"], ["Receipt", "printed"]].forEach(([a, b], j) => {
      k.T(s, `!!sumA${j}`, a, 8.2, 1.9 + j * 0.55, 2.4, 0.45, { fontSize: 14, valign: "middle" });
      k.T(s, `!!sumB${j}`, b, 10.4, 1.9 + j * 0.55, 2.0, 0.45, { fontSize: 14, bold: true, align: "right", valign: "middle", color: T.primary });
    });
  }
  if (st) { // the card reader: the ring closes, the centre fills, the check appears (#7); confetti bursts out of it (#4)
    k.ring(s, "!!payR", RC.x, RC.y, RC.d, st === 2 ? 1 : 0.62, { lw: 6, amp: 0.02, waves: 12, color: T.primary });
    k.shape(s, "!!payF", "circle", RC.x - 0.4, RC.y - 0.4, 0.8, 0.8, T.primary, { tr: st === 2 ? 0 : 100 });
    if (st === 2) C(s, "!!payC", "✓", RC.x - 0.4, RC.y - 0.4, 0.8, 0.8, { fontSize: 28, bold: true, color: "FFFFFF" });
    C(s, "!!payL", st === 2 ? "Card approved" : "Waiting for card", RC.x - 1.0, RC.y + 0.68, 2.0, 0.3, { fontSize: 10.5, color: T.onVar });
    const kinds = ["cookie4", "clover4", "sunny", "pill"], cols = [T.primary, T.tertiary, "4FD8D7", B.primary];
    for (let j = 0; j < 12; j++) {
      const a = (-175 + j * 170 / 11) * Math.PI / 180, r = 0.78 + (j % 3) * 0.13, d = st === 2 ? 0.16 + (j % 2) * 0.05 : 0.04;
      const px = st === 2 ? RC.x + r * Math.cos(a) : RC.x, py = st === 2 ? RC.y - 0.1 + r * Math.sin(a) : RC.y;
      k.shape(s, `!!mv-cf${j}`, kinds[j % 4], px - d / 2, py - d / 2, kinds[j % 4] === "pill" ? d * 1.8 : d, d, cols[j % 4],
        { tr: st === 2 ? 0 : 100, rot: j * 25 });
    }
  }
}

// ---------- wrap-up: the bento, its last tile and the roadmap stack (#9) with an organic shape (#15) ----------
const TILE = (i) => ({ x: 5.56 + (i % 2) * 3.76, y: 0.35 + Math.floor(i / 2) * 3.31, w: 3.58, h: 3.14 });
const ORG = { x: 11.45, y: 5.3, d: 1.25 };
function stack(s, fanned) {
  const cards = [["April", "Reports"], ["May", "Mobile"], ["June", "Offline"]];
  [0, 2, 1].forEach((j) => {
    const w = fanned ? 2.0 : 0.8, h = fanned ? 2.9 : 1.05, cx = fanned ? 8.2 + [-1.75, 0, 1.75][j] : 10.1 + [-0.06, 0, 0.06][j];
    const cy = fanned ? 3.55 + (j === 1 ? 0 : 0.25) : 5.55, mid = j === 1;
    s.addText([{ text: cards[j][0], options: { fontSize: fanned ? 14 : 6, color: mid ? A.pc : A.onVar, breakLine: true } },
      { text: cards[j][1], options: { fontSize: fanned ? 24 : 9, bold: true, color: mid ? "FFFFFF" : A.on } }],
    { objectName: `!!mv-stk${j}`, shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: fanned ? 0.25 : 0.1, x: cx - w / 2, y: cy - h / 2, w, h,
      rotate: fanned ? [-12, 0, 12][j] : [-3, 0, 3][j], fill: { color: mid ? A.primary : "FFFFFF" }, line: { color: A.outVar, width: 1 },
      fontFace: "Segoe UI", align: "center", valign: "middle", margin: 0 });
  });
}

async function build() {
  // ===== 1 a drop (moves on by itself) =====
  k.sc = B;
  let s = k.page(B.surface, { ms: 800, auto_ms: 900 });
  rings(s, CX, CY, DOT, { dash: 0.34 });
  core(s, CX, CY, 0.5, "", 6);
  k.box(s, "!!hero", CX - 0.25, CY - 0.25, 0.5, 0.5, B.primary, { r: 0.25 });
  note(s, "a single drop: the talk starts from one point", ["State layer (the press)"]);

  // ===== 2 the rings ripple open; the title rises line by line inside the drop =====
  s = k.page(B.surface, { ms: 1500, entr: { names: ["!!tr0", "!!tr1", "!!tr2"], stagger_ms: 170, dur_ms: 450, dx: 0, dy: 0.03, fade_ms: 300 } });
  rings(s, CX, CY, OPEN);
  k.box(s, "!!hero", CX - 1.6, CY - 1.6, 3.2, 3.2, B.primary, { r: 1.6 });
  core(s, CX, CY, 4.0, "", 6);
  C(s, "!!tr0", "Daybook", CX - 1.6, CY - 1.15, 3.2, 0.45, { fontSize: 18, color: B.pc, bold: true });
  C(s, "!!tr1", "2.0", CX - 1.6, CY - 0.7, 3.2, 1.1, { fontSize: 66, bold: true, color: "FFFFFF" });
  C(s, "!!tr2", "the March update", CX - 1.6, CY + 0.5, 3.2, 0.4, { fontSize: 15, color: B.pc });
  note(s, "the drop ripples open into the title", ["Shape morph (rings grow in place)", "Shared axis Y"], [13]);

  // ===== 3 the rings flood the slide; the hero grows out of the drop; the day's number pops in =====
  const DIG = ["1", ",", "4", "8", "2"];
  s = k.page(B.surface, { ms: 1300, entr: { names: DIG.map((_, j) => `!!num${j}`), stagger_ms: 90, dur_ms: 380, dx: 0, dy: 0.04, fade_ms: 250 } });
  rings(s, CX, CY, [44, 40, 36, 32, 28], { dash: 26 });
  k.box(s, "!!hero", 0.6, 0.6, W - 1.2, 6.0, B.primary, { r: SHAPE.xxl });
  k.T(s, "!!over", "Daybook 2.0  ·  the March update", 1.2, 1.1, 7, 0.4, { fontSize: 15, bold: true, color: B.invPrimary });
  k.display(s, "!!disp", [["A calmer\n", 0], ["back office", 1]], 1.2, 1.65, 6.4, 2.2, { fs: 54, color: "FFFFFF", hi: B.pc });
  k.T(s, "!!lede", "One app for every branch: a bento home board, a night theme from the same seed, and a new till.",
    1.2, 3.95, 5.8, 0.9, { fontSize: 16, color: B.pc });
  k.T(s, "!!byL", "Presented by", 1.2, 5.2, 3, 0.3, { fontSize: 12, color: B.pc });
  avatars(s, 1.2, 5.6, 0.5, 0.3, B.primary);
  k.box(s, "!!numO", 8.3, 1.65, 1.0, 0.42, B.pc, { r: 0.21 });
  C(s, "!!numOT", "Today", 8.3, 1.65, 1.0, 0.42, { fontSize: 13, bold: true, color: B.onPc });
  let dx = 8.3;
  DIG.forEach((d, j) => { const w = d === "," ? 0.28 : 0.6; C(s, `!!num${j}`, d, dx, 2.25, w, 1.25, { fontSize: 68, bold: true, color: "FFFFFF" }); dx += w; });
  k.T(s, "!!numL", "bills a day in one branch, on one calm screen", 8.3, 3.6, 4.1, 0.7, { fontSize: 15, color: B.pc });
  note(s, "the drop becomes the cover: the talk's promise and its number", ["Container transform (hero)", "Fade through"], [2]);

  // ===== 4 agenda: the hero becomes the top app bar; the rows rise; the avatars open up =====
  const ROWS = [["Album tour", "five screens of the new app, in one carousel", "cookie4"], ["01  Home board", "one surface carries the chapter", "clover4"],
    ["02  Till app", "fields, a menu, a card reader", "sunny"], ["What's next", "three releases, one a month", "flower"]];
  s = k.page(B.surface, { ms: 1100, entr: { names: ROWS.map((_, i) => ["Bg", "L", "LT", "H", "S"].map((p) => `!!ag${i}${p}`)), stagger_ms: 120,
    dur_ms: 450, dx: 0, dy: 0.04, fade_ms: 300 } });
  bar(s, "Agenda");
  ROWS.forEach(([h, sub, shape], i) => k.listItem(s, `!!ag${i}`, L, 1.6 + i * 1.25, 7.0, h, sub, { card: B.low, n: ["A", "01", "02", "N"][i], h: 1.05, shape }));
  k.box(s, "!!card", 8.0, 1.6, R - 8.0, 4.8, B.pc, { r: SHAPE.xl });
  k.T(s, "!!cdO", "Today's talk", 8.4, 1.95, 3.9, 0.4, { fontSize: 14, bold: true, color: B.primary });
  k.T(s, "!!cdH", "45 minutes for branch managers", 8.4, 2.4, 3.9, 1.0, { fontSize: 22, bold: true, color: B.onPc });
  avatars(s, 8.4, 3.85, 0.66, 0.78, B.pc);
  k.T(s, "!!cdS", "4 presenters, one per part", 8.4, 4.7, 3.9, 0.4, { fontSize: 14, color: B.onPc });
  note(s, "the cover folds into an app bar; the plan for the talk", ["Container transform (hero -> top app bar)", "Shared axis Y (list rows)", "List"], [8]);

  // ===== 5 the album loads: the card becomes the stage; skeletons hold the screens' places; the caption shimmers =====
  s = k.page(B.surface, { ms: 1100 });
  bar(s, "The album");
  stage(s);
  PAINT.forEach((slot) => k.box(s, `!!sk${slot}`, ...slotBox(slot), slot === 2 ? B.highest : B.high, { r: 0.12, line: "FFFFFF", lw: 2 }));
  k.box(s, "!!shim", CX - 3.5, 5.95, 0.2, 0.5, B.pc, { r: 0.25 });
  C(s, "!!cap", "Loading the screens…", CX - 3.5, 5.95, 7, 0.5, { fontSize: 17, bold: true, color: B.onPc });
  indicator(s, 2);
  note(s, "the agenda card opens into the album; it waits for its screens", ["Container transform (card -> stage)", "M3 carousel", "Skeleton"], []);

  // ===== 6 the screens fade through the skeletons; the shimmer sweeps to the end =====
  const ORDER0 = ["reports", "store", "home", "night", "signin"];
  s = k.page(B.surface, { ms: 1000, entr: { names: PAINT.slice().reverse().map((sl) => `!!mv-s-${ORDER0[sl]}`), stagger_ms: 90, dur_ms: 450, dx: 0, dy: 0, fade_ms: 350 } });
  album(s, ORDER0, 2, (s_) => k.box(s_, "!!shim", CX - 3.5, 5.95, 7, 0.5, B.pc, { r: 0.25 }));
  themeButtons(s, false);
  note(s, "the screens arrive where their placeholders were", ["Fade through", "M3 carousel"], [12, 14]);

  // ===== 7 night theme: the button's words swap, the icon morphs; the carousel turns one slot =====
  s = k.page(B.surface, { ms: 1300 });
  album(s, ["store", "home", "night", "signin", "reports"], 3);
  themeButtons(s, true);
  stageActions(s, false);
  note(s, "switch to the night theme: the night screen comes to the centre", ["M3 carousel (turns one slot)", "Shape morph (icon button)", "Fade through"], [3, 6]);

  // ===== 8 two back the other way; "See every screen" grows its state layer; a like =====
  s = k.page(B.surface, { ms: 1500 });
  album(s, ["signin", "reports", "store", "home", "night"], 1);
  themeButtons(s, true);
  stageActions(s, true);
  seed(s, 2.75, CY);
  note(s, "the carousel turns back two; the audience reacts", ["M3 carousel (turns back)", "State layer"], [19, 18]);

  // ===== 9 chapter 01: the ripple returns around "01"; a FAB waits =====
  k.sc = G;
  const XC = 2.75, FAB = { x: R - 1.0, y: 5.55, d: 1.0 }, FC = { x: R - 0.5, y: 6.05 };
  const opener = (st) => {
    s = k.page(G.surface, { ms: st ? 900 : 1200 });
    rings(s, XC, CY, [10.2, 8.5, 6.9, 5.4, 4.2]);
    core(s, XC, CY, 3.2, [{ text: "01", options: { fontSize: 60, bold: true, breakLine: true } }, { text: "of 02", options: { fontSize: 16 } }]);
    k.T(s, "!!dvO", "Chapter 01", 6.6, 1.55, 6, 0.45, { fontSize: 16, bold: true, color: G.primary });
    k.T(s, "!!dvT", "Home board", 6.6, 2.0, 6.2, 1.1, { fontSize: 54, bold: true, valign: "middle" });
    k.T(s, "!!dvS", "Press the FAB: one surface carries the whole chapter.", 6.6, 3.2, 3.9, 0.95, { fontSize: 17, color: G.onVar });
    let x = 6.6, y = 4.45;
    ["Container transform", "State layer", "Shape morph"].forEach((m, j) => {
      const w = 0.3 + m.length * 13 * 0.0105 + (j === 0 ? 0.28 : 0);
      if (x + w > 10.5) { x = 6.6; y += 0.56; }
      x += k.chip(s, `!!dvc${j}`, m, x, y, { selected: j === 0 }) + 0.14;
    });
    k.ripple(s, "!!rip", FC.x, FC.y, st ? 5.0 : 0.25, G.primary, st ? 88 : 70);
    ["Home board", "Daily steps", "Colours"].forEach((l, j) => {
      const box = st ? [R - 2.1, FAB.y - 0.62 * (j + 1), 2.1, 0.5] : [FC.x - 0.2, FC.y - 0.18, 0.4, 0.36];
      k.box(s, `!!mv-act${j}`, ...box, G.sc, { r: 0.25, tr: st ? 0 : 100 });
      if (st) C(s, `!!actT${j}`, l, ...box, { fontSize: 13, bold: true, color: G.onSc });
    });
    k.box(s, "!!fab", FAB.x, FAB.y, FAB.d, FAB.d, st ? G.primary : G.pc, { r: 0.29 });
    C(s, "!!fabG", st ? "×" : "+", FAB.x, FAB.y, FAB.d, FAB.d, { fontSize: st ? 26 : 32, bold: true, color: st ? "FFFFFF" : G.onPc });
  };
  opener(0);
  note(s, "chapter 01 opens with the first style's ripple", ["Shape morph (rings)", "Dynamic colour (green)", "FAB"], []);

  // ===== 10 the FAB is pressed: its menu buds out, the plus turns into a close =====
  opener(1);
  note(s, "press the FAB to choose what to show", ["FAB menu", "State layer", "Fade through"], [5]);

  // ===== 11 the FAB becomes the frame of the home screen (container transform) =====
  s = k.page(G.surface, { ms: 1200 });
  k.ripple(s, "!!rip", FC.x, FC.y, 30, G.primary, 100);
  badge(s, "cookie9", "01");
  k.T(s, "!!title", "Home is a bento board", 1.9, 0.48, 10.8, 0.62, { fontSize: 28, bold: true, valign: "middle" });
  k.T(s, "!!sub", "Same steps and data on one board; tap a tile to open it", 1.9, 1.08, 10.8, 0.4, { fontSize: 14, color: G.onVar });
  k.box(s, "!!fab", 4.9, 1.6, 8.08, 5.2, G.pc, { r: SHAPE.xl });
  k.shot(s, "!!s-home", IMG.green("home.png"), 5.09, 1.8, 7.7, 7.7 * RATIO);
  C(s, "!!frC", "Home · the big tile always says what to do next", 5.09, 5.95, 7.7, 0.5, { fontSize: 15, bold: true, color: G.onPc });
  statCard(s, false);
  checklist(s, false);
  note(s, "the chosen action opens into the screen it names", ["Container transform (FAB -> frame)", "Badge", "Checkbox"], []);

  // ===== 12 a closer look: the frame becomes the detail panel; the stat card tilts; the checklist fills =====
  s = k.page(G.surface, { ms: 1100, entr: { names: ["!!cbC0", "!!cbC1", "!!cbC2"], stagger_ms: 200, dur_ms: 250, dx: 0, dy: 0, fade_ms: 220 } });
  badge(s, "clover4", "01");
  k.T(s, "!!title", "Tap a tile: it opens in place", 1.9, 0.42, 2.8, 1.2, { fontSize: 22, bold: true, valign: "middle" });
  k.box(s, "!!fab", 4.85, 0.35, W - 0.35 - 4.85, 6.45, G.pc, { r: SHAPE.xxl });
  const DW = 5.2 / (1318 / 1600);
  k.shot(s, "!!s-detail", IMG.green("home-detail.png"), 4.85 + (W - 0.35 - 4.85 - DW) / 2, 0.6, DW, 5.2);
  C(s, "!!frC", "Detail · the tile opened in place", 4.85, 5.95, W - 0.35 - 4.85, 0.5, { fontSize: 15, bold: true, color: G.onPc });
  statCard(s, true);
  checklist(s, true);
  note(s, "zoom into the board; the rollout is ready", ["Container transform (frame -> detail)", "Shape morph (badge)", "Checkbox"], [1, 20]);

  // ===== 13 chapter 02: the panel becomes a full-colour section in the till's colour (dynamic colour) =====
  k.sc = T;
  s = k.page(T.surface, { ms: 1200 });
  k.box(s, "!!fab", 0.35, 0.35, W - 0.7, 6.45, T.pc, { r: SHAPE.xxl });
  badge(s, "sunny", "02");
  k.T(s, "!!title", "Chapter 02  ·  the new till", 1.9, 0.48, 5.6, 0.62, { fontSize: 22, bold: true, valign: "middle", color: T.onPc });
  k.display(s, "!!disp", [["Same counter habits,\n", 0], ["a new till", 1]], 1.05, 1.9, 6.5, 2.0, { fs: 42, color: T.onPc, hi: T.primary });
  k.T(s, "!!lede", "Find a receipt, pick how to pay, and the card reader does the rest.", 1.05, 4.0, 6.2, 0.9, { fontSize: 16, color: T.onPc });
  let x = 1.05;
  ["Text fields", "Menu", "Progress", "Snackbar"].forEach((l, j) => { x += k.chip(s, `!!tc${j}`, l, x, 5.3, { selected: j === 0, fill: "FFFFFF" }) + 0.14; });
  payCard(s, 0);
  note(s, "chapter 02 takes its own colour from the same seed", ["Container transform (panel -> section)", "Dynamic colour (teal)", "Shape morph (badge)", "Text field"], []);

  // ===== 14 taking a payment: the search clears, the menu opens, the amount is wrong (one shake) =====
  s = k.page(T.surface, { ms: 1000, shake: { names: ["!!fa", "!!faL", "!!faV"], dur_ms: 420, amp: 0.006, delay_ms: 150 } });
  badge(s, "sunny", "02");
  k.T(s, "!!title", "Taking a payment", 1.9, 0.48, 5.6, 0.62, { fontSize: 28, bold: true, valign: "middle" });
  k.box(s, "!!fab", L, 1.55, 6.9, 5.25, T.cont, { r: SHAPE.xl });
  k.shot(s, "!!s-till", IMG.blue("till.png"), L + 0.15, 1.7, 6.6, 4.95);
  payCard(s, 1);
  note(s, "the cashier at work: clear, choose, correct", ["Container transform (section -> frame)", "Text field", "Menu", "Error colour", "Progress (circular)"], [11, 16, 10]);

  // ===== 15 paid: the reader's ring closes into a check, confetti, a snackbar on the till =====
  s = k.page(T.surface, { ms: 1000, entr: { names: [["!!snk", "!!snkT", "!!snkA"]], stagger_ms: 0, dur_ms: 450, dx: 0, dy: 0.04, fade_ms: 300 } });
  badge(s, "sunny", "02");
  k.T(s, "!!title", "Taking a payment", 1.9, 0.48, 5.6, 0.62, { fontSize: 28, bold: true, valign: "middle" });
  k.box(s, "!!fab", L, 1.55, 6.9, 5.25, T.cont, { r: SHAPE.xl });
  k.shot(s, "!!s-till", IMG.blue("till.png"), L + 0.15, 1.7, 6.6, 4.95);
  payCard(s, 2);
  k.snackbar(s, "!!snk", "Bill 0412 paid  ·  19.55", "Undo", L + 0.35, 5.95, 6.2);
  note(s, "the payment goes through and says so", ["Progress (circular -> check)", "Snackbar", "Fade through"], [7, 4, 17]);

  // ===== 16 wrap-up: the frame becomes the hero tile of a bento; the payment card becomes the till's tile =====
  k.sc = B;
  s = k.page(B.surface, { ms: 1200 });
  k.box(s, "!!fab", 0.35, 0.35, 5.05, 6.45, B.inv, { r: SHAPE.xxl });
  k.T(s, "!!over", "Daybook 2.0  ·  wrap-up", 0.85, 0.85, 4, 0.4, { fontSize: 14, bold: true, color: B.invPrimary });
  k.display(s, "!!disp", [["Three parts done,\n", 0], ["one to go", 1]], 0.85, 1.45, 4.3, 2.2, { fs: 38, color: "FFFFFF", hi: B.invPrimary });
  k.T(s, "!!lede", "Every part in its own colour, all from one seed.", 0.85, 3.8, 4.1, 0.9, { fontSize: 15, color: B.onInv });
  k.wavy(s, "!!wp", 0.85, 5.6, 4.05, 0.75, { color: B.invPrimary, track: "5A5F66" });
  k.T(s, "!!wpL", "3 of 4 parts", 0.85, 5.9, 3, 0.35, { fontSize: 13, color: B.onInv });
  [["!!t0", "The album", "five screens, one carousel", B.pc, B.onPc], ["!!t1", "Home board", "a bento that opens in place", G.pc, G.onPc],
    ["!!pay", "Till app", "fields, menu, reader, check", T.pc, T.onPc]].forEach(([nm, h, sub, fill, on], i) => {
    const t = TILE(i), id = `!!t${i}`;
    k.box(s, nm, t.x, t.y, t.w, t.h, fill, { r: SHAPE.xl });
    k.T(s, `${id}H`, h, t.x + 0.3, t.y + 0.3, t.w - 0.6, 0.5, { fontSize: 20, bold: true, color: on });
    k.T(s, `${id}S`, sub, t.x + 0.3, t.y + 0.85, t.w - 0.6, 0.8, { fontSize: 13, color: on });
    k.chip(s, `${id}c`, "Done", t.x + 0.3, t.y + t.h - 0.72, { selected: true, fill: "FFFFFF", color: on });
  });
  const t3 = TILE(3);
  k.box(s, "!!next", t3.x, t3.y, t3.w, t3.h, A.pc, { r: SHAPE.xl });
  k.T(s, "!!t3H", "What's next", t3.x + 0.3, t3.y + 0.3, t3.w - 0.6, 0.5, { fontSize: 20, bold: true, color: A.onPc });
  stack(s, false);
  k.shape(s, "!!org", "cookie9", ORG.x, ORG.y, ORG.d, ORG.d, "FFFFFF", { tr: 35 });
  note(s, "everything shown so far, as one board", ["Container transform (frame -> hero tile, card -> tile)", "Bento", "Progress (wavy)", "Chips"], []);

  // ===== 17 the last tile becomes the stage of "What's next"; the roadmap fans out; the shape thinks =====
  k.sc = A;
  s = k.page(A.surface, { ms: 1200 });
  k.box(s, "!!next", 0.35, 0.35, W - 0.7, 6.45, A.pc, { r: SHAPE.xxl });
  k.display(s, "!!disp", [["What's\n", 0], ["next", 1]], 1.0, 0.9, 4.5, 2.4, { fs: 56, color: A.onPc, hi: A.primary });
  k.T(s, "!!lede", "Three releases, one a month. Each ships with its own update deck, built like this one.", 1.0, 3.4, 4.0, 1.3, { fontSize: 16, color: A.onPc });
  k.box(s, "!!q", 1.0, 5.3, 2.8, 0.8, A.primary, { r: 0.24 });
  C(s, "!!qT", "?   Questions", 1.0, 5.3, 2.8, 0.8, { fontSize: 18, bold: true, color: "FFFFFF" });
  stack(s, true);
  k.shape(s, "!!org", "clover4", ORG.x, ORG.y, ORG.d, ORG.d, A.tc, { rot: 45 });
  C(s, "!!orgT", "Planning", ORG.x, ORG.y, ORG.d, ORG.d, { fontSize: 12, bold: true, color: A.onTc });
  seed(s, CX, CY);
  note(s, "the last tile opens into the roadmap", ["Container transform (tile -> stage)", "Shape morph (organic shape)", "Dynamic colour (amber)", "FAB (extended)"], [9, 15]);

  // ===== 18 close: the rings open once more around the last drop =====
  k.sc = B;
  s = k.page(B.surface, { ms: 1500 });
  rings(s, CX, CY, OPEN);
  core(s, CX, CY, 4.0, "Thank\nyou", 40);
  C(s, "!!date", "Daybook 2.0  ·  questions welcome", CX - 3, 6.35, 6, 0.4, { fontSize: 13, color: B.onVar });
  note(s, "the talk ends where it began: one drop, open rings", ["Shape morph (rings)", "Fade through"], []);

  // ===== 19 index: every micro-transition and Material pattern, with the slides that use it =====
  const miss = MICRO.map((_, i) => i + 1).filter((i) => !USED.micro[i]);
  if (miss.length) throw new Error("micro-transitions not used: " + miss.join(", "));
  s = k.page(B.surface, { ms: 1000 });
  k.T(s, "!!ixT", "Where each transition plays", L, 0.45, 9, 0.6, { fontSize: 26, bold: true, valign: "middle" });
  k.T(s, "!!ixS", "Every slide's note names its concept, its Material patterns and its micro-transitions; this is the same, by transition",
    L, 1.02, 12, 0.35, { fontSize: 13, color: B.onVar });
  const row = (nm, x, y, w, a, b, c) => k.T(s, nm, [{ text: a + "  ", options: { bold: true, color: B.primary } }, { text: b, options: { color: B.on } },
    { text: "   slide " + c, options: { color: B.onVar } }], x, y, w, 0.42, { fontSize: 12.5, valign: "middle" });
  k.box(s, "!!ixA", L, 1.55, 7.35, 5.2, B.low, { r: SHAPE.xl });
  MICRO.forEach((m, i) => row(`!!ixM${i}`, L + 0.3 + Math.floor(i / 10) * 3.55, 1.75 + (i % 10) * 0.48, 3.5,
    String(i + 1).padStart(2, "0"), m.replace(" (FAB menu)", ""), USED.micro[i + 1].join(", ")));
  k.box(s, "!!ixB", 8.15, 1.55, R - 8.15, 5.2, B.pc, { r: SHAPE.xl });
  k.T(s, "!!ixBH", "Material patterns", 8.45, 1.75, 4, 0.4, { fontSize: 15, bold: true, color: B.onPc });
  const MAT = {};
  Object.entries(USED.mat).forEach(([m, ns]) => { const key = m.replace(/ \(.*\)$/, ""); MAT[key] = (MAT[key] || []).concat(ns); });
  Object.entries(MAT).sort((a, b) => b[1].length - a[1].length).slice(0, 20).forEach(([m, ns], i) =>
    k.T(s, `!!ixP${i}`, [{ text: m, options: { color: B.onPc } }, { text: "   " + [...new Set(ns)].sort((a, b) => a - b).join(", "), options: { color: B.primary, bold: true } }],
      8.45, 2.15 + i * 0.225, R - 8.45 - 0.2, 0.225, { fontSize: 10, valign: "middle" }));
  note(s, "an index for re-using this deck as a template", ["Lists"], []);

  await pres.writeFile({ fileName: OUT });
  fs.writeFileSync(SPEC_OUT, JSON.stringify(SPEC, null, 1) + "\n");
  console.log("wrote", OUT, "slides", N, "spec", SPEC_OUT);
  console.log("micro", JSON.stringify(USED.micro));
  console.log("material", JSON.stringify(MAT));
}
build().catch((e) => { console.error(e); process.exit(1); });
