// Style 3 "Harmony", Material You: one Material motion language that harmonises three sources (see DECK.md):
//   the earlier Morph decks (ripple, dial notches, a card that becomes a detail), two reference sites (a bento of
//   numbered section tiles, full-colour scenes per chapter, words on a highlight block, a dashed path the eye
//   follows), and Material You itself. Motion is TRANSFORM: one tile becomes the stage, the stage takes each
//   chapter's colour, shapes morph in place; content fades through. 8 slides:
//   1   bento: the hero tile and four section tiles, each in its own tonal scheme, fade in one by one
//   2   a press ripples tile 1 in place, and the tile becomes the stage (container transform); the other tiles
//       and the hero fade out, the chapter rail fades in
//   3   the screen frame on the stage transforms into a large frame for a closer look; numbered badges mark it
//   4-6 the stage keeps its bounds and takes the next chapter's colour (dynamic colour); the chapter shape morphs
//       in place (cookie, clover, sunny, flower), the dial gains a quarter, the rail's active shape fills in
//   7   the stage folds back into tile 1 of the bento; the other tiles and the hero fade back in, each tile done
//   8   the hero tile becomes one FAB; its ripple says goodbye
// Build: npm install && bash build.sh   (pptxgenjs -> harden.py -> morph.py -> check_morph.py)
const path = require("path");
const pptxgen = require("pptxgenjs");
const K = require("../../lib/m3deck.cjs");

const OUT = process.argv[2] || path.join(__dirname, "harmony-raw.pptx");
const GREEN = (f) => path.join(__dirname, "..", "ripple-showcase", "img", f);
const BLUE = (f) => path.join(__dirname, "..", "dial-showcase", "img", f);
const SC = K.SCHEMES;
const { W, H } = K;
const CX = W / 2, CY = H / 2, M = 0.35, GAP = 0.16;
const RATIO = 735 / 1440;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: "Segoe UI", bodyFontFace: "Segoe UI" };
pres.title = "Daybook 2.0 · product tour (Material Morph example: Harmony)";
pres.author = "Material design reference";
const k = K.kit(pres, { scheme: SC.blue });
const N0 = SC.blue; // neutral frame colours for the bento page

const SEC = [
  { sc: SC.green, shape: "cookie4", t: "Home board", over: "today's steps at a glance", shot: GREEN("home.png"), ratio: RATIO,
    d1: "The home board", d2: "says what's next", body: "Done steps turn grey, the next step is the big tile, later steps keep an outline.",
    chips: ["Status strip", "Hero tile", "Status colours"] },
  { sc: SC.blue, shape: "clover4", t: "Night theme", over: "same board after dark", shot: BLUE("home-dark.png"), ratio: RATIO,
    d1: "One seed,", d2: "two themes", body: "Every colour role flips together, so a night shift keeps the same board without glare.",
    chips: ["Dark scheme", "Same layout"] },
  { sc: SC.amber, shape: "sunny", t: "Till app", over: "nine keys, one screen", shot: BLUE("till.png"), ratio: 0.75,
    d1: "A calmer", d2: "till", body: "Nine keys on one screen, the total in one place, payment one tap away.",
    chips: ["0.4 s to a sale", "9 keys"] },
  { sc: SC.teal, shape: "flower", t: "Rollout", over: "four weeks, every branch", shot: BLUE("store.png"), ratio: RATIO,
    d1: "Every branch", d2: "in four weeks", body: "First branches on 14 March, a feedback round in week 2, every branch in April.",
    chips: [] },
];

// ---------- geometry ----------
const HERO = { x: M, y: M, w: 5.05, h: H - 2 * M };
const GRID = [0, 1, 2, 3].map((i) => ({ x: 5.56 + (i % 2) * (3.6 + GAP), y: M + Math.floor(i / 2) * (3.32 + GAP), w: 3.58, h: 3.32 }));
const STAGE = { x: M, y: M, w: 11.3, h: H - 2 * M };          // tile 1 transformed; the same bounds for every chapter
const RAILX = STAGE.x + STAGE.w + 0.42, RAILW = W - M - (STAGE.x + STAGE.w + 0.2);
const FRAME1 = { x: 6.0, y: 1.0, w: 5.15, h: 3.9 };           // the screen frame in chapter 1
const FRAME = { x: 5.9, y: 0.85, w: 5.35, h: 4.35 };          // and in chapters 2-4, after the closer look
const LOOK = { x: 4.55, y: 0.75, w: 6.75, h: 6.0 };           // the same frame, opened for a closer look
const DIAL = { cx: STAGE.x + 1.45, cy: 6.0, d: 1.3 };          // the chapter dial, bottom left of the stage

// a section tile in the bento (the grid state)
function tile(s, i, box) {
  const c = SEC[i].sc;
  k.box(s, `!!tile${i}`, box.x, box.y, box.w, box.h, c.pc, { r: K.SHAPE.xxl });
  k.T(s, `!!tt${i}`, [{ text: `0${i + 1}`, options: { fontSize: 14, bold: true, color: c.primary, breakLine: true } },
    { text: SEC[i].t, options: { fontSize: 22, bold: true, color: c.onPc } }], box.x + 0.35, box.y + 0.32, box.w - 0.7, 0.9);
  k.badgeShape(s, `!!sh${i}`, SEC[i].shape, box.x + box.w - 1.25, box.y + box.h - 1.2, 1.75, c.primary, String(i + 1), { fs: 54 });
}
function heroTile(s, box, lines, frac) {
  k.box(s, "!!hero", box.x, box.y, box.w, box.h, N0.inv, { r: K.SHAPE.xxl });
  k.T(s, "!!heroO", lines[0], box.x + 0.55, box.y + 0.6, box.w - 1, 0.4, { fontSize: 15, bold: true, color: N0.invPrimary });
  k.display(s, "!!heroD", [[lines[1] + "\n", 0], [lines[2], 1]], box.x + 0.55, box.y + 1.1, box.w - 0.9, 2.3,
    { fs: 50, color: N0.onInv, hi: N0.invPrimary });
  k.T(s, "!!heroS", lines[3], box.x + 0.55, box.y + 3.5, box.w - 1.1, 0.9, { fontSize: 15, color: N0.onInv });
  k.wavy(s, "!!prog", box.x + 0.55, box.y + 4.75, box.w - 1.1, frac, { color: N0.invPrimary, track: "4A4D52" });
  k.fab(s, "!!cta", box.x + 0.55, box.y + box.h - 1.35, 2.9, 0.8, lines[4], { fill: N0.invPrimary, color: "003258", fs: 15 });
}
// the chapter rail at the right: one expressive shape per chapter; the active one is filled, the others tonal
function rail(s, active) {
  SEC.forEach((p, j) => {
    const d = 0.78, cy = 1.2 + j * 1.35, on = j === active;
    k.shape(s, `!!r${j}`, p.shape, RAILX + (RAILW - d) / 2 - 0.2, cy - d / 2, d, d, on ? p.sc.primary : N0.highest);
  });
}
// the stage: tile 1's surface in the chapter's colour, with the chapter dial (circular progress + morphing hub)
function stage(s, i) {
  const c = SEC[i].sc;
  k.box(s, "!!tile0", STAGE.x, STAGE.y, STAGE.w, STAGE.h, c.pc, { r: K.SHAPE.xxl });
  k.ring(s, "!!dial", DIAL.cx, DIAL.cy, DIAL.d, (i + 1) / 4, { lw: 6, color: c.primary, track: "FFFFFF" });
  k.badgeShape(s, "!!hub", SEC[i].shape, DIAL.cx, DIAL.cy, 0.82, c.primary, `0${i + 1}`, { fs: 20 });
  rail(s, i);
}
// chapter content (fades through on the stage)
function section(s, i) {
  const p = SEC[i], c = p.sc, X = STAGE.x + 0.65, Y = STAGE.y;
  k.sc = c;
  k.T(s, `!!ov${i}`, `Part ${i + 1} of 4  ·  ${p.over}`, X, Y + 0.6, 5.2, 0.4, { fontSize: 15, bold: true, color: c.primary });
  k.T(s, `!!d1${i}`, p.d1, X, Y + 1.05, 5.0, 0.8, { fontSize: 42, color: c.onPc, fontFace: "Segoe UI Light", valign: "middle" });
  const hw = Math.min(5.0, 0.45 + p.d2.length * 0.29);
  k.box(s, `!!hl${i}`, X - 0.1, Y + 1.88, hw, 0.84, c.primary, { r: K.SHAPE.md });
  k.T(s, `!!d2${i}`, p.d2, X + 0.1, Y + 1.88, hw - 0.15, 0.84, { fontSize: 38, bold: true, color: c.onPrimary, valign: "middle" });
  k.T(s, `!!body${i}`, p.body, X, Y + 3.0, 4.6, 1.0, { fontSize: 15, color: c.onPc });
  const F = i === 0 ? FRAME1 : FRAME;
  k.box(s, "!!frame", F.x, F.y, F.w, F.h, "FFFFFF", { r: K.SHAPE.xl });
  k.crop(s, `!!s-sec${i}`, p.shot, F.x + 0.2, F.y + 0.2, F.w - 0.4, F.h - 0.4, p.ratio);
  if (p.chips.length) {
    let cx = X;
    p.chips.forEach((t, j) => { cx += k.chip(s, `!!c${i}${j}`, t, cx, Y + 4.35, { selected: j === 0, fill: c.primary === "805600" ? "F7DFBB" : undefined }) + 0.14; });
  }
}

function build() {
  const COVER = ["Product tour", "Daybook", "2.0", "Four changes in one Material language: tap a tile to open it.", "Open tour  →"];
  // 1 bento
  let s = k.page(N0.surface);
  heroTile(s, HERO, COVER, 0.02);
  SEC.forEach((_, i) => tile(s, i, GRID[i]));
  k.ripple(s, "!!rip", GRID[0].x + 1.2, GRID[0].y + 1.6, 0.3, SC.green.primary, 75); // the press point

  // 2 press + container transform: tile 1 becomes the stage; the rest fades out, the chapter fades in
  s = k.page(SC.green.surface);
  stage(s, 0);
  k.ripple(s, "!!rip", GRID[0].x + 1.2, GRID[0].y + 1.6, 16, SC.green.primary, 100); // grows in place and fades
  section(s, 0);

  // 3 a closer look: the frame on the stage transforms into a large frame; badges mark the parts
  s = k.page(SC.green.surface);
  k.sc = SC.green;
  stage(s, 0);
  const G = SC.green, X = STAGE.x + 0.65;
  k.T(s, "!!lookO", "Part 1 of 4  ·  a closer look", X, 0.95, 3.6, 0.4, { fontSize: 15, bold: true, color: G.primary });
  k.T(s, "!!lookH", "Up close", X, 1.4, 3.6, 0.8, { fontSize: 34, color: G.onPc, fontFace: "Segoe UI Light", valign: "middle" });
  ["Status strip: branch, day, steps", "Hero tile: the next step", "Status colours: done, next, later"].forEach((t, j) => {
    k.badge(s, `!!lm${j}`, j + 1, X + 0.2, 2.75 + j * 0.8, 0.4, { fill: G.primary });
    k.T(s, `!!lt${j}`, t, X + 0.55, 2.5 + j * 0.8, 3.0, 0.5, { fontSize: 14, color: G.onPc, valign: "middle" });
  });
  k.box(s, "!!frame", LOOK.x, LOOK.y, LOOK.w, LOOK.h, "FFFFFF", { r: K.SHAPE.xxl });
  const PW = LOOK.w - 0.5, z = PW / 800;
  k.shot(s, "!!s-look", path.join(__dirname, "..", "ripple-showcase", "img", "home-detail.png"), LOOK.x + 0.25, LOOK.y + 0.25, PW, PW * 659 / 800);
  [[117, 187], [485, 262], [714, 262]].forEach(([px, py], j) => k.badge(s, `!!m${j}`, j + 1, LOOK.x + 0.25 + px * z, LOOK.y + 0.25 + py * z, 0.5, { fill: G.primary }));

  // 4-6 the stage takes the next chapter's colour; the frame returns to its chapter size; content fades through
  for (let i = 1; i < 4; i++) {
    s = k.page(SEC[i].sc.surface);
    stage(s, i);
    section(s, i);
    if (i === 3) { // the rollout as a dashed path the eye follows (in place of chips)
      const c = SEC[3].sc, X3 = STAGE.x + 0.65, Y3 = STAGE.y + 4.2;
      s.addShape(pres.shapes.CUSTOM_GEOMETRY, { objectName: "!!path", x: X3 + 0.2, y: Y3 - 0.3, w: 4.3, h: 0.6, fill: { type: "none" },
        line: { color: c.outline, width: 2, dashType: "dash" },
        points: Array.from({ length: 41 }, (_, q) => ({ x: (4.3 * q) / 40, y: 0.3 - 0.28 * Math.sin((q / 40) * 2 * Math.PI) })) });
      [["14 Mar", 0], ["Week 2", 2.15], ["April", 4.3]].forEach(([t, dx], j) => {
        k.shape(s, `!!pm${j}`, "circle", X3 + 0.2 + dx - 0.17, Y3 - 0.17, 0.34, 0.34, c.primary);
        k.T(s, `!!pt${j}`, t, X3 + 0.2 + dx - 0.8, Y3 + 0.32, 1.6, 0.4, { align: "center", fontSize: 13, bold: true, color: c.onPc });
      });
    }
  }

  // 7 back to the bento: the stage folds into tile 1; the other tiles and the hero fade back in, each tile done
  s = k.page(N0.surface);
  heroTile(s, HERO, ["Product tour", "Four parts,", "done", "Home board, night theme, till app and rollout.", "Questions  →"], 1);
  SEC.forEach((p, i) => {
    tile(s, i, GRID[i]);
    k.chip(s, `!!done${i}`, "Done", GRID[i].x + 0.35, GRID[i].y + GRID[i].h - 0.75, { selected: true, fill: "FFFFFF", color: p.sc.primary });
  });

  // 8 the hero tile becomes one FAB (container transform); its ripple opens once more
  s = k.page(N0.surface);
  k.ripple(s, "!!rip", CX, CY, 11, N0.primary, 100);
  k.box(s, "!!hero", CX - 1.9, CY - 0.5, 3.8, 1.0, N0.pc, { r: 0.29 });
  k.T(s, "!!bye", "Thank you", CX - 1.9, CY - 0.5, 3.8, 1.0, { align: "center", valign: "middle", bold: true, fontSize: 22, color: N0.onPc });

  return pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));
}
build().catch((e) => { console.error(e); process.exit(1); });
