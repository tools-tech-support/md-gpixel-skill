// Example 2 ("Dial"): a 7-slide product tour that turns a four-part dial with PowerPoint Morph (see DECK.md).
// Made-up product ("Daybook"), the screens of ripple-showcase re-rendered in an M3 blue (shots.mjs ... blue).
// The moves, learned from a "steel blue" Morph template and redrawn in the MD-GPixel look:
//   banner slide-out (1-2, 6-7) · dial turns 90° per section, the active part takes the colour (2-6)
//   pointer + hub number change in place · card stack: the old card leaves up, the new one rises (3-6)
//   fade-up stagger: the agenda labels appear one after another after the Morph (slide 2, spec.json "entrances")
// Build: npm install && bash build.sh   (pptxgenjs -> harden.py -> morph.py -> check_morph.py)
const path = require("path");
const pptxgen = require("pptxgenjs");

const OUT = process.argv[2] || path.join(__dirname, "dial-showcase-raw.pptx");
const IMG = path.join(__dirname, "img");
const F = "Segoe UI";
// Material roles from a blue seed (0061A4); tertiary kept teal, not violet
const M = {
  primary: "0061A4", onPrimary: "FFFFFF", pc: "D1E4FF", onPc: "001D36", tertiary: "006876", tc: "C4ECF6", onTc: "001F25",
  surface: "F8F9FF", low: "F2F3FA", cont: "ECEEF4", high: "E1E3EA", lowest: "FFFFFF",
  on: "191C20", onVar: "42474E", outVar: "C2C7CF", hero: "003258",
};
const W = 13.333, H = 7.5, CX = W / 2, CY = H / 2, L = 0.6, R = W - 0.6;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: F, bodyFontFace: F };
pres.title = "Daybook 2.0 · product tour (MD-GPixel Morph example: Dial)";
pres.author = "MD-GPixel";
const S = pres.shapes;

// ---------- helpers: fresh option objects every call (pptxgenjs mutates them) ----------
function T(s, name, text, x, y, w, h, o = {}) {
  s.addText(text, Object.assign({ objectName: name, x, y, w, h, fontFace: F, fontSize: 14, color: M.on, margin: 0, valign: "top", isTextBox: true, fit: "none" }, o));
}
function box(s, name, x, y, w, h, fill, o = {}) {
  s.addShape(S.ROUNDED_RECTANGLE, { objectName: name, x, y, w, h, rectRadius: o.r === undefined ? 0.2 : o.r,
    fill: { color: fill }, line: o.line ? { color: o.line, width: 1 } : { type: "none" } });
}
function pill(s, name, text, x, y, w, h, fg, bg, fs = 12) {
  s.addText(text, { objectName: name, shape: S.ROUNDED_RECTANGLE, rectRadius: h / 2, x, y, w, h, fill: { color: bg }, line: { type: "none" },
    fontFace: F, fontSize: fs, bold: true, color: fg, align: "center", valign: "middle", margin: 0 });
}
const shot = (s, name, file, x, y, w, h) => s.addImage({ objectName: name, path: path.join(IMG, file), x, y, w, h });
const norm = (a) => ((a % 360) + 360) % 360;

// ---------- the dial: four block arcs drawn at the top and turned into place ----------
// Every part has the SAME geometry (the top quarter) and differs only by rotation, so Morph turns them.
// Part i sits at angle (i * 90 + turn) clockwise from 12 o'clock; turn -90 per section = the dial turns back
// one notch and the next part arrives under the pointer. Shortest path: 0 -> 270 turns -90, not +270.
const THICK = 0.42, SPAN = 82;
function dial(s, cx, cy, d, turn, active, o = {}) {
  const r = d / 2;
  s.addShape(S.OVAL, { objectName: "!!ring", x: cx - r - 0.28, y: cy - r - 0.28, w: d + 0.56, h: d + 0.56,
    fill: { color: "FFFFFF", transparency: 100 }, line: { color: M.outVar, width: 1.25 } });
  for (let i = 0; i < 4; i++) {
    const on = active === -1 || active === i;
    s.addShape(S.BLOCK_ARC, { objectName: `!!seg${i}`, x: cx - r, y: cy - r, w: d, h: d, rotate: norm(i * 90 + turn),
      angleRange: [270 - SPAN / 2, 270 + SPAN / 2], arcThicknessRatio: THICK,
      fill: { color: on ? (active === -1 ? [M.primary, M.hero, M.tertiary, "2E6FA8"][i] : M.primary) : M.high }, line: { type: "none" } });
  }
  // part numbers ride on the parts (straight-line glide between slides, like the template's icons)
  const rm = r * (1 - THICK / 2), nd = Math.max(0.36, d * 0.1);
  for (let i = 0; i < 4; i++) {
    const a = ((i * 90 + turn) * Math.PI) / 180, on = active === -1 || active === i;
    T(s, `!!n${i}`, String(i + 1), cx + rm * Math.sin(a) - nd / 2, cy - rm * Math.cos(a) - nd / 2, nd, nd,
      { align: "center", valign: "middle", bold: true, fontSize: Math.round(nd * 40), color: on ? "FFFFFF" : M.onVar });
  }
  const hd = d * 0.44;
  s.addShape(S.OVAL, { objectName: "!!hub", x: cx - hd / 2, y: cy - hd / 2, w: hd, h: hd, fill: { color: o.hubFill || M.pc }, line: { type: "none" } });
  T(s, "!!hubTxt", o.hub || "", cx - hd / 2, cy - hd / 2, hd, hd, { align: "center", valign: "middle", bold: true,
    fontSize: o.hubFs || Math.round(hd * 16), color: M.onPc, lineSpacingMultiple: 0.9 });
  // pointer above the dial: a small triangle turned to point down (only while a part is active)
  const pw = 0.46;
  s.addShape(S.ISOSCELES_TRIANGLE, { objectName: "!!ptr", x: cx - pw / 2, y: cy - r - 0.28 - 0.42, w: pw, h: 0.34, rotate: 180,
    fill: { color: M.primary, transparency: active >= 0 ? 0 : 100 }, line: { type: "none" } });
}

// ---------- the banner: a card that covers the dial on the title slide and slides out to the left ----------
function banner(s, x, lines) {
  box(s, "!!banner", x, 0.62, 7.9, 6.26, M.lowest, { r: 0.42, line: M.outVar });
  T(s, "!!bo", lines[0], x + 0.7, 1.55, 6.6, 0.45, { fontSize: 16, bold: true, color: M.primary });
  T(s, "!!bt", lines[1], x + 0.7, 2.05, 6.6, 1.9, { fontSize: 54, bold: true, lineSpacingMultiple: 0.9 });
  T(s, "!!bs", lines[2], x + 0.7, 4.05, 6.4, 0.9, { fontSize: 18, color: M.onVar });
  pill(s, "!!bp", lines[3], x + 0.7, 5.35, 3.7, 0.56, M.onPc, M.pc, 14);
}

// ---------- the card stack: one card per section; the old card leaves up, the next waits below ----------
const RATIO = 735 / 1440;
const CARDS = [
  { shot: "home.png", t: "Home is a bento board", b: "The big tile is the next step; done steps turn grey, later steps keep an outline." },
  { shot: "home-dark.png", t: "Night theme from the same seed", b: "Every role flips together, so night shifts get the same board without glare." },
  { shot: "till.png", t: "A calmer till", b: "Nine keys on one screen, the total in one place, payment one tap away.", ratio: 0.75 },
  { shot: "store.png", t: "Rolled out in four weeks", b: "First branches on 14 March, every branch in April, old screens retired." },
];
const CARD = { x: L, w: 6.9, h: 5.55, y: 1.55 };
function card(s, i, y) {
  const c = CARDS[i], iw = CARD.w - 0.5, ih = Math.min(iw * (c.ratio || RATIO), 3.55), x = CARD.x;
  box(s, `!!card${i}`, x, y, CARD.w, CARD.h, M.lowest, { r: 0.36, line: M.outVar });
  shot(s, `!!s-card${i}`, c.shot, x + (CARD.w - (ih / (c.ratio || RATIO))) / 2, y + 0.25, ih / (c.ratio || RATIO), ih);
  T(s, `!!ct${i}`, c.t, x + 0.35, y + ih + 0.5, CARD.w - 0.7, 0.5, { fontSize: 20, bold: true });
  T(s, `!!cb${i}`, c.b, x + 0.35, y + ih + 1.0, CARD.w - 0.7, 0.75, { fontSize: 13.5, color: M.onVar });
}
const CLOSE = ["Thank you", "Questions?", "Daybook 2.0 · four changes", "Out on 14 March"];
const SECTIONS = ["Home board", "Night theme", "Till app", "Rollout"];
const page = () => { const s = pres.addSlide(); s.background = { color: M.surface }; return s; };

function build() {
  // 1 title: the dial waits, half covered, behind the banner
  let s = page();
  dial(s, 9.75, CY, 7.0, 45, -1);
  banner(s, L, ["Product tour", "Daybook 2.0", "Four changes, one turn of the dial", "Out on 14 March"]);

  // 2 outline: the banner slides out left; the dial turns one notch and centres; labels fade up one by one
  s = page();
  banner(s, -8.6, ["Product tour", "Daybook 2.0", "Four changes, one turn of the dial", "Out on 14 March"]);
  dial(s, CX, 4.0, 4.3, -45, -1, { hub: "4 parts", hubFs: 16 });
  T(s, "!!title", "What changed", L, 0.45, 8, 0.65, { fontSize: 30, bold: true, valign: "middle" });
  const LAB = [[L, 1.55, "l"], [R - 3.7, 1.55, "r"], [R - 3.7, 5.2, "r"], [L, 5.2, "l"]];
  const DESC = ["today's steps at a glance", "same board after dark", "nine keys, one screen", "four weeks, all branches"];
  LAB.forEach(([x, y, al], i) => T(s, `!!lab${i}`, [
    { text: `0${i + 1}`, options: { fontSize: 26, bold: true, color: M.primary, breakLine: true } },
    { text: SECTIONS[i], options: { fontSize: 18, bold: true, breakLine: true } },
    { text: DESC[i], options: { fontSize: 13, color: M.onVar } },
  ], x, y, 3.7, 1.4, { align: al === "r" ? "right" : "left" }));

  // 3-6 sections: the dial sits right and turns one notch per slide; the card stack moves up
  for (let k = 0; k < 4; k++) {
    s = page();
    dial(s, 10.05, 4.15, 4.6, -90 * k, k, { hub: `0${k + 1}`, hubFs: 30 });
    T(s, "!!title", SECTIONS[k], L, 0.42, 7.2, 0.65, { fontSize: 30, bold: true, valign: "middle" });
    T(s, "!!sub", `Part ${k + 1} of 4`, L, 1.0, 7.2, 0.4, { fontSize: 14, color: M.onVar });
    if (k > 0) card(s, k - 1, -6.2);     // the previous card leaves through the top
    card(s, k, CARD.y);
    if (k < 3) card(s, k + 1, H + 0.6);  // the next card waits below the slide
    else banner(s, -8.6, CLOSE);         // the banner waits off the left edge, so it glides back on slide 7
  }

  // 7 close: the banner slides back in, the dial turns once more and lights up whole
  s = page();
  card(s, 3, -6.2);
  dial(s, 9.75, CY, 7.0, 45, -1);
  banner(s, L, CLOSE);

  return pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));
}
build().catch((e) => { console.error(e); process.exit(1); });
