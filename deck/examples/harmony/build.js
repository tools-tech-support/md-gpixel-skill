// Style 3 "Harmony", Material You: one Material motion language that harmonises three sources (see DECK.md):
//   the earlier Morph decks (ripple, parking, zoom, hopping markers, dial notches, card stack),
//   two reference sites (a bento of numbered section tiles where the chosen tile expands and the others
//   shrink into a strip; full-colour scenes per chapter; a curtain that opens; a dashed path the eye follows),
//   and Material You itself (container transform, shape morph, dynamic colour, state-layer ripple, wavy progress).
// Every object is a Material component or an M3 Expressive shape (deck/lib/m3deck.cjs). 8 slides:
//   1   bento: the hero tile and four section tiles, each in its own tonal scheme, fade up one by one
//   2   a press ripples tile 1, which expands (container transform) while the others shrink into a strip and the
//       hero tile slides away like a curtain; the tile's shape becomes the badge inside a circular progress
//   3   the tile grows full-bleed and its screen zooms past the edges; the numbered badges hop onto it
//   4-6 the next tile expands from the strip and the last one folds into it; the scene takes the section's colour;
//       the progress dial gains a quarter each time and the badge shape morphs (cookie, clover, sunny, flower)
//   7   all tiles fold back into the bento, each marked done; the hero tile returns with a full wavy progress
//   8   every tile gathers into one FAB; its ripple says goodbye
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
pres.title = "Daybook 2.0 · product tour (MD-GPixel Morph example: Harmony)";
pres.author = "MD-GPixel";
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

// ---------- geometry of the three layouts ----------
const HERO = { x: M, y: M, w: 5.05, h: H - 2 * M };
const GRID = [0, 1, 2, 3].map((i) => ({ x: 5.56 + (i % 2) * (3.6 + GAP) - 0.0, y: M + Math.floor(i / 2) * (3.32 + GAP), w: 3.6 - 0.02, h: 3.32 }));
const BIG = { x: M, y: M, w: 10.85, h: H - 2 * M };
const STRIP = [0, 1, 2].map((j) => ({ x: BIG.x + BIG.w + GAP, y: M + j * ((H - 2 * M - 2 * 0.13) / 3 + 0.13), w: W - M - (BIG.x + BIG.w + GAP), h: (H - 2 * M - 2 * 0.13) / 3 }));

// a section tile in one of three states: grid tile, mini tile in the strip, or expanded (content drawn separately)
function tile(s, i, box, state) {
  const c = SEC[i].sc;
  k.box(s, `!!tile${i}`, box.x, box.y, box.w, box.h, c.pc, { r: state === "full" ? 0 : K.SHAPE.xxl });
  if (state === "grid") {
    k.T(s, `!!tt${i}`, [{ text: `0${i + 1}`, options: { fontSize: 14, bold: true, color: c.primary, breakLine: true } },
      { text: SEC[i].t, options: { fontSize: 22, bold: true, color: c.onPc } }], box.x + 0.35, box.y + 0.32, box.w - 0.7, 0.9);
    k.badgeShape(s, `!!sh${i}`, SEC[i].shape, box.x + box.w - 1.25, box.y + box.h - 1.2, 1.75, c.primary, String(i + 1), { fs: 54 });
  } else if (state === "mini") {
    k.T(s, `!!tt${i}`, SEC[i].t, box.x + 0.12, box.y + 0.16, box.w - 0.24, 0.3, { fontSize: 10.5, bold: true, color: c.onPc, align: "center" });
    k.badgeShape(s, `!!sh${i}`, SEC[i].shape, box.x + box.w / 2, box.y + box.h / 2 + 0.18, 0.95, c.primary, String(i + 1), { fs: 26 });
  }
}
function heroTile(s, box, lines, frac) {
  k.box(s, "!!hero", box.x, box.y, box.w, box.h, N0.inv, { r: K.SHAPE.xxl });
  k.T(s, "!!heroO", lines[0], box.x + 0.55, box.y + 0.6, box.w - 1, 0.4, { fontSize: 15, bold: true, color: N0.invPrimary });
  k.display(s, "!!heroD", [[lines[1] + "\n", 0], [lines[2], 1]], box.x + 0.55, box.y + 1.1, box.w - 0.9, 2.3,
    { fs: 50, color: N0.onInv, hi: N0.invPrimary });
  k.T(s, "!!heroS", lines[3], box.x + 0.55, box.y + 3.5, box.w - 1.1, 0.9, { fontSize: 15, color: N0.onInv });
  k.wavy(s, "!!prog", box.x + 0.55, box.y + 4.75, box.w - 1.1, frac, { color: N0.invPrimary, track: "4A4D52" });
  k.fab(s, "!!fab", box.x + 0.55, box.y + box.h - 1.35, 2.9, 0.8, lines[4], { fill: N0.invPrimary, color: "003258", fs: 15 });
}
// expanded section content (inside BIG); the dial = circular progress with the section's shape as the hub
function section(s, i, o = {}) {
  const p = SEC[i], c = p.sc, X = BIG.x + 0.65, Y = BIG.y;
  k.sc = c;
  k.T(s, "!!ov", `Part ${i + 1} of 4  ·  ${p.over}`, X, Y + 0.6, 6.5, 0.4, { fontSize: 15, bold: true, color: c.primary });
  // two-tone line, the second on a highlight block (the reference site's highlighted words, in tonal colour)
  k.T(s, "!!d1", p.d1, X, Y + 1.05, 5.4, 0.8, { fontSize: 44, color: c.onPc, fontFace: "Segoe UI Light", valign: "middle" });
  const hw = Math.min(5.6, 0.45 + p.d2.length * 0.3);
  k.box(s, "!!hl", X - 0.1, Y + 1.88, hw, 0.86, c.primary, { r: K.SHAPE.md });
  k.T(s, "!!d2", p.d2, X + 0.1, Y + 1.88, hw - 0.15, 0.86, { fontSize: 40, bold: true, color: c.onPrimary, valign: "middle" });
  k.T(s, "!!body", p.body, X, Y + 3.0, 4.7, 1.0, { fontSize: 15, color: c.onPc });
  k.ring(s, "!!dial", BIG.x + BIG.w - 1.1, Y + 1.1, 1.55, (i + 1) / 4, { lw: 6, color: c.primary, track: "FFFFFF" });
  k.crop(s, `!!s-sec${i}`, p.shot, BIG.x + 5.9, Y + 3.0, 4.6, 3.45, p.ratio);
  if (p.chips.length) {
    let cx = X;
    p.chips.forEach((t, j) => {
      const w = k.chip(s, `!!c${j}`, t, cx + 0.42, Y + 4.55, { selected: j === 0, fill: c.primary === "805600" ? "F7DFBB" : undefined });
      k.badge(s, `!!m${j + 1}`, j + 1, cx + 0.2, Y + 4.76, 0.4, { fill: c.primary });
      cx += w + 0.6;
    });
  }
}

function build() {
  const COVER = ["Product tour", "Daybook", "2.0", "Four changes in one Material language: tap a tile to open it.", "Open tour  →"];
  // 1 bento
  let s = k.page(N0.surface);
  heroTile(s, HERO, COVER, 0.02);
  k.ripple(s, "!!rip", GRID[0].x + 1.2, GRID[0].y + 1.6, 0.3, SC.green.primary, 75); // the press point
  SEC.forEach((_, i) => tile(s, i, GRID[i], "grid"));

  // 2 press + container transform: tile 1 expands, the others shrink into the strip, the hero slides away
  s = k.page(SC.green.surface);
  heroTile(s, { x: -HERO.w - 0.4, y: HERO.y, w: HERO.w, h: HERO.h }, COVER, 0.02);
  tile(s, 0, BIG, "big");
  k.ripple(s, "!!rip", BIG.x + 3.2, BIG.y + 3, 14, SC.green.primary, 100); // grows and fades during the Morph
  [1, 2, 3].forEach((i, j) => tile(s, i, STRIP[j], "mini"));
  section(s, 0);
  k.badgeShape(s, "!!sh0", SEC[0].shape, BIG.x + BIG.w - 1.1, BIG.y + 1.1, 1.05, SC.green.primary, "1", { fs: 30 });

  // 3 zoom: the tile goes full-bleed, the strip parks off the edge, the screen zooms, badges hop onto it
  s = k.page(SC.green.surface);
  k.sc = SC.green;
  tile(s, 0, { x: 0, y: 0, w: W, h: H }, "full");
  k.ripple(s, "!!rip", BIG.x + 3.2, BIG.y + 3, 26, SC.green.primary, 100);
  [1, 2, 3].forEach((i, j) => tile(s, i, { x: W + 0.3, y: STRIP[j].y, w: STRIP[j].w, h: STRIP[j].h }, "mini"));
  k.T(s, "!!ov", "Part 1 of 4  ·  a closer look", 1.0, 0.95, 4, 0.4, { fontSize: 15, bold: true, color: SC.green.primary });
  k.T(s, "!!d1", "The home board", 1.0, 1.4, 3.6, 1.4, { fontSize: 34, color: SC.green.onPc, fontFace: "Segoe UI Light", valign: "top" });
  ["Status strip: branch, day, steps", "Hero tile: the next step", "Status colours: done, next, later"].forEach((t, j) =>
    k.T(s, `!!c${j}`, t, 1.55, 3.05 + j * 0.85, 2.9, 0.6, { fontSize: 14, color: SC.green.onPc, valign: "middle" }));
  [0, 1, 2].forEach((j) => k.shape(s, `!!mk${j}`, "circle", 1.0, 3.15 + j * 0.85, 0.4, 0.4, SC.green.highest));
  const ZW = 15.5, ZX = 4.75, ZY = 1.0, z = ZW / 1440;
  k.shot(s, "!!s-sec0", SEC[0].shot, ZX, ZY, ZW, ZW * RATIO);
  [[117, 187], [485, 262], [714, 262]].forEach(([px, py], j) => k.badge(s, `!!m${j + 1}`, j + 1, ZX + px * z, ZY + py * z, 0.5, { fill: SC.green.primary }));
  k.ring(s, "!!dial", W - 1.0, 0.95, 1.2, 0.25, { lw: 6, color: SC.green.primary, track: "FFFFFF" });
  k.badgeShape(s, "!!sh0", SEC[0].shape, W - 1.0, 0.95, 0.8, SC.green.primary, "1", { fs: 22 });

  // 4-6 the next tile expands from the strip; the one before folds into the strip's first slot
  for (let i = 1; i < 4; i++) {
    s = k.page(SEC[i].sc.surface);
    const others = [0, 1, 2, 3].filter((x) => x !== i);
    others.forEach((x, j) => tile(s, x, STRIP[j], "mini"));
    tile(s, i, BIG, "big");
    section(s, i);
    k.badgeShape(s, `!!sh${i}`, SEC[i].shape, BIG.x + BIG.w - 1.1, BIG.y + 1.1, 1.05, SEC[i].sc.primary, String(i + 1), { fs: 30 });
    if (i === 1) k.shot(s, "!!s-sec0", SEC[0].shot, ZX, -8.5, ZW, ZW * RATIO); // the zoomed screen leaves upward
    if (i === 3) { // the rollout as a dashed path the eye follows (in place of chips)
      const c = SEC[3].sc, X = BIG.x + 0.65, Y = BIG.y + 4.75;
      s.addShape(pres.shapes.CUSTOM_GEOMETRY, { objectName: "!!path", x: X + 0.2, y: Y - 0.3, w: 4.3, h: 0.6, fill: { type: "none" },
        line: { color: c.outline, width: 2, dashType: "dash" },
        points: Array.from({ length: 41 }, (_, q) => ({ x: (4.3 * q) / 40, y: 0.3 - 0.28 * Math.sin((q / 40) * 2 * Math.PI) })) });
      [["14 Mar", 0], ["Week 2", 2.15], ["April", 4.3]].forEach(([t, dx], j) => {
        k.badge(s, `!!m${j + 1}`, j + 1, X + 0.2 + dx, Y, 0.46, { fill: c.primary });
        k.T(s, `!!c${j}`, t, X + 0.2 + dx - 0.8, Y + 0.32, 1.6, 0.4, { align: "center", fontSize: 13, bold: true, color: c.onPc });
      });
    }
  }

  // 7 back to the bento: every tile done, the hero returns from the left with a full progress
  s = k.page(N0.surface);
  k.ripple(s, "!!rip", HERO.x + 0.55 + 1.45, HERO.y + HERO.h - 0.95, 0.3, N0.primary, 70); // hidden under the FAB
  heroTile(s, HERO, ["Product tour", "Four parts,", "done", "Home board, night theme, till app and rollout.", "Questions  →"], 1);
  SEC.forEach((p, i) => {
    tile(s, i, GRID[i], "grid");
    k.chip(s, `!!done${i}`, "Done", GRID[i].x + 0.35, GRID[i].y + GRID[i].h - 0.75, { selected: true, fill: "FFFFFF", color: p.sc.primary });
  });

  // 8 everything gathers into one FAB; its ripple opens once more
  s = k.page(N0.surface);
  SEC.forEach((p, i) => { const d = 0.4;
    k.box(s, `!!tile${i}`, CX - d / 2, CY - d / 2, d, d, p.sc.pc, { r: d / 2, tr: 100 });
    k.badgeShape(s, `!!sh${i}`, p.shape, CX, CY, 0.3, p.sc.primary, "", { tr: 100 }); });
  k.ripple(s, "!!rip", CX, CY, 11, N0.primary, 100);
  k.fab(s, "!!fab", CX - 1.9, CY - 0.5, 3.8, 1.0, "Thank you", { fill: N0.pc, color: N0.onPc, fs: 22 });

  return pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));
}
build().catch((e) => { console.error(e); process.exit(1); });
