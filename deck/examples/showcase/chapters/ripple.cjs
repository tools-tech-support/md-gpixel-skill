// Chapter 01 "Ripple": one surface carries the talk (see DECK.md). Every object is a Material component or an
// M3 Expressive shape (deck/lib/m3deck.cjs). Motion is TRANSFORM: the surface transforms at every slide change,
// its content fades through. Slides:
//   1-2  a FAB is pressed: its state layer grows in place, the FAB extends into a labelled action
//   3    the extended FAB becomes the hero surface
//   4-5  the hero becomes the screenshot frame, then a taller detail panel; the badge shape-morphs in place
//   6    the panel becomes a full-colour section surface (dynamic colour); clover -> sunny; KPI cards
module.exports = async function ripple({ k, K, IMG, pres }) {
const GREEN = IMG.green, BLUE = IMG.blue;
const G = K.SCHEMES.green, B = K.SCHEMES.blue;
const { W, H } = K;
const CX = W / 2, CY = H / 2, L = 0.6, R = W - 0.6;
const RATIO = 735 / 1440;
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

  // 1 press: one FAB; its state layer is a dot under the finger (the slide moves on by itself)
  k.sc = G;
  let s = k.page(G.surface, { ms: 900, auto_ms: 900 });
  k.ripple(s, "!!rip", CX, CY, 0.25, G.primary, 70);
  k.fab(s, "!!fab", CX - 0.55, CY - 0.55, 1.1, 1.1, "+", { fs: 30 });

  // 2 the ripple floods the slide from the same point; the FAB extends into a labelled action
  s = k.page(G.surface, { ms: 900 });
  k.ripple(s, "!!rip", CX, CY, 17, G.primary, 90);
  k.fab(s, "!!fab", CX - 2.4, CY - 0.6, 4.8, 1.2, "+   Product update", { fs: 24 });

  // 3 container transform: the extended FAB becomes the hero surface; the ripple fades as it finishes
  s = k.page(G.surface, { ms: 1200 });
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

  // 6 section 02: the panel becomes a full-colour section surface (dynamic colour); clover -> sunny
  k.sc = B;
  s = k.page(B.surface, { ms: 1200 });
  surface(s, 0.35, 0.35, W - 0.7, H - 0.7, B.pc, K.SHAPE.xxl);
  badge(s, "sunny", "02", B.primary);
  k.badgeShape(s, "!!till", "sunny", 3.3, 4.05, 3.8, B.primary, "Till", { fs: 54 });
  k.display(s, "!!head", [["The new\n", 0], ["till app", 1]], 6.6, 0.8, 6.2, 1.9, { fs: 46, color: B.onPc });
  [["54 / 54", "screen checks pass", true], ["0.4 s", "to open a sale"], ["9", "keys on one screen"], ["2 themes", "from one seed"]].forEach(([v, l, hero], i) => {
    const x = 6.6 + (i % 2) * 3.1, y = 2.9 + Math.floor(i / 2) * 1.75;
    k.box(s, `!!k${i}`, x, y, 2.95, 1.6, hero ? B.primary : "FFFFFF", { r: K.SHAPE.xl });
    k.T(s, `!!kv${i}`, v, x + 0.28, y + 0.18, 2.5, 0.8, { fontSize: 32, bold: true, color: hero ? "FFFFFF" : B.primary, valign: "middle" });
    k.T(s, `!!kl${i}`, l, x + 0.28, y + 1.0, 2.5, 0.45, { fontSize: 13, color: hero ? "FFFFFF" : B.onVar });
  });
  k.wavy(s, "!!prog", 6.6, 6.62, 6.05, 0.5, { color: B.primary, track: "FFFFFF" });

  return s;
};
