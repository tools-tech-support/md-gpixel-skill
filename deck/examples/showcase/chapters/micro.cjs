// Chapter 04 "Micro-transitions": the twenty small state changes of motion/micro/, played by PowerPoint.
// Ten cards per slide; the next slide is the same ten cards one state later, so Morph plays every card's change
// at once. Each change is written in the transform grammar (DECK.md): a surface transforms, a shape morphs in
// place, content fades through; a few run after the Morph (digits and words rise, a snackbar enters, the error
// field shakes once). Names that start with "!!mv-" are the components whose Material spec moves them (a burst, a text field's floating label,
// a FAB menu's actions, a group of avatars, a fanned stack).
//   1-2  transitions 01-10, before -> after          3-4  transitions 11-20, before -> after
module.exports = async function micro({ k, K, pres }) {
const C = K.SCHEMES.blue;
k.sc = C;
const S = pres.shapes, F = "Segoe UI", ERR = K.ERROR;
const { W } = K;
const L = 0.6, GAP = 0.18, CW = (W - 2 * L - 4 * GAP) / 5, CH = 2.78;
const ROWS = [1.55, 1.55 + CH + 0.2];

const LIST = [
  ["3D tilt", "pointer · emphasized"], ["Number pop-in", "stagger · decelerate"], ["Text state swap", "shared axis · width follows"],
  ["Confetti burst", "expressive shapes"], ["Gooey plus reveal", "FAB menu · actions bud out"], ["Icon swap", "shape morph · fade through"],
  ["Success check", "progress → fill → check"], ["Avatar group hover", "the group opens up"], ["Card stack hover", "the stack fans out"],
  ["Error state shake", "error role · one shake"], ["Input clear", "value dissolves · label settles"], ["Skeleton reveal", "fade through"],
  ["Text reveal", "lines rise one by one"], ["Shimmer text", "tonal sweep while working"], ["Organic shimmer", "shape morph · tonal light"],
  ["Dropdown morph", "menu · container transform"], ["Toast open/close", "snackbar enters"], ["Like button", "fill · burst · count"],
  ["Learn more hover", "state layer grows"], ["Checkbox check", "fill · check appears"],
];

const T = (s, name, text, x, y, w, h, o = {}) => k.T(s, name, text, x, y, w, h, Object.assign({ align: "center", valign: "middle" }, o));
const oval = (s, name, x, y, d, fill, o = {}) => s.addShape(S.OVAL, { objectName: name, x, y, w: d, h: d,
  fill: { color: fill, transparency: o.tr || 0 }, line: o.line ? { color: o.line, width: o.lw || 1 } : { type: "none" } });
const rrect = (s, name, x, y, w, h, fill, o = {}) => s.addShape(S.ROUNDED_RECTANGLE, { objectName: name, x, y, w, h,
  rectRadius: Math.min(o.r === undefined ? 0.15 : o.r, Math.min(w, h) / 2), rotate: o.rot || 0,
  fill: { color: fill, transparency: o.tr || 0 }, line: o.line ? { color: o.line, width: o.lw || 1 } : { type: "none" } });

// every demo draws inside its card's stage: (x, y) top-left, (w, h) size, (cx, cy) centre; st = 0 before, 1 after
const D = {
  1(s, { cx, cy }, st) { // 3D tilt: the card leans toward the pointer (Morph tweens the rotation)
    const r = st ? -7 : 0;
    rrect(s, "!!u1c", cx - 0.78, cy - 0.52, 1.56, 1.04, "FFFFFF", { r: 0.2, line: C.outVar, rot: r });
    T(s, "!!u1t", [{ text: "Today", options: { fontSize: 10, color: C.onVar, breakLine: true } }, { text: "1,482", options: { fontSize: 22, bold: true, color: C.primary } }],
      cx - 0.78, cy - 0.52, 1.56, 1.04, { rotate: r });
    if (st) oval(s, "!!u1p", cx + 0.38, cy - 0.68, 0.22, C.primary, { tr: 70 }); // the pointer
  },
  2(s, { cx, cy }, st) { // number pop-in: each digit rises into place after the Morph
    if (!st) T(s, "!!u2z", "· · · ·", cx - 0.8, cy - 0.45, 1.6, 0.6, { fontSize: 22, color: C.outVar, bold: true });
    else { let dx = cx - 0.62; ["1", ",", "4", "8", "2"].forEach((d, j) => { const w = d === "," ? 0.14 : 0.27;
      T(s, `!!u2d${j}`, d, dx, cy - 0.45, w, 0.6, { fontSize: 28, bold: true, color: C.primary }); dx += w; }); }
    T(s, "!!u2l", "items in this branch", cx - 0.95, cy + 0.25, 1.9, 0.3, { fontSize: 10.5, color: C.onVar });
  },
  3(s, { cx, cy }, st) { // text state swap: the button keeps its centre, its width follows the words
    const w = st ? 1.3 : 1.8;
    rrect(s, "!!u3b", cx - w / 2, cy - 0.25, w, 0.5, st ? C.tertiary : C.primary, { r: 0.25 });
    T(s, "!!u3t", st ? "Saved  ✓" : "Save changes", cx - w / 2, cy - 0.25, w, 0.5, { fontSize: 12, bold: true, color: "FFFFFF" });
  },
  4(s, { cx, cy }, st) { // confetti burst: small expressive shapes burst out of the button
    const kinds = ["cookie4", "clover4", "sunny", "pill"], cols = [C.primary, C.tertiary, "7FC4FF", "4FD8D7"];
    for (let j = 0; j < 10; j++) {
      const a = (-170 + j * 160 / 9) * Math.PI / 180, r = 0.62 + (j % 3) * 0.16, d = st ? 0.15 + (j % 2) * 0.05 : 0.04;
      const px = st ? cx + r * Math.cos(a) : cx, py = st ? cy + 0.25 + r * Math.sin(a) : cy + 0.35;
      k.shape(s, `!!mv-u4p${j}`, kinds[j % 4], px - d / 2, py - d / 2, kinds[j % 4] === "pill" ? d * 1.8 : d, d, cols[j % 4], { tr: st ? 0 : 100, rot: j * 25 });
    }
    rrect(s, "!!u4b", cx - 0.72, cy + 0.12, 1.44, 0.46, C.primary, { r: 0.23 });
    T(s, "!!u4t", "Complete", cx - 0.72, cy + 0.12, 1.44, 0.46, { fontSize: 12, bold: true, color: "FFFFFF" });
  },
  5(s, { cx, cy }, st) { // FAB menu: the actions bud out of the FAB, the plus turns into a close
    const fx = cx + 0.25, fy = cy + 0.42;
    ["Bill", "Receipt", "Report"].forEach((l, j) => {
      const box = st ? [fx + 0.6 - 1.4, fy - 0.42 * (j + 1), 1.4, 0.36] : [fx + 0.1, fy + 0.1, 0.4, 0.36];
      rrect(s, `!!mv-u5a${j}`, ...box, C.sc, { r: 0.18, tr: st ? 0 : 100 });
      if (st) T(s, `!!u5l${j}`, l, ...box, { fontSize: 11, bold: true, color: C.onSc });
    });
    rrect(s, "!!u5f", fx, fy, 0.6, 0.6, st ? C.primary : C.pc, { r: 0.18 });
    T(s, "!!u5g", st ? "✕" : "+", fx, fy, 0.6, 0.6, { fontSize: st ? 16 : 24, bold: true, color: st ? "FFFFFF" : C.onPc });
  },
  6(s, { cx, cy }, st) { // icon swap: the button's shape morphs in place, the icon fades through
    k.shape(s, "!!u6b", st ? "cookie4" : "circle", cx - 0.48, cy - 0.48, 0.96, 0.96, st ? C.primary : C.sc);
    T(s, "!!u6g", st ? "❚❚" : "▶", cx - 0.48, cy - 0.48, 0.96, 0.96, { fontSize: st ? 18 : 22, color: st ? "FFFFFF" : C.onSc, fontFace: "Segoe UI Symbol" });
  },
  7(s, { cx, cy }, st) { // success check: the ring closes, the centre fills, the check appears
    k.ring(s, "!!u7", cx, cy, 1.25, st ? 1 : 0.62, { lw: 6, amp: 0.02, waves: 12 });
    k.shape(s, "!!u7f", "circle", cx - 0.45, cy - 0.45, 0.9, 0.9, C.primary, { tr: st ? 0 : 100 });
    if (st) T(s, "!!u7c", "✓", cx - 0.45, cy - 0.45, 0.9, 0.9, { fontSize: 30, bold: true, color: "FFFFFF" });
  },
  8(s, { cx, cy }, st) { // avatar group: the group opens up, then says who is there
    const cols = [C.primary, C.tertiary, C.secondary, "7FC4FF"];
    ["A", "N", "P", "K"].forEach((l, j) => {
      const x = st ? cx - 1.0 + j * 0.52 : cx - 0.68 + j * 0.3, d = st ? 0.46 : 0.5;
      s.addText(l, { objectName: `!!mv-u8a${j}`, shape: S.OVAL, x, y: cy - 0.4 + (0.5 - d) / 2, w: d, h: d, fill: { color: cols[j] },
        line: { color: "FFFFFF", width: 2 }, fontFace: F, fontSize: 13, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    });
    if (st) T(s, "!!u8t", "4 people on shift", cx - 0.95, cy + 0.25, 1.9, 0.32, { fontSize: 11, color: C.onVar });
  },
  9(s, { cx, cy }, st) { // card stack: the stack fans out
    [0, 2, 1].forEach((j) => {
      const rot = st ? [-14, 0, 14][j] : [-3, 0, 3][j], dx = st ? [-0.55, 0, 0.55][j] : [-0.06, 0, 0.06][j];
      rrect(s, `!!mv-u9c${j}`, cx - 0.42 + dx, cy - 0.62 + (j === 1 ? 0 : 0.06), 0.84, 1.16, j === 1 ? C.pc : "FFFFFF", { r: 0.14, line: C.outVar, rot });
    });
  },
  10(s, { cx, cy }, st) { // error: outline and label take the error colour, the field shakes once, the hint appears
    rrect(s, "!!u10f", cx - 0.95, cy - 0.38, 1.9, 0.62, "FFFFFF", { r: 0.08, line: st ? ERR : C.outline, lw: st ? 2 : 1 });
    k.T(s, "!!u10l", "Branch code", cx - 0.82, cy - 0.33, 1.4, 0.22, { fontSize: 9.5, color: st ? ERR : C.onVar });
    k.T(s, "!!u10v", "04A2", cx - 0.82, cy - 0.12, 1.4, 0.3, { fontSize: 14, color: C.on });
    if (st) k.T(s, "!!u10h", "Enter 4 digits", cx - 0.95, cy + 0.32, 1.9, 0.28, { fontSize: 10, color: ERR });
  },
  11(s, { cx, cy }, st) { // input clear: the value dissolves, the label settles back into the field
    rrect(s, "!!u11f", cx - 0.95, cy - 0.32, 1.9, 0.64, C.high, { r: 0.08 });
    if (!st) {
      k.T(s, "!!mv-u11l", "Search", cx - 0.82, cy - 0.28, 1.3, 0.22, { fontSize: 9.5, color: C.primary });
      k.T(s, "!!u11v", "Receipt 0412", cx - 0.82, cy - 0.06, 1.4, 0.3, { fontSize: 13, color: C.on });
      T(s, "!!u11x", "×", cx + 0.55, cy - 0.2, 0.32, 0.4, { fontSize: 12, color: C.onVar });
    } else k.T(s, "!!mv-u11l", "Search", cx - 0.82, cy - 0.32, 1.4, 0.64, { fontSize: 13, color: C.onVar, valign: "middle" });
  },
  12(s, { cx, cy }, st) { // skeleton: placeholders at the content's geometry, then the content fades through
    k.shape(s, "!!u12a", "circle", cx - 0.95, cy - 0.32, 0.56, 0.56, st ? C.primary : C.highest);
    if (!st) [[0, 1.15], [0.3, 0.8]].forEach(([dy, w], j) => rrect(s, `!!u12b${j}`, cx - 0.25, cy - 0.24 + dy, w, 0.16, C.highest, { r: 0.08 }));
    else {
      k.T(s, "!!u12t0", "Bill 0412", cx - 0.25, cy - 0.32, 1.25, 0.3, { fontSize: 13, bold: true });
      k.T(s, "!!u12t1", "3 items · 129.00", cx - 0.25, cy - 0.02, 1.25, 0.28, { fontSize: 10.5, color: C.onVar });
    }
  },
  13(s, { cx, cy }, st) { // text reveal: the lines rise one by one after the Morph
    if (!st) rrect(s, "!!u13c", cx - 0.9, cy - 0.45, 0.04, 0.4, C.primary, { r: 0.02 });
    else [["A calmer", 13, C.onVar], ["back office", 19, C.primary], ["for every branch", 12, C.on]].forEach(([t, fs, c], j) =>
      k.T(s, `!!u13w${j}`, t, cx - 0.9, cy - 0.6 + j * 0.4, 1.9, 0.4, { fontSize: fs, bold: j === 1, color: c, valign: "middle" }));
  },
  14(s, { cx, cy }, st) { // shimmer: a tonal highlight sweeps across the words while work runs
    rrect(s, "!!u14h", cx - 0.98, cy - 0.24, st ? 1.96 : 0.16, 0.48, C.pc, { r: 0.24 });
    T(s, "!!u14t", "Writing the summary…", cx - 0.98, cy - 0.24, 1.96, 0.48, { fontSize: 12, color: C.onPc });
  },
  15(s, { cx, cy }, st) { // organic shimmer: an expressive shape of tonal light breathes and turns in place
    k.shape(s, "!!u15s", st ? "clover4" : "cookie9", cx - 0.68, cy - 0.68, 1.36, 1.36, st ? C.tc : C.pc, { rot: st ? 45 : 0 });
    T(s, "!!u15l", "Thinking", cx - 0.68, cy - 0.68, 1.36, 1.36, { fontSize: 12, bold: true, color: C.onPc });
  },
  16(s, { cx, cy }, st) { // dropdown: the button is the menu's container; it transforms, the items fade in after
    rrect(s, "!!u16m", cx - 0.8, cy - 0.78, 1.6, st ? 1.72 : 0.46, st ? "FFFFFF" : C.pc, { r: 0.2, line: st ? C.outVar : null });
    k.T(s, "!!u16t", st ? "Sort  ▴" : "Sort  ▾", cx - 0.62, cy - 0.78, 1.3, 0.46, { fontSize: 12, bold: true, color: st ? C.primary : C.onPc, valign: "middle" });
    if (st) ["Newest", "Total", "Branch"].forEach((t, j) => {
      if (j === 0) rrect(s, "!!u16h", cx - 0.72, cy - 0.3, 1.44, 0.38, C.sc, { r: 0.1 });
      k.T(s, `!!u16i${j}`, t, cx - 0.62, cy - 0.3 + j * 0.4, 1.3, 0.38, { fontSize: 11.5, color: C.on, valign: "middle" });
    });
  },
  17(s, { cx, cy }, st) { // toast: the row leaves, the snackbar enters from below after the Morph
    if (!st) {
      rrect(s, "!!u17r", cx - 0.98, cy - 0.62, 1.96, 0.52, "FFFFFF", { r: 0.12, line: C.outVar });
      k.T(s, "!!u17rt", "Bill 0412  ·  archive", cx - 0.85, cy - 0.62, 1.7, 0.52, { fontSize: 11, valign: "middle" });
    } else {
      rrect(s, "!!u17b", cx - 0.98, cy + 0.1, 1.96, 0.5, C.inv, { r: 0.08 });
      k.T(s, "!!u17bt", "Archived", cx - 0.85, cy + 0.1, 1.0, 0.5, { fontSize: 11, color: C.onInv, valign: "middle" });
      k.T(s, "!!u17ba", "Undo", cx + 0.2, cy + 0.1, 0.65, 0.5, { fontSize: 11, bold: true, color: C.invPrimary, valign: "middle", align: "right" });
    }
  },
  18(s, { cx, cy }, st) { // like: the heart fills, a state-layer ring bursts in place, the count rolls
    k.ripple(s, "!!u18r", cx - 0.35, cy, st ? 1.5 : 0.2, ERR, st ? 100 : 70);
    T(s, "!!u18h", st ? "♥" : "♡", cx - 0.7, cy - 0.35, 0.7, 0.7, { fontSize: 30, color: st ? ERR : C.onVar, fontFace: "Segoe UI Symbol" });
    k.T(s, "!!u18n", st ? "13" : "12", cx + 0.1, cy - 0.35, 0.8, 0.7, { fontSize: 20, bold: true, color: st ? ERR : C.onVar, valign: "middle" });
  },
  19(s, { cx, cy }, st) { // learn more: the state layer grows from the leading edge into a tonal pill
    rrect(s, "!!u19s", cx - 0.9, cy - 0.27, st ? 1.8 : 0.1, 0.54, C.pc, { r: 0.27, tr: st ? 0 : 100 });
    T(s, "!!u19t", "Learn more  →", cx - 0.9, cy - 0.27, 1.8, 0.54, { fontSize: 13, bold: true, color: C.primary });
  },
  20(s, { cx, cy }, st) { // checkbox: the box fills, the check appears
    rrect(s, "!!u20b", cx - 0.85, cy - 0.21, 0.42, 0.42, st ? C.primary : "FFFFFF", { r: 0.07, line: st ? null : C.onVar, lw: 2 });
    if (st) T(s, "!!u20c", "✓", cx - 0.85, cy - 0.21, 0.42, 0.42, { fontSize: 16, bold: true, color: "FFFFFF" });
    k.T(s, "!!u20l", "Notify me", cx - 0.28, cy - 0.21, 1.2, 0.42, { fontSize: 13, valign: "middle" });
  },
};

function cards(s, from, st) {
  for (let p = 0; p < 10; p++) {
    const i = from + p, x = L + (p % 5) * (CW + GAP), y = ROWS[Math.floor(p / 5)];
    k.box(s, `!!mt${p}`, x, y, CW, CH, C.low, { r: K.SHAPE.xl });
    const st_ = { x: x + 0.15, y: y + 0.15, w: CW - 0.3, h: 1.85 };
    D[i](s, Object.assign(st_, { cx: st_.x + st_.w / 2, cy: st_.y + st_.h / 2 }), st);
    k.T(s, `!!mtN${p}`, String(i).padStart(2, "0"), x + 0.18, y + 2.08, 0.36, 0.32, { fontSize: 12, bold: true, color: C.primary, valign: "middle" });
    k.T(s, `!!mtH${p}`, LIST[i - 1][0], x + 0.52, y + 2.08, CW - 0.6, 0.32, { fontSize: 12.5, bold: true, valign: "middle" });
    k.T(s, `!!mtS${p}`, LIST[i - 1][1], x + 0.52, y + 2.38, CW - 0.6, 0.28, { fontSize: 10, color: C.onVar });
  }
}
const head = (s, a, b) => {
  k.T(s, "!!title", `Micro-transitions  ·  ${a} to ${b}`, L, 0.45, 9, 0.6, { fontSize: 26, bold: true, valign: "middle" });
  k.T(s, "!!sub", "Each card goes from before to after in one slide change: surfaces transform, content fades through", L, 1.0, 11, 0.35,
    { fontSize: 13, color: C.onVar });
};
const AFTER = (from) => ({
  ms: 900,
  entr: { names: from === 1 ? [0, 1, 2, 3, 4].map((j) => `!!u2d${j}`) : ["!!u13w0", "!!u13w1", "!!u13w2", ["!!u17b", "!!u17bt", "!!u17ba"]],
    stagger_ms: 110, dur_ms: 360, dx: 0, dy: 0.03, fade_ms: 260 },
  shake: from === 1 ? { names: ["!!u10f", "!!u10l", "!!u10v"], dur_ms: 420, amp: 0.006 } : undefined,
});

let s;
for (const from of [1, 11]) {
  s = k.page(C.surface, { ms: 1100 });
  head(s, from, from + 9);
  cards(s, from, 0);
  s = k.page(C.surface, AFTER(from));
  head(s, from, from + 9);
  cards(s, from, 1);
}
return s;
};
