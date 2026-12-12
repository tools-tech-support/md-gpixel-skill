// Style 1 "Ripple", Material You: an 11-slide product update that moves with PowerPoint Morph (see DECK.md).
// Every object is a Material component or an M3 Expressive shape from deck/lib/m3deck.cjs; the motion is
// Material motion played by Morph:
//   1-3  a FAB is pressed: its state-layer ripple floods the slide, the FAB extends, then grows into the hero
//        container (container transform); the expressive "character" shape steps out of it
//   3-4  the hero's word strip runs off like a marquee; the scene changes colour per section (dynamic colour)
//   4-5  the hero container becomes the screenshot frame, then zooms past the edges; list markers hop onto it
//   6-7  an M3 multi-browse carousel shifts one item while the tab indicator slides; a snackbar rises
//   8-9  full-colour section scene; the character shape-morphs (cookie -> clover -> sunny) and becomes the badge
//   10-11 the markers become a dashed timeline, then everything gathers back into the FAB it came from
// Build: npm install && bash build.sh   (pptxgenjs -> harden.py -> morph.py -> check_morph.py)
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const K = require("../../lib/m3deck.cjs");

const OUT = process.argv[2] || path.join(__dirname, "ripple-showcase-raw.pptx");
const GREEN = (f) => path.join(__dirname, "img", f);
const BLUE = (f) => path.join(__dirname, "..", "dial-showcase", "img", f);
const G = K.SCHEMES.green, B = K.SCHEMES.blue;
const { W, H } = K;
const CX = W / 2, CY = H / 2, L = 0.6, R = W - 0.6;
const RATIO = 735 / 1440;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: "Segoe UI", bodyFontFace: "Segoe UI" };
pres.title = "Daybook 2.0 · product update (MD-GPixel Morph example: Ripple)";
pres.author = "MD-GPixel";
const k = K.kit(pres, { scheme: G });

// the character: one expressive shape that travels through the deck and changes shape per section
const char = (s, kind, cx, cy, d, label, o = {}) => k.badgeShape(s, "!!char", kind, cx, cy, d, o.fill || k.sc.tertiary, label,
  { fs: o.fs || Math.round(d * 16), color: o.color || k.sc.onPrimary, tr: o.tr || 0 });
const MARQ = "Home board  •  Night theme  •  Till app  •  Rollout  •  Home board  •  Night theme  •  Till app";
const marquee = (s, x, y, color) => k.T(s, "!!marq", MARQ, x, y, 26, 0.7, { fontSize: 30, bold: true, color, valign: "middle" });
const title = (s, text, sub) => {
  k.T(s, "!!title", text, 1.9, 0.48, 10.8, 0.62, { fontSize: 28, bold: true, valign: "middle" });
  if (sub) k.T(s, "!!sub", sub, 1.9, 1.08, 10.8, 0.4, { fontSize: 14, color: k.sc.onVar });
};
function leftList(s, rows, y0, step, o = {}) {
  rows.forEach(([a, b], i) => {
    const y = y0 + i * step;
    k.box(s, `!!li${i}`, L, y, 3.95, 1.3, k.sc.lowest || "FFFFFF", { r: K.SHAPE.lg });
    if (!o.noMarkers) k.badgeShape(s, `!!m${i + 1}`, "circle", L + 0.5, y + 0.65, 0.52, k.sc.primary, String(i + 1), { fs: 15 });
    k.T(s, `!!liH${i}`, a, L + 0.98, y + 0.24, 2.85, 0.4, { fontSize: 16, bold: true });
    k.T(s, `!!liS${i}`, b, L + 0.98, y + 0.64, 2.85, 0.56, { fontSize: 12.5, color: k.sc.onVar });
  });
}
const CAR = { y: 2.25, h: 3.75, g: 0.14, Lw: 6.6, Mw: 3.5, Sw: 1.35 };
function carousel(s, order, file) { // M3 multi-browse: large, medium, small; same height, width changes
  const x0 = L + 0.25;
  const xs = [x0, x0 + CAR.Lw + CAR.g, x0 + CAR.Lw + CAR.Mw + 2 * CAR.g], ws = [CAR.Lw, CAR.Mw, CAR.Sw];
  order.forEach((key, i) => {
    let x, w;
    if (i < 3) { x = xs[i]; w = ws[i]; } else if (i === 3) { x = W + 0.4; w = CAR.Sw; } else { x = -CAR.Lw - 0.6; w = CAR.Lw; }
    k.crop(s, `!!s-c-${key}`, file(key), x, CAR.y, w, CAR.h, RATIO); // the item masks the screen, it does not squash it
  });
}
const CARD_FILES = { home: "home.png", reports: "reports.png", store: "store.png", dark: "home-dark.png", signin: "signin.png" };

async function build() {
  // 1 press: one FAB; its state layer is a dot under the finger (slide moves on by itself)
  k.sc = G;
  let s = k.page(G.surface);
  k.ripple(s, "!!rip", CX, CY, 0.25, G.primary, 70);
  char(s, "cookie9", CX, CY, 0.3, "", { tr: 100 });
  k.fab(s, "!!fab", CX - 0.55, CY - 0.55, 1.1, 1.1, "+", { fs: 30 });

  // 2 the ripple floods the slide; the FAB extends into a labelled action
  s = k.page(G.surface);
  k.ripple(s, "!!rip", CX, CY, 17, G.primary, 90);
  char(s, "cookie9", CX, CY, 0.3, "", { tr: 100 });
  k.fab(s, "!!fab", CX - 2.4, CY - 0.6, 4.8, 1.2, "+   Product update", { fs: 24 });
  marquee(s, W + 0.6, 5.9, G.onPc);

  // 3 container transform: the FAB grows into the hero; the character steps out; two-tone headline
  s = k.page(G.surface);
  k.ripple(s, "!!rip", CX, CY, 26, G.primary, 100);
  k.box(s, "!!fab", 0.35, 0.35, W - 0.7, H - 0.7, G.pc, { r: K.SHAPE.xxl });
  k.T(s, "!!fabT", "Daybook 2.0  ·  March update", 1.05, 0.95, 6, 0.4, { fontSize: 15, bold: true, color: G.primary });
  k.display(s, "!!disp", [["A calmer\n", 0], ["back office", 1]], 1.05, 1.5, 7.2, 2.4, { fs: 60, color: G.onPc });
  k.T(s, "!!lede", "A bento home board, a night theme from the same seed, and a new till app with the same counter habits.",
    1.05, 4.05, 6.3, 0.9, { fontSize: 16, color: G.onPc });
  char(s, "cookie9", 9.9, 3.25, 3.6, "2.0", { fs: 54 });
  marquee(s, 1.05, 5.75, G.primary);

  // 4 section 01: the hero becomes the screenshot frame; the character becomes the badge; the strip runs off
  s = k.page(G.surface);
  char(s, "clover4", L + 0.55, 0.95, 1.1, "01", { fs: 20 });
  title(s, "Home is a bento board", "Same steps and data; the big tile always says what to do next");
  k.box(s, "!!fab", 5.0, 1.75, 7.73, 5.15, G.cont, { r: K.SHAPE.xl });
  k.shot(s, "!!s-home", GREEN("home.png"), 5.28, 2.0, 7.17, 7.17 * RATIO);
  let cx = 5.28;
  [["Bento board", true], ["Status strip"], ["Night ready"]].forEach(([l, sel], i) => { cx += k.chip(s, `!!chip${i}`, l, cx, 5.95, { selected: sel }) + 0.14; });
  leftList(s, [["Capsule tabs", "a pill slides to the open tab"], ["Bento board", "the big tile is the next step"], ["One tonal theme", "light and night from one seed"]], 1.75, 1.44);
  marquee(s, -26.5, 5.75, G.primary);

  // 5 zoom: the frame and its picture scale past the right and bottom edges; markers hop onto the parts
  s = k.page(G.surface);
  char(s, "clover4", L + 0.55, 0.95, 1.1, "01", { fs: 20 });
  title(s, "Home shows today's work at a glance");
  const ZW = 16, ZX = 4.95, ZY = 1.8, z = ZW / 1440;
  k.box(s, "!!fab", ZX - 0.28, ZY - 0.25, ZW + 1, ZW * RATIO + 1, G.cont, { r: K.SHAPE.xl });
  k.shot(s, "!!s-home", GREEN("home.png"), ZX, ZY, ZW, ZW * RATIO);
  leftList(s, [["Status strip", "branch · day · steps 2 / 4"], ["Hero tile", "the next step + a start button"], ["Status colours", "grey done · amber next · outline later"]], 1.75, 1.44, { noMarkers: true });
  [[117, 187], [485, 262], [714, 262]].forEach(([px, py], i) => k.badgeShape(s, `!!m${i + 1}`, "circle", ZX + px * z, ZY + py * z, 0.52, G.tertiary, String(i + 1), { fs: 15 }));
  // markers above: the list keeps its own leading dots (new names) so the numbers visibly leave the list
  [0, 1, 2].forEach((i) => k.shape(s, `!!md${i}`, "circle", L + 0.24, 1.75 + i * 1.44 + 0.39, 0.52, 0.52, G.highest));

  // 6 carousel: the frame becomes the carousel track; tabs say where we are
  s = k.page(G.surface);
  char(s, "clover4", L + 0.55, 0.95, 1.1, "01", { fs: 20 });
  title(s, "Every page, one family", "Checked at 1440, 1280 and 390 px, light and night");
  k.shot(s, "!!s-home", GREEN("home.png"), ZX, -9.5, ZW, ZW * RATIO); // the zoomed picture leaves upward
  k.box(s, "!!fab", L, 2.0, R - L, 4.85, G.low, { r: K.SHAPE.xxl });
  k.tabs(s, L + 0.25, 6.15, 6.0, ["Home", "Reports", "Store", "Night"], 0);
  carousel(s, ["home", "reports", "store", "dark", "signin"], (key) => GREEN(CARD_FILES[key]));

  // 7 the carousel moves one item, the indicator slides, a snackbar confirms; the phone glides in
  s = k.page(G.surface);
  char(s, "clover4", L + 0.55, 0.95, 1.1, "01", { fs: 20 });
  title(s, "Every page, one family", "Checked at 1440, 1280 and 390 px, light and night");
  k.box(s, "!!fab", L, 2.0, R - L, 4.85, G.low, { r: K.SHAPE.xxl });
  k.tabs(s, L + 0.25, 6.15, 6.0, ["Home", "Reports", "Store", "Night"], 1);
  carousel(s, ["reports", "store", "dark", "signin", "home"], (key) => GREEN(CARD_FILES[key]));
  k.shot(s, "!!s-phone", GREEN("mobile.png"), R - 2.05, 1.45, 1.95, 4.0);
  k.snackbar(s, "!!snack", "Same board on a 390 px phone", "Open", 6.65, 6.62, 5.2);

  // 8 section 02: a full-colour scene (dynamic colour from the section); the character becomes a sunny shape
  k.sc = B;
  s = k.page(B.pc);
  char(s, "sunny", 3.1, CY, 4.0, "Till", { fs: 54, fill: B.primary });
  k.display(s, "!!title", [["The new\n", 0], ["till app", 1]], 6.6, 0.8, 6.2, 1.9, { fs: 46, color: B.onPc });
  [["54 / 54", "screen checks pass", true], ["0.4 s", "to open a sale"], ["9", "keys on one screen"], ["2", "themes, one seed"]].forEach(([v, l, hero], i) => {
    const x = 6.6 + (i % 2) * 3.1, y = 2.9 + Math.floor(i / 2) * 1.75;
    k.box(s, `!!k${i}`, x, y, 2.95, 1.6, hero ? B.primary : "FFFFFF", { r: K.SHAPE.xl });
    k.T(s, `!!kv${i}`, v, x + 0.28, y + 0.18, 2.5, 0.8, { fontSize: 32, bold: true, color: hero ? "FFFFFF" : B.primary, valign: "middle" });
    k.T(s, `!!kl${i}`, l, x + 0.28, y + 1.0, 2.5, 0.45, { fontSize: 13, color: hero ? "FFFFFF" : B.onVar });
  });
  k.wavy(s, "!!prog", 6.6, 6.75, 6.05, 0.5, { color: B.primary, track: "FFFFFF" });
  k.shot(s, "!!s-till-menu", BLUE("till-menu.png"), L, H + 0.6, 5.9, 5.9 * 0.75);
  k.shot(s, "!!s-till", BLUE("till.png"), 6.83, H + 0.6, 5.9, 5.9 * 0.75);

  // 9 shared axis: KPI cards leave up, the two real screens rise; the character shrinks into the badge
  s = k.page(B.surface);
  char(s, "sunny", L + 0.55, 0.95, 1.1, "02", { fs: 20, fill: B.primary });
  title(s, "The till · real screens", "Main menu and sale screen, rebuilt with the same counter habits");
  [0, 1, 2, 3].forEach((i) => { const x = 6.6 + (i % 2) * 3.1, y = -4 + Math.floor(i / 2) * 1.75;
    k.box(s, `!!k${i}`, x, y, 2.95, 1.6, i === 0 ? B.primary : "FFFFFF", { r: K.SHAPE.xl }); });
  k.shot(s, "!!s-till-menu", BLUE("till-menu.png"), L, 1.75, 5.9, 5.9 * 0.75);
  k.shot(s, "!!s-till", BLUE("till.png"), 6.83, 1.75, 5.9, 5.9 * 0.75);
  k.wavy(s, "!!prog", L, 6.55 + 0.4, R - L, 0.75, { color: B.primary });

  // 10 next: the markers come back as a dashed timeline (the eye follows the path)
  k.sc = G;
  s = k.page(G.surface);
  char(s, "cookie9", CX, 1.35, 1.6, "Next", { fs: 20 });
  s.addShape(pres.shapes.CUSTOM_GEOMETRY, { objectName: "!!path", x: 1.6, y: 3.3, w: 10.1, h: 1.6, fill: { type: "none" },
    line: { color: G.outline, width: 2, dashType: "dash" },
    points: Array.from({ length: 61 }, (_, i) => ({ x: (10.1 * i) / 60, y: 0.8 + 0.7 * Math.sin((i / 60) * 2 * Math.PI) })) });
  [["14 Mar", "first branches", 1.6, 4.1], ["Week 2", "feedback round", CX, 4.1], ["April", "every branch", 11.7, 4.1]].forEach(([a, b, x, y], i) => {
    k.badgeShape(s, `!!m${i + 1}`, "circle", x, y, 0.62, G.primary, String(i + 1), { fs: 17 });
    k.T(s, `!!liH${i}`, a, x - 1.6, y + 0.55, 3.2, 0.45, { align: "center", fontSize: 20, bold: true, color: G.primary });
    k.T(s, `!!liS${i}`, b, x - 1.6, y + 1.0, 3.2, 0.4, { align: "center", fontSize: 13, color: G.onVar });
  });
  k.fab(s, "!!fab", CX - 1.6, 6.3, 3.2, 0.72, "Questions?", { fs: 16 });

  // 11 everything gathers back into the FAB it came from; the ripple closes
  s = k.page(G.surface);
  k.ripple(s, "!!rip", CX, CY, 0.25, G.primary, 70);
  char(s, "cookie9", CX, CY, 0.3, "", { tr: 100 });
  k.fab(s, "!!fab", CX - 0.55, CY - 0.55, 1.1, 1.1, "+", { fs: 30 });
  k.T(s, "!!liH1", "Thank you", CX - 2, CY + 0.8, 4, 0.5, { align: "center", fontSize: 20, bold: true, color: G.primary });

  await pres.writeFile({ fileName: OUT });
  console.log("wrote", OUT);
}
build().catch((e) => { console.error(e); process.exit(1); });
