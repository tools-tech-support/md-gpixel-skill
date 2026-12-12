// Style 1 "Ripple", Material You: an 11-slide product update that moves with PowerPoint Morph (see DECK.md).
// Every object is a Material component or an M3 Expressive shape from deck/lib/m3deck.cjs. Motion is TRANSFORM:
// one surface carries the whole deck and transforms at every slide change (container transform), while its
// content fades out and the next content fades in after the Morph (fade through). Nothing travels or bounces.
//   1-2  a FAB is pressed: its state-layer ripple floods the slide in place, the FAB extends into a labelled action
//   2-3  the extended FAB becomes the hero surface
//   3-7  the hero becomes the screenshot frame, a taller detail panel, the carousel track, then a narrower track
//        that makes room for the phone; the section badge shape-morphs in place (cookie -> clover -> sunny)
//   8-9  the track becomes a full-colour section surface (dynamic colour), then the left screen frame, while the
//        hero KPI card becomes the right frame; the wavy progress grows from its start
//   10-11 the frame becomes the "Questions?" FAB, which closes back into the round FAB the deck started from
// Build: npm install && bash build.sh   (pptxgenjs -> harden.py -> morph.py -> check_morph.py)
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
pres.title = "Daybook 2.0 · product update (Material Morph example: Ripple)";
pres.author = "Material design reference";
const k = K.kit(pres, { scheme: G });

// the section badge: always the same place and size; per section it shape-morphs and takes the section colour
const BADGE = { cx: L + 0.55, cy: 0.95, d: 1.1 };
const badge = (s, kind, label, fill) => k.badgeShape(s, "!!badge", kind, BADGE.cx, BADGE.cy, BADGE.d, fill || k.sc.tertiary, label, { fs: 20 });
const title = (s, text, sub) => {
  k.T(s, "!!title", text, 1.9, 0.48, 10.8, 0.62, { fontSize: 28, bold: true, valign: "middle" });
  if (sub) k.T(s, "!!sub", sub, 1.9, 1.08, 10.8, 0.4, { fontSize: 14, color: k.sc.onVar });
};
// the one surface every slide transforms (same name all the way through)
const surface = (s, x, y, w, h, fill, r) => k.box(s, "!!fab", x, y, w, h, fill, { r });
function leftList(s, rows) { // list rows stay put between slides 4 and 5; only their words change in place
  rows.forEach(([a, b], i) => {
    const y = 1.75 + i * 1.44;
    k.box(s, `!!li${i}`, L, y, 3.95, 1.3, "FFFFFF", { r: K.SHAPE.lg });
    k.badgeShape(s, `!!m${i + 1}`, "circle", L + 0.5, y + 0.65, 0.52, k.sc.primary, String(i + 1), { fs: 15 });
    k.T(s, `!!liH${i}`, a, L + 0.98, y + 0.24, 2.85, 0.4, { fontSize: 16, bold: true });
    k.T(s, `!!liS${i}`, b, L + 0.98, y + 0.64, 2.85, 0.56, { fontSize: 12.5, color: k.sc.onVar });
  });
}
const TRACK = { x: L, y: 2.0, w: R - L, h: 4.85 };
function carousel(s, items) { // M3 multi-browse carousel: large, medium, small items mask their screens
  let x = TRACK.x + 0.25;
  items.forEach(([name, file, w]) => { k.crop(s, name, file, x, TRACK.y + 0.25, w, 3.75, RATIO); x += w + 0.14; });
}

async function build() {
  // 1 press: one FAB; its state layer is a dot under the finger (the slide moves on by itself)
  k.sc = G;
  let s = k.page(G.surface);
  k.ripple(s, "!!rip", CX, CY, 0.25, G.primary, 70);
  k.fab(s, "!!fab", CX - 0.55, CY - 0.55, 1.1, 1.1, "+", { fs: 30 });

  // 2 the ripple floods the slide from the same point; the FAB extends into a labelled action
  s = k.page(G.surface);
  k.ripple(s, "!!rip", CX, CY, 17, G.primary, 90);
  k.fab(s, "!!fab", CX - 2.4, CY - 0.6, 4.8, 1.2, "+   Product update", { fs: 24 });

  // 3 container transform: the extended FAB becomes the hero surface; the ripple fades as it finishes
  s = k.page(G.surface);
  k.ripple(s, "!!rip", CX, CY, 26, G.primary, 100);
  surface(s, 0.35, 0.35, W - 0.7, H - 0.7, G.pc, K.SHAPE.xxl);
  badge(s, "cookie9", "00");
  k.T(s, "!!over", "Daybook 2.0  ·  March update", 1.95, 0.75, 6, 0.4, { fontSize: 15, bold: true, color: G.primary });
  k.display(s, "!!disp", [["A calmer\n", 0], ["back office", 1]], 1.05, 1.75, 7.2, 2.4, { fs: 60, color: G.onPc });
  k.T(s, "!!lede", "A bento home board, a night theme from the same seed, and a new till app with the same counter habits.",
    1.05, 4.3, 6.3, 0.9, { fontSize: 16, color: G.onPc });
  let cx = 1.05;
  ["Home board", "Night theme", "Till app", "Rollout"].forEach((l, i) => { cx += k.chip(s, `!!hc${i}`, l, cx, 5.75, { selected: i === 0, fill: "FFFFFF" }) + 0.14; });
  k.badgeShape(s, "!!big", "sunny", 9.9, 3.75, 3.9, G.tertiary, "2.0", { fs: 58 });

  // 4 section 01: the hero becomes the screenshot frame; the badge morphs cookie -> clover in place
  s = k.page(G.surface);
  badge(s, "clover4", "01");
  title(s, "Home is a bento board", "Same steps and data; the big tile always says what to do next");
  surface(s, 5.0, 1.75, 7.73, 5.15, G.cont, K.SHAPE.xl);
  k.shot(s, "!!s-home", GREEN("home.png"), 5.28, 2.0, 7.17, 7.17 * RATIO);
  cx = 5.28;
  [["Bento board", true], ["Day strip"], ["Night ready"]].forEach(([l, sel], i) => { cx += k.chip(s, `!!chip${i}`, l, cx, 6.05, { selected: sel }) + 0.14; });
  leftList(s, [["Capsule tabs", "a pill slides to the open tab"], ["Bento board", "the big tile is the next step"], ["One tonal theme", "light and night from one seed"]]);

  // 5 a closer look: the frame transforms into a taller detail panel; the screen inside is seen up close
  s = k.page(G.surface);
  badge(s, "clover4", "01");
  k.T(s, "!!title", "Home shows today's work at a glance", 1.9, 0.42, 2.9, 1.1, { fontSize: 22, bold: true, valign: "middle" });
  surface(s, 4.85, 0.35, W - 0.35 - 4.85, H - 0.7, G.cont, K.SHAPE.xxl);
  const PX = 4.85 + 0.3, PY = 0.65, PW = W - 0.35 - 4.85 - 0.6, PH = PW * 659 / 800, z = PW / 800;
  k.shot(s, "!!s-zoom", GREEN("home-detail.png"), PX, PY, PW, PH); // the top-left 800 px of the home screen, at 2x
  [[117, 187], [485, 262], [714, 262]].forEach(([px, py], i) => k.badge(s, `!!z${i}`, i + 1, PX + px * z, PY + py * z, 0.5, { fill: G.tertiary }));
  leftList(s, [["Status strip", "branch · day · steps 2 / 4"], ["Hero tile", "the next step + a start button"], ["Status colours", "grey done · amber next · outline later"]]);

  // 6 the panel transforms into the carousel track; the screens fade in, the tabs say where we are
  s = k.page(G.surface);
  badge(s, "clover4", "01");
  title(s, "Every page, one family", "Checked at 1440, 1280 and 390 px, light and night");
  surface(s, TRACK.x, TRACK.y, TRACK.w, TRACK.h, G.low, K.SHAPE.xxl);
  carousel(s, [["!!s-c0", GREEN("reports.png"), 6.6], ["!!s-c1", GREEN("store.png"), 3.5], ["!!s-c2", GREEN("signin.png"), 1.35]]);
  k.tabs(s, L + 0.25, 6.15, 6.0, ["Reports", "Store", "Night", "Phone"], 0);

  // 7 the track narrows to make room for the phone (a new surface fades in); the night screens fade through
  s = k.page(G.surface);
  badge(s, "clover4", "01");
  title(s, "Every page, one family", "Checked at 1440, 1280 and 390 px, light and night");
  surface(s, TRACK.x, TRACK.y, 8.55, TRACK.h, G.low, K.SHAPE.xxl);
  carousel(s, [["!!s-n0", GREEN("home-dark.png"), 7.3], ["!!s-n1", GREEN("menu.png"), 0.6]]);
  k.tabs(s, L + 0.25, 6.15, 6.0, ["Reports", "Store", "Night", "Phone"], 2);
  k.box(s, "!!phone", 9.4, 1.55, R - 9.4, 4.75, G.cont, { r: K.SHAPE.xl });
  k.shot(s, "!!s-phone", GREEN("mobile.png"), 9.4 + (R - 9.4 - 2.0) / 2, 1.75, 2.0, 4.1);
  k.snackbar(s, "!!snack", "Same on a phone", "Open", 9.4, 6.45, R - 9.4);

  // 8 section 02: the track becomes a full-colour section surface (dynamic colour); clover -> sunny
  k.sc = B;
  s = k.page(B.surface);
  surface(s, 0.35, 0.35, W - 0.7, H - 0.7, B.pc, K.SHAPE.xxl);
  badge(s, "sunny", "02", B.primary);
  k.badgeShape(s, "!!till", "sunny", 3.3, 4.05, 3.8, B.primary, "Till", { fs: 54 });
  k.display(s, "!!head", [["The new\n", 0], ["till app", 1]], 6.6, 0.8, 6.2, 1.9, { fs: 46, color: B.onPc });
  [["54 / 54", "screen checks pass", true], ["0.4 s", "to open a sale"], ["9", "keys on one screen"], ["2", "themes, one seed"]].forEach(([v, l, hero], i) => {
    const x = 6.6 + (i % 2) * 3.1, y = 2.9 + Math.floor(i / 2) * 1.75;
    k.box(s, `!!k${i}`, x, y, 2.95, 1.6, hero ? B.primary : "FFFFFF", { r: K.SHAPE.xl });
    k.T(s, `!!kv${i}`, v, x + 0.28, y + 0.18, 2.5, 0.8, { fontSize: 32, bold: true, color: hero ? "FFFFFF" : B.primary, valign: "middle" });
    k.T(s, `!!kl${i}`, l, x + 0.28, y + 1.0, 2.5, 0.45, { fontSize: 13, color: hero ? "FFFFFF" : B.onVar });
  });
  k.wavy(s, "!!prog", 6.6, 6.62, 6.05, 0.5, { color: B.primary, track: "FFFFFF" });

  // 9 the section surface becomes the left screen frame and the hero KPI card the right one; progress grows
  s = k.page(B.surface);
  badge(s, "sunny", "02", B.primary);
  title(s, "The till · real screens", "Main menu and sale screen, rebuilt with the same counter habits");
  surface(s, L, 1.75, 5.95, 4.6, B.cont, K.SHAPE.xl);
  k.box(s, "!!k0", 6.78, 1.75, 5.95, 4.6, B.cont, { r: K.SHAPE.xl });
  k.shot(s, "!!s-till-menu", BLUE("till-menu.png"), L + 0.28, 1.95, 5.4, 4.05);
  k.shot(s, "!!s-till", BLUE("till.png"), 6.78 + 0.28, 1.95, 5.4, 4.05);
  k.wavy(s, "!!prog", 6.6, 6.62, 6.05, 0.75, { color: B.primary });

  // 10 next: the left frame becomes the "Questions?" FAB; the timeline fades in; sunny -> cookie
  k.sc = G;
  s = k.page(G.surface);
  badge(s, "cookie9", "→");
  title(s, "What happens next", "Three steps from first branches to every branch");
  s.addShape(pres.shapes.CUSTOM_GEOMETRY, { objectName: "!!path", x: 1.6, y: 3.0, w: 10.1, h: 1.6, fill: { type: "none" },
    line: { color: G.outline, width: 2, dashType: "dash" },
    points: Array.from({ length: 61 }, (_, i) => ({ x: (10.1 * i) / 60, y: 0.8 + 0.7 * Math.sin((i / 60) * 2 * Math.PI) })) });
  [["14 Mar", "first branches", 1.6], ["Week 2", "feedback round", CX], ["April", "every branch", 11.7]].forEach(([a, b, x], i) => {
    k.badgeShape(s, `!!t${i}`, "circle", x, 3.8, 0.62, G.primary, String(i + 1), { fs: 17 });
    k.T(s, `!!tH${i}`, a, x - 1.6, 4.35, 3.2, 0.45, { align: "center", fontSize: 20, bold: true, color: G.primary });
    k.T(s, `!!tS${i}`, b, x - 1.6, 4.8, 3.2, 0.4, { align: "center", fontSize: 13, color: G.onVar });
  });
  k.fab(s, "!!fab", CX - 1.6, 6.15, 3.2, 0.8, "Questions?", { fs: 16 });

  // 11 the FAB closes back into the round FAB it came from; its ripple dot returns
  s = k.page(G.surface);
  k.ripple(s, "!!rip", CX, CY, 0.25, G.primary, 70);
  k.fab(s, "!!fab", CX - 0.55, CY - 0.55, 1.1, 1.1, "+", { fs: 30 });
  k.T(s, "!!bye", "Thank you", CX - 2, CY + 0.8, 4, 0.5, { align: "center", fontSize: 20, bold: true, color: G.primary });

  await pres.writeFile({ fileName: OUT });
  console.log("wrote", OUT);
}
build().catch((e) => { console.error(e); process.exit(1); });
