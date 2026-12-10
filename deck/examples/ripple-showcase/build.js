// Example: a 13-slide "product update" deck that moves with PowerPoint Morph (see DECK.md).
// Made-up product ("Daybook"), neutral screens from shots.mjs, the Pixel-green Material 3 look of the
// skill's samples. Every motion idea in DECK.md appears once:
//   ripple (1-3, 10, 12-13) · parking (2-3, 3-4, 9-10) · zoom past the edge (4-5) · hopping markers (4-7)
//   carousel that rises and turns (8-9) · text that morphs in place (titles, captions, the cookie's label)
// Build: npm install && bash build.sh   (pptxgenjs -> harden.py -> morph.py -> check_morph.py)
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");

const OUT = process.argv[2] || path.join(__dirname, "ripple-showcase-raw.pptx");
const IMG = path.join(__dirname, "img");
const F = "Segoe UI";
// Material roles from a Pixel-green seed (same as examples/gpixel-m3-demo/m3-look.css)
const M = {
  primary: "386A20", onPrimary: "FFFFFF", pc: "B8F397", onPc: "072100", sc: "D7E8CD", tc: "BCEBEC", onTc: "002021",
  tertiary: "38656A", surface: "F8FAF0", low: "F2F5EA", cont: "ECEEE4", high: "E6E9DE", lowest: "FFFFFF",
  on: "191D16", onVar: "43483E", outVar: "C3C8BB", hero: "1D3B10", inverseOn: "EFF2E8",
};
const W = 13.333, H = 7.5, CX = W / 2, CY = H / 2, L = 0.6, R = W - 0.6;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: F, bodyFontFace: F };
pres.title = "Daybook 2.0 · product update (MD-GPixel Morph example)";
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
// screenshots are named "!!s..." so morph.py frames them (rounded corners + hairline)
const shot = (s, name, file, x, y, w, h) => s.addImage({ objectName: name, path: path.join(IMG, file), x, y, w, h });
function dot(s, name, n, cx, cy, d = 0.5, fill = M.primary, fs = 14) { // numbered marker: hops between slides
  s.addText(String(n), { objectName: name, shape: S.OVAL, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { color: fill },
    line: { color: "FFFFFF", width: 2 }, fontFace: F, fontSize: fs, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
}

// ---------- the ripple: five rings + a dashed ring + the cookie (the one expressive shape) ----------
const RING = [{ n: "!!r1", c: M.low }, { n: "!!r2", c: M.cont }, { n: "!!r3", c: M.high }, { n: "!!r4", c: M.sc }, { n: "!!r5", c: "FFFFFF" }];
function rings(s, cx, cy, ds, o = {}) {
  RING.forEach((r, i) => s.addShape(S.OVAL, { objectName: r.n, x: cx - ds[i] / 2, y: cy - ds[i] / 2, w: ds[i], h: ds[i],
    fill: { color: r.c, transparency: o.tr || 0 }, line: { type: "none" } }));
  const d = o.dash === undefined ? ds[4] * 0.86 : o.dash;
  s.addShape(S.OVAL, { objectName: "!!dash", x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { color: "FFFFFF", transparency: 100 },
    line: { color: M.tertiary, width: 2.25, dashType: "dash", transparency: o.tr || 0 } });
}
const SEED = [0.34, 0.34, 0.34, 0.34, 0.34], OPEN = [14.6, 12.0, 9.5, 7.2, 5.4], FLOOD = [44, 40, 36, 32, 28];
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
function head(s, num, title, sub) { // cookie badge + title + subtitle, same names on every content slide
  core(s, L + 0.47, 0.92, 0.94, num, 20);
  T(s, "!!title", title, 1.8, 0.42, 10.9, 0.62, { fontSize: 28, bold: true, valign: "middle" });
  if (sub) T(s, "!!sub", sub, 1.8, 1.03, 10.9, 0.4, { fontSize: 14, color: M.onVar });
}

// ---------- carousel ----------
const RATIO = 735 / 1440;
const SLOT = [{ cx: 2.1, w: 3.6 }, { cx: 3.95, w: 4.8 }, { cx: CX, w: 6.6 }, { cx: W - 3.95, w: 4.8 }, { cx: W - 2.1, w: 3.6 }];
const CARDS = { signin: "signin.png", reports: "reports.png", home: "home.png", store: "store.png", dark: "home-dark.png" };
function carousel(s, order, y) {
  [0, 4, 1, 3, 2].forEach((slot) => { // outer -> inner -> centre, so the centre card is on top
    const sl = SLOT[slot], w = sl.w, h = w * RATIO;
    shot(s, `!!s-c-${order[slot]}`, CARDS[order[slot]], sl.cx - w / 2, y === undefined ? 3.6 - h / 2 : y, w, h);
  });
}
function dots(s, active) { // Material carousel indicator: the active item is a long pill
  const small = 0.16, big = 0.62, gap = 0.14; let x = CX - (small * 4 + big + gap * 4) / 2;
  for (let i = 0; i < 5; i++) {
    const w = i === active ? big : small;
    s.addShape(S.ROUNDED_RECTANGLE, { objectName: `!!ind${i}`, x, y: 6.62, w, h: small, rectRadius: small / 2,
      fill: { color: i === active ? M.primary : M.outVar }, line: { type: "none" } });
    x += w + gap;
  }
}
const page = () => { const s = pres.addSlide(); s.background = { color: M.surface }; return s; };

async function build() {
  COOKIE = await cookiePng(M.primary);
  const HOME_W = 6.6;

  // 1 seed: one drop; auto-advances (morph.py spec) into the ripple
  let s = page();
  rings(s, CX, CY, SEED, { dash: 0.34 }); core(s, CX, CY, 0.5, "", 6);
  s.addNotes("Opening: advances by itself after 0.7 s.");

  // 2 ripple: the rings open, the title sits in the drop; next slide's objects are parked off the edge
  s = page();
  rings(s, CX, CY, OPEN); core(s, CX, CY, 4.0, "Product\nupdate", 34);
  box(s, "!!hero", W + 0.4, 1.45, 10.5, 4.6, M.hero, { r: 0.5 });
  shot(s, "!!s-home", "home.png", W + 1.2, 2.0, HOME_W, HOME_W * RATIO);
  pill(s, "!!pill", "Daybook 2.0 · out on 14 March", W + 0.3, 6.3, 3.9, 0.5, M.onPc, M.pc);
  T(s, "!!date", "March release", CX - 2, 6.78, 4, 0.4, { align: "center", fontSize: 13, color: M.onVar });

  // 3 flood: the rings grow past the slide (a white wash), the drop moves left, the card glides in
  s = page();
  rings(s, CX, CY, FLOOD, { dash: 26 });
  box(s, "!!hero", 2.2, 1.45, 10.5, 4.6, M.hero, { r: 0.5 });
  shot(s, "!!s-home", "home.png", 8.55, 2.05, HOME_W, HOME_W * RATIO);
  core(s, 2.2, CY, 2.7, "2.0", 40);
  T(s, "!!over", "What changed", 3.85, 1.95, 4.6, 0.4, { fontSize: 14, bold: true, color: M.pc });
  T(s, "!!big", "A calmer\nback office", 3.85, 2.4, 4.6, 1.55, { fontSize: 36, bold: true, color: "FFFFFF", lineSpacingMultiple: 0.95 });
  T(s, "!!body", [
    { text: "Home is a bento board of today's steps", options: { bullet: { indent: 14 }, breakLine: true } },
    { text: "A new till app, same counter habits", options: { bullet: { indent: 14 } } },
  ], 3.85, 4.15, 4.55, 1.3, { fontSize: 14, color: M.inverseOn, paraSpaceAfter: 6 });
  pill(s, "!!pill", "Daybook 2.0 · out on 14 March", 8.8, 6.3, 3.9, 0.5, M.onPc, M.pc);
  shot(s, "!!s-before", "before.png", L, H + 0.4, 5.3, 5.3 * RATIO); // parked below for slide 4

  // 4 before -> after; three markers introduce the next slides
  s = page();
  head(s, "01", "Back office · before and after", "Same steps and data; a new frame and a board that says what to do next");
  shot(s, "!!s-before", "before.png", L, 2.05, 5.3, 5.3 * RATIO);
  shot(s, "!!s-home", "home.png", 6.15, 1.75, 6.58, 6.58 * RATIO);
  pill(s, "!!tagA", "Before", 0.75, 1.72, 1.0, 0.4, M.onVar, M.high);
  pill(s, "!!tagB", "After", 6.3, 1.42, 1.0, 0.4, "FFFFFF", M.primary);
  const P4 = [["Capsule tabs + icon rail", "a pill slides to the open tab"], ["Bento board", "the big tile is the next step"], ["One tonal theme", "light and night from one seed"]];
  P4.forEach(([a, b], i) => {
    const x = L + i * 4.11;
    box(s, `!!pb${i}`, x, 5.62, 3.93, 1.28, M.lowest, { r: 0.28, line: M.outVar });
    dot(s, `!!m${i + 1}`, i + 1, x + 0.48, 6.26);
    T(s, `!!pt${i}`, a, x + 0.9, 5.82, 2.9, 0.42, { fontSize: 16, bold: true });
    T(s, `!!ps${i}`, b, x + 0.9, 6.22, 2.9, 0.5, { fontSize: 12.5, color: M.onVar });
  });

  // 5 zoom: the same picture, scaled past the right and bottom edges; markers hop onto it
  s = page();
  head(s, "01", "Home shows today's work at a glance", null);
  shot(s, "!!s-before", "before.png", -6.2, 2.05, 5.3, 5.3 * RATIO);
  const ZW = 16, ZX = 4.75, ZY = 1.0, k = ZW / 1440;
  shot(s, "!!s-home", "home.png", ZX, ZY, ZW, ZW * RATIO);
  [["Status strip", "branch · day · steps 2 / 4", 117, 187], ["Hero tile", "the next step + a start button", 485, 262], ["Status colours", "grey done · amber next · outline later", 714, 262]]
    .forEach(([a, b, px, py], i) => {
      const y = 1.85 + i * 1.62;
      box(s, `!!pb${i}`, L, y, 3.85, 1.42, M.lowest, { r: 0.28, line: M.outVar });
      T(s, `!!pt${i}`, a, L + 0.82, y + 0.22, 2.9, 0.42, { fontSize: 16, bold: true });
      T(s, `!!ps${i}`, b, L + 0.82, y + 0.64, 2.9, 0.66, { fontSize: 12.5, color: M.onVar });
      dot(s, `!!m${i + 1}`, i + 1, L + 0.45, y + 0.46);
      dot(s, `!!z${i + 1}`, i + 1, ZX + px * k, ZY + py * k, 0.5, M.tertiary);
    });

  // 6 the zoomed picture flies up, the menu picture rises; markers hop again
  s = page();
  head(s, "01", "One frame on every page", "Tabs, tools, the user menu and the icon rail");
  shot(s, "!!s-home", "home.png", ZX, -9.5, ZW, ZW * RATIO);
  const MW = 12.13, mk = MW / 1280, MY = 2.3;
  shot(s, "!!s-menu", "menu.png", L, MY, MW, 520 * mk);
  [["Capsule tabs", 420, 40], ["Status · tools", 1015, 40], ["User menu", 952, 190], ["Icon rail", 68, 112]].forEach(([a, px, py], i) => {
    const x = L + i * 3.07;
    box(s, `!!c${i}`, x, 1.62, 2.9, 0.46, M.sc, { r: 0.23 });
    dot(s, `!!m${i + 1}`, i + 1, x + 0.26, 1.85, 0.4, M.primary, 12);
    T(s, `!!ct${i}`, a, x + 0.58, 1.62, 2.25, 0.46, { fontSize: 13, bold: true, valign: "middle", color: M.onPc });
    dot(s, `!!z${i + 1}`, i + 1, L + px * mk, MY + py * mk, 0.5, M.tertiary);
  });

  // 7 the markers become a list beside a new picture
  s = page();
  head(s, "01", "Motion with a cause", "Each movement explains a change of state");
  shot(s, "!!s-menu", "menu.png", L, H + 0.5, MW, 520 * mk);
  shot(s, "!!s-store", "store.png", L, 1.62, 7.7, 7.7 * RATIO);
  ["Tiles spring in one by one", "Numbers count up, presses spring back", "Page changes slide the tab pill", "Reduced motion turns it all off"].forEach((a, i) => {
    const y = 1.62 + i * 0.98, on = i === 2;
    box(s, `!!c${i}`, 8.55, y, 4.18, 0.82, on ? M.sc : M.lowest, { r: 0.41, line: on ? null : M.outVar });
    dot(s, `!!m${i + 1}`, i + 1, 8.98, y + 0.41);
    T(s, `!!ct${i}`, a, 9.38, y, 3.25, 0.82, { fontSize: 14, bold: on, valign: "middle", color: on ? M.onPc : M.on });
  });
  pill(s, "!!pill", "4 / 4 page changes without a reload", 8.55, 5.92, 4.18, 0.5, "FFFFFF", M.primary);

  // 8 carousel rises from below (cards were not on slide 7: they fade; parked versions would glide)
  const ORDER8 = ["signin", "reports", "home", "store", "dark"];
  s = page();
  head(s, "01", "Every page, one family", "Checked at 1440, 1280 and 390 px, light and night");
  box(s, "!!stage", L, 5.05, R - L, 1.95, M.cont, { r: 0.5 });
  carousel(s, ORDER8);
  T(s, "!!cap", "Home · bento board", CX - 3.5, 5.86, 7, 0.5, { align: "center", fontSize: 17, bold: true });
  dots(s, 2);
  s.addImage({ objectName: "!!s-phone", path: path.join(IMG, "mobile.png"), x: W + 0.3, y: 1.6, w: 1.95, h: 4.0 });

  // 9 the carousel turns two slots; the phone glides in as a satellite; rings parked, invisible, at the badge
  const ORDER9 = ["home", "store", "dark", "signin", "reports"];
  s = page();
  head(s, "01", "Every page, one family", "Checked at 1440, 1280 and 390 px, light and night");
  box(s, "!!stage", L, 5.05, R - L, 1.95, M.cont, { r: 0.5 });
  carousel(s, ORDER9);
  T(s, "!!cap", "Night theme + a 390 px phone", CX - 3.5, 5.86, 7, 0.5, { align: "center", fontSize: 17, bold: true });
  dots(s, 4);
  s.addImage({ objectName: "!!s-phone", path: path.join(IMG, "mobile.png"), x: R - 1.95, y: 1.62, w: 1.95, h: 4.0 });
  rings(s, L + 0.47, 0.92, [0.3, 0.3, 0.3, 0.3, 0.3], { tr: 100, dash: 0.3 });

  // 10 section two: the ripple returns around the badge, KPIs on the right
  s = page();
  const XC = 2.75;
  rings(s, XC, CY, [10.2, 8.5, 6.9, 5.4, 4.2]); core(s, XC, CY, 3.2, "Till", 44);
  T(s, "!!title", "The new till app", 6.75, 0.95, 6.0, 0.62, { fontSize: 28, bold: true, valign: "middle" });
  T(s, "!!sub", "Same counter habits, rebuilt on the new platform", 6.75, 1.6, 6.0, 0.7, { fontSize: 14, color: M.onVar });
  [["54 / 54", "screen checks pass", true], ["0.4 s", "to open a sale"], ["9", "keys on one screen"], ["2", "themes from one seed"]].forEach(([v, l, hero], i) => {
    const x = 6.75 + (i % 2) * 3.04, y = 2.55 + Math.floor(i / 2) * 2.0;
    box(s, `!!k${i}`, x, y, 2.9, 1.82, hero ? M.primary : M.pc, { r: 0.36 });
    T(s, `!!kv${i}`, v, x + 0.25, y + 0.2, 2.5, 0.85, { fontSize: 34, bold: true, color: hero ? "FFFFFF" : M.onPc, valign: "middle" });
    T(s, `!!kl${i}`, l, x + 0.25, y + 1.08, 2.5, 0.6, { fontSize: 13, color: hero ? "FFFFFF" : M.onPc });
  });
  shot(s, "!!s-till-menu", "till-menu.png", L, H + 0.5, 5.9, 5.9 * 0.75);
  shot(s, "!!s-till", "till.png", 6.83, H + 0.5, 5.9, 5.9 * 0.75);

  // 11 the rings wash out, the badge returns, the two screens rise
  s = page();
  rings(s, XC, CY, FLOOD.map((d) => d * 0.8), { tr: 100, dash: 20 });
  head(s, "02", "The till · real screens", "Main menu and sale screen");
  shot(s, "!!s-till-menu", "till-menu.png", L, 1.7, 5.9, 5.9 * 0.75);
  shot(s, "!!s-till", "till.png", 6.83, 1.7, 5.9, 5.9 * 0.75);
  pill(s, "!!tagA", "Main menu", L + 1.45, 6.38, 3.0, 0.42, M.onPc, M.pc);
  pill(s, "!!tagB", "Sale screen", 6.83 + 1.45, 6.38, 3.0, 0.42, "FFFFFF", M.primary);

  // 12 next: the ripple gathers back to the centre
  s = page();
  rings(s, CX, CY, OPEN.map((d) => d * 0.92)); core(s, CX, CY, 3.3, "Next", 32);
  [["14 Mar", "Release to the first branches", L, 1.45], ["Week 2", "Feedback round with shift leads", R - 3.9, 1.45], ["April", "All branches, old screens retired", CX - 1.95, 5.55]]
    .forEach(([a, b, x, y], i) => {
      box(s, `!!n${i}`, x, y, 3.9, 1.45, M.lowest, { r: 0.3, line: M.outVar });
      dot(s, `!!m${i + 1}`, i + 1, x + 0.5, y + 0.5);
      T(s, `!!nt${i}`, a, x + 0.95, y + 0.22, 2.8, 0.45, { fontSize: 17, bold: true, color: M.primary });
      T(s, `!!ns${i}`, b, x + 0.95, y + 0.66, 2.8, 0.7, { fontSize: 12.5, color: M.onVar });
    });

  // 13 the ripple folds back into a drop
  s = page();
  rings(s, CX, CY, SEED, { dash: 0.34 }); core(s, CX, CY, 0.5, "", 6);
  T(s, "!!date", "Thank you", CX - 2, CY + 0.5, 4, 0.5, { align: "center", fontSize: 18, bold: true, color: M.primary });

  await pres.writeFile({ fileName: OUT });
  fs.rmSync(path.join(__dirname, ".cookie.png"), { force: true });
  console.log("wrote", OUT);
}
build().catch((e) => { console.error(e); process.exit(1); });
