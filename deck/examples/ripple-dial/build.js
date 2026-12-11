// Example 3 ("Ripple + Dial"): both motion styles in one 10-slide deck (see DECK.md).
// Made-up product ("Daybook"), the blue screens of dial-showcase. How the two styles meet:
//   1-2  ripple: a drop opens into rings (style 1); the dial's four parts wait, folded, under the drop
//   3    the rings condense onto the dial; the parts open around the drop, which becomes the hub; labels fade up
//   4    the dial moves right and turns part 1 under the pointer; the first card rises (style 2 card stack)
//   5    the dial shrinks into the section badge; the picture zooms past the edges with numbered markers (style 1)
//   6-8  the dial comes back, one notch per section; cards leave up, new cards rise (style 2)
//   9-10 the rings open again around "Thank you" while the parts fold away, then all folds back into the drop
// Build: npm install && bash build.sh   (pptxgenjs -> harden.py -> morph.py -> check_morph.py)
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");

const OUT = process.argv[2] || path.join(__dirname, "ripple-dial-raw.pptx");
const IMG = path.join(__dirname, "..", "dial-showcase", "img"); // shared with example 2
const F = "Segoe UI";
const M = {
  primary: "0061A4", onPrimary: "FFFFFF", pc: "D1E4FF", onPc: "001D36", sc: "D7E3F7", tertiary: "006876", tc: "C4ECF6",
  surface: "F8F9FF", low: "F2F3FA", cont: "ECEEF4", high: "E1E3EA", lowest: "FFFFFF",
  on: "191C20", onVar: "42474E", outVar: "C2C7CF", hero: "003258",
};
const W = 13.333, H = 7.5, CX = W / 2, CY = H / 2, L = 0.6, R = W - 0.6;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: F, bodyFontFace: F };
pres.title = "Daybook 2.0 · product tour (MD-GPixel Morph example: Ripple + Dial)";
pres.author = "MD-GPixel";
const S = pres.shapes;

function T(s, name, text, x, y, w, h, o = {}) {
  s.addText(text, Object.assign({ objectName: name, x, y, w, h, fontFace: F, fontSize: 14, color: M.on, margin: 0, valign: "top", isTextBox: true, fit: "none" }, o));
}
function box(s, name, x, y, w, h, fill, o = {}) {
  s.addShape(S.ROUNDED_RECTANGLE, { objectName: name, x, y, w, h, rectRadius: o.r === undefined ? 0.2 : o.r,
    fill: { color: fill }, line: o.line ? { color: o.line, width: 1 } : { type: "none" } });
}
const shot = (s, name, file, x, y, w, h) => s.addImage({ objectName: name, path: path.join(IMG, file), x, y, w, h });
function dot(s, name, n, cx, cy, d = 0.5, fill = M.primary, fs = 14) {
  s.addText(String(n), { objectName: name, shape: S.OVAL, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { color: fill },
    line: { color: "FFFFFF", width: 2 }, fontFace: F, fontSize: fs, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
}
const norm = (a) => ((a % 360) + 360) % 360;

// ---------- style 1: rings + the cookie drop ----------
const RING = [{ n: "!!r1", c: M.low }, { n: "!!r2", c: M.cont }, { n: "!!r3", c: M.high }, { n: "!!r4", c: M.sc }, { n: "!!r5", c: "FFFFFF" }];
function rings(s, cx, cy, ds, o = {}) {
  RING.forEach((r, i) => s.addShape(S.OVAL, { objectName: r.n, x: cx - ds[i] / 2, y: cy - ds[i] / 2, w: ds[i], h: ds[i],
    fill: { color: r.c, transparency: o.tr || 0 }, line: { type: "none" } }));
}
const SEED = [0.34, 0.34, 0.34, 0.34, 0.34], OPEN = [14.6, 12.0, 9.5, 7.2, 5.4];
let COOKIE;
async function cookiePng(color, px = 800, n = 9, depth = 0.075) {
  const pts = [];
  for (let i = 0; i < 720; i++) {
    const th = (i / 720) * 2 * Math.PI, r = 50 * (1 - depth) + 50 * depth * Math.cos(n * th);
    pts.push(`${(50 + r * Math.cos(th - Math.PI / 2)).toFixed(2)},${(50 + r * Math.sin(th - Math.PI / 2)).toFixed(2)}`);
  }
  const file = path.join(__dirname, ".cookie.png");
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100"><polygon points="${pts.join(" ")}" fill="#${color}"/></svg>`)).png().toFile(file);
  return file;
}
function core(s, cx, cy, d, text, fs) {
  s.addImage({ objectName: "!!core", path: COOKIE, x: cx - d / 2, y: cy - d / 2, w: d, h: d });
  T(s, "!!coreTxt", text, cx - d / 2, cy - d / 2, d, d, { align: "center", valign: "middle", fontSize: fs, bold: true, color: "FFFFFF", lineSpacingMultiple: 0.9 });
}

// ---------- style 2: the dial (same geometry for every part, only the rotation differs) ----------
const THICK = 0.42, SPAN = 82;
function dial(s, cx, cy, d, turn, active, o = {}) {
  const r = d / 2;
  s.addShape(S.OVAL, { objectName: "!!ring", x: cx - r - d * 0.06, y: cy - r - d * 0.06, w: d * 1.12, h: d * 1.12,
    fill: { color: "FFFFFF", transparency: 100 }, line: { color: M.outVar, width: 1.25, transparency: o.ringTr || 0 } });
  for (let i = 0; i < 4; i++) {
    const on = active === -1 || active === i;
    s.addShape(S.BLOCK_ARC, { objectName: `!!seg${i}`, x: cx - r, y: cy - r, w: d, h: d, rotate: norm(i * 90 + turn),
      angleRange: [270 - SPAN / 2, 270 + SPAN / 2], arcThicknessRatio: THICK,
      fill: { color: on ? (active === -1 ? [M.primary, M.hero, M.tertiary, "2E6FA8"][i] : M.primary) : M.high }, line: { type: "none" } });
  }
  const rm = r * (1 - THICK / 2), nd = d * 0.1;
  for (let i = 0; i < 4; i++) {
    const a = ((i * 90 + turn) * Math.PI) / 180, on = active === -1 || active === i;
    T(s, `!!n${i}`, String(i + 1), cx + rm * Math.sin(a) - nd / 2, cy - rm * Math.cos(a) - nd / 2, nd, nd,
      { align: "center", valign: "middle", bold: true, fontSize: Math.max(5, Math.round(nd * 40)), color: on ? "FFFFFF" : M.onVar });
  }
  const pw = Math.max(0.12, d * 0.1);
  s.addShape(S.ISOSCELES_TRIANGLE, { objectName: "!!ptr", x: cx - pw / 2, y: cy - r * 1.12 - pw * 0.85, w: pw, h: pw * 0.74, rotate: 180,
    fill: { color: M.primary, transparency: active >= 0 ? 0 : 100 }, line: { type: "none" } });
  // the hub is the ripple's drop (style 1's one expressive shape)
  core(s, cx, cy, o.hubD || d * 0.44, o.hub || "", o.hubFs || Math.max(6, Math.round(d * 6))); // hubD: a drop bigger than the folded dial
}

// ---------- style 2: card stack ----------
const RATIO = 735 / 1440;
const CARDS = [
  { shot: "home.png", t: "Home is a bento board", b: "The big tile is the next step; done steps turn grey, later steps keep an outline." },
  { shot: "home-dark.png", t: "Night theme from the same seed", b: "Every role flips together, so night shifts get the same board without glare." },
  { shot: "till.png", t: "A calmer till", b: "Nine keys on one screen, the total in one place, payment one tap away.", ratio: 0.75 },
  { shot: "store.png", t: "Rolled out in four weeks", b: "First branches on 14 March, every branch in April, old screens retired." },
];
const CARD = { x: L, w: 6.9, h: 5.55, y: 1.55 };
function card(s, i, y) {
  const c = CARDS[i], k = c.ratio || RATIO, ih = Math.min((CARD.w - 0.5) * k, 3.55), iw = ih / k, x = CARD.x;
  box(s, `!!card${i}`, x, y, CARD.w, CARD.h, M.lowest, { r: 0.36, line: M.outVar });
  shot(s, `!!s-card${i}`, c.shot, x + (CARD.w - iw) / 2, y + 0.25, iw, ih);
  T(s, `!!ct${i}`, c.t, x + 0.35, y + ih + 0.5, CARD.w - 0.7, 0.5, { fontSize: 20, bold: true });
  T(s, `!!cb${i}`, c.b, x + 0.35, y + ih + 1.0, CARD.w - 0.7, 0.75, { fontSize: 13.5, color: M.onVar });
}
const SECTIONS = ["Home board", "Night theme", "Till app", "Rollout"];
const page = () => { const s = pres.addSlide(); s.background = { color: M.surface }; return s; };
const DX = 10.05, DY = 4.15, DD = 4.6; // the dial's place on section slides

async function build() {
  COOKIE = await cookiePng(M.primary);

  // 1 seed: one drop (auto-advances); the dial is folded inside it
  let s = page();
  rings(s, CX, CY, SEED);
  dial(s, CX, CY, 0.4, 45, -1, { ringTr: 100, hubD: 0.5 });

  // 2 ripple
  s = page();
  rings(s, CX, CY, OPEN);
  dial(s, CX, CY, 1.2, 45, -1, { ringTr: 100, hubD: 4.0, hub: "Product\ntour", hubFs: 34 });

  // 3 the rings condense onto the dial, the drop becomes the hub, the agenda fades up
  s = page();
  rings(s, CX, 4.0, [5.2, 5.05, 4.9, 4.75, 4.6], { tr: 100 });
  dial(s, CX, 4.0, 4.3, -45, -1, { hub: "4 parts", hubFs: 15 });
  T(s, "!!title", "What changed", L, 0.45, 8, 0.65, { fontSize: 30, bold: true, valign: "middle" });
  const DESC = ["today's steps at a glance", "same board after dark", "nine keys, one screen", "four weeks, all branches"];
  [[L, 1.55, "l"], [R - 3.7, 1.55, "r"], [R - 3.7, 5.2, "r"], [L, 5.2, "l"]].forEach(([x, y, al], i) => T(s, `!!lab${i}`, [
    { text: `0${i + 1}`, options: { fontSize: 26, bold: true, color: M.primary, breakLine: true } },
    { text: SECTIONS[i], options: { fontSize: 18, bold: true, breakLine: true } },
    { text: DESC[i], options: { fontSize: 13, color: M.onVar } },
  ], x, y, 3.7, 1.4, { align: al === "r" ? "right" : "left" }));

  // 4 section 1: dial right, part 1 under the pointer, first card rises
  s = page();
  dial(s, DX, DY, DD, 0, 0, { hub: "01", hubFs: 28 });
  T(s, "!!title", SECTIONS[0], L, 0.42, 7.2, 0.65, { fontSize: 30, bold: true, valign: "middle" });
  T(s, "!!sub", "Part 1 of 4", L, 1.0, 7.2, 0.4, { fontSize: 14, color: M.onVar });
  card(s, 0, CARD.y);

  // 5 zoom: the dial shrinks into the badge, the card's picture zooms past the edges, markers land on it
  s = page();
  dial(s, L + 0.62, 0.95, 1.24, 0, 0, { hub: "01", hubFs: 12 });
  T(s, "!!title", "Home shows today's work at a glance", 2.2, 0.62, 10.5, 0.65, { fontSize: 28, bold: true, valign: "middle" });
  const ZW = 16, ZX = 4.75, ZY = 1.75, k = ZW / 1440;
  shot(s, "!!s-card0", "home.png", ZX, ZY, ZW, ZW * RATIO);
  [["Status strip", "branch · day · steps 2 / 4", 117, 187], ["Hero tile", "the next step + a start button", 485, 262], ["Status colours", "grey done · amber next · outline later", 714, 262]]
    .forEach(([a, b, px, py], i) => {
      const y = 2.0 + i * 1.62;
      box(s, `!!pb${i}`, L, y, 3.85, 1.42, M.lowest, { r: 0.28, line: M.outVar });
      T(s, `!!pt${i}`, a, L + 0.82, y + 0.22, 2.9, 0.42, { fontSize: 16, bold: true });
      T(s, `!!ps${i}`, b, L + 0.82, y + 0.64, 2.9, 0.66, { fontSize: 12.5, color: M.onVar });
      dot(s, `!!m${i + 1}`, i + 1, L + 0.45, y + 0.46);
      dot(s, `!!z${i + 1}`, i + 1, ZX + px * k, ZY + py * k, 0.5, M.tertiary);
    });
  card(s, 1, H + 0.6);

  // 6-8 sections 2-4: the dial returns and turns one notch per slide; cards leave up and rise
  for (let n = 1; n < 4; n++) {
    s = page();
    dial(s, DX, DY, DD, -90 * n, n, { hub: `0${n + 1}`, hubFs: 28 });
    T(s, "!!title", SECTIONS[n], L, 0.42, 7.2, 0.65, { fontSize: 30, bold: true, valign: "middle" });
    T(s, "!!sub", `Part ${n + 1} of 4`, L, 1.0, 7.2, 0.4, { fontSize: 14, color: M.onVar });
    if (n === 1) shot(s, "!!s-card0", "home.png", ZX, -9.6, ZW, ZW * RATIO); // the zoomed picture flies up
    else card(s, n - 1, -6.2);
    card(s, n, CARD.y);
    if (n < 3) card(s, n + 1, H + 0.6);
    else rings(s, DX, DY, [5.2, 5.05, 4.9, 4.75, 4.6], { tr: 100 }); // rings wait, invisible, on the dial
  }

  // 9 close: the rings open again around the drop; the parts fold back into it
  s = page();
  card(s, 3, -6.2);
  rings(s, CX, CY, OPEN.map((d) => d * 0.92));
  dial(s, CX, CY, 1.2, 45, -1, { ringTr: 100, hubD: 3.6, hub: "Thank\nyou", hubFs: 34 });
  T(s, "!!date", "Daybook 2.0 · out on 14 March", CX - 3, 6.55, 6, 0.45, { align: "center", fontSize: 15, bold: true, color: M.primary });

  // 10 everything folds back into the drop the deck began with
  s = page();
  rings(s, CX, CY, SEED);
  dial(s, CX, CY, 0.4, 45, -1, { ringTr: 100, hubD: 0.5 });

  await pres.writeFile({ fileName: OUT });
  fs.rmSync(path.join(__dirname, ".cookie.png"), { force: true });
  console.log("wrote", OUT);
}
build().catch((e) => { console.error(e); process.exit(1); });
