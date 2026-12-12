// MD-GPixel Deck kit: Material You (M3 Expressive) objects for pptxgenjs decks that move with Morph.
// Every object here is a Material component or an M3 Expressive shape, drawn so that PowerPoint's Morph
// can tween it: same `!!name` on two slides = the same object in a new state.
//   const K = require("../../lib/m3deck.cjs"); const k = K.kit(pres, { scheme: K.SCHEMES.blue });
// Motion is TRANSFORM (DECK.md, "Motion is transform"): surfaces transform, content never travels.
//   container transform  - a FAB, card, list row or tile becomes the next slide's surface (same name, new
//                          bounds + corner radius + colour); its content fades out, the new content fades in
//                          after the Morph (morph.py "transform" does the renaming and the fade-ins)
//   shape morph          - expressive shapes are custom geometry with the SAME point count (96), so Morph
//                          morphs circle <-> cookie <-> clover <-> sunny <-> pill IN PLACE
//   state layer (ripple) - a translucent circle grows in place from where the "press" happened
//   progress             - wavy linear / circular indicators keep their point count and their anchor: the
//                          wave grows from its start, it never moves
//   indicators           - the active pill of a rail or tab row has one name per destination: it fades
//                          through instead of sliding
const path = require("path");

const W = 13.333, H = 7.5;
// Material 3 tonal schemes (light), hand-picked from M3 tonal palettes. No violet: tertiaries stay teal / olive.
const SCHEMES = {
  blue: { name: "blue", primary: "0061A4", onPrimary: "FFFFFF", pc: "D1E4FF", onPc: "001D36", secondary: "535F70", sc: "D7E3F7", onSc: "101C2B",
    tertiary: "006A6A", tc: "B6EDEC", onTc: "002020", surface: "F8F9FF", low: "F2F3FA", cont: "ECEEF4", high: "E6E8EE", highest: "E0E2E8",
    on: "191C20", onVar: "42474E", outline: "73777F", outVar: "C3C7CF", inv: "2E3135", onInv: "EFF0F7", invPrimary: "9ECAFF" },
  green: { name: "green", primary: "386A20", onPrimary: "FFFFFF", pc: "B8F397", onPc: "072100", secondary: "55624C", sc: "D9E7CB", onSc: "131F0D",
    tertiary: "38656A", tc: "BCEBF0", onTc: "002023", surface: "F8FAF0", low: "F2F5EA", cont: "ECEFE4", high: "E6E9DF", highest: "E1E4D9",
    on: "191D16", onVar: "43483E", outline: "74796D", outVar: "C3C8BB", inv: "2E312A", onInv: "EFF2E7", invPrimary: "9DD67D" },
  amber: { name: "amber", primary: "805600", onPrimary: "FFFFFF", pc: "FFDDB0", onPc: "281800", secondary: "6D5C3F", sc: "F7DFBB", onSc: "261904",
    tertiary: "4D6544", tc: "CFEBC1", onTc: "0B2006", surface: "FFF8F4", low: "FCF2E9", cont: "F6ECE3", high: "F0E6DD", highest: "EBE1D8",
    on: "1F1B16", onVar: "4F4539", outline: "817567", outVar: "D3C4B4", inv: "34302A", onInv: "F9EFE7", invPrimary: "FCBA4F" },
  teal: { name: "teal", primary: "006A6A", onPrimary: "FFFFFF", pc: "9CF1F0", onPc: "002020", secondary: "4A6363", sc: "CCE8E7", onSc: "051F1F",
    tertiary: "4B607C", tc: "D3E4FF", onTc: "041C35", surface: "F4FBFA", low: "EEF5F4", cont: "E9EFEE", high: "E3E9E8", highest: "DDE4E3",
    on: "161D1D", onVar: "3F4948", outline: "6F7979", outVar: "BEC9C8", inv: "2B3231", onInv: "ECF2F1", invPrimary: "80D5D4" },
};
const ERROR = "BA1A1A";
// M3 shape scale at slide size (1 in ~ 96 dp on a 13.33 in slide shown full screen)
const SHAPE = { xs: 0.05, sm: 0.09, md: 0.15, lg: 0.2, xl: 0.3, xxl: 0.45 };

// ---------- M3 Expressive shapes as polar functions (unit radius); all sampled to N points ----------
const N = 96;
const SHAPES = {
  circle: () => 1,
  cookie9: (t) => 0.93 + 0.07 * Math.cos(9 * t),
  cookie4: (t) => 0.9 + 0.1 * Math.cos(4 * t),
  clover4: (t) => 0.78 + 0.22 * Math.pow(Math.abs(Math.cos(2 * t)), 0.9),
  sunny: (t) => 0.92 + 0.08 * Math.cos(8 * t),
  burst: (t) => 0.86 + 0.14 * Math.cos(12 * t),
  flower: (t) => 0.85 + 0.15 * Math.cos(6 * t),
  pentagon: (t) => { const k = Math.PI / 5, a = ((t % (2 * k)) + 2 * k) % (2 * k) - k; return 0.92 * Math.cos(k) / Math.cos(a) * 0.97 + 0.03; },
};
// boundary point of a rounded rect (w x h, radius r) on the ray from its centre at angle t (0 = up, clockwise)
function roundRectR(t, w, h, r) {
  const dx = Math.sin(t), dy = -Math.cos(t);
  const sdf = (x, y) => { const qx = Math.abs(x) - (w / 2 - r), qy = Math.abs(y) - (h / 2 - r);
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r; };
  let lo = 0, hi = Math.hypot(w, h);
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (sdf(dx * m, dy * m) > 0) hi = m; else lo = m; }
  return lo;
}
// points in inches relative to the shape's box, starting at 12 o'clock, clockwise, N points + close
function shapePoints(kind, w, h, o = {}) {
  const pts = [];
  const rot = ((o.rot || 0) * Math.PI) / 180;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * 2 * Math.PI;
    let x, y;
    if (kind === "pill" || kind === "rrect") {
      const r = kind === "pill" ? Math.min(w, h) / 2 : Math.min(o.r || SHAPE.xl, Math.min(w, h) / 2);
      const d = roundRectR(t, w, h, r);
      x = w / 2 + d * Math.sin(t); y = h / 2 - d * Math.cos(t);
    } else {
      const f = SHAPES[kind] || SHAPES.circle, r = f(t - rot);
      x = w / 2 + (w / 2) * r * Math.sin(t); y = h / 2 - (h / 2) * r * Math.cos(t);
    }
    pts.push({ x: +x.toFixed(4), y: +y.toFixed(4) });
  }
  pts.push({ close: true });
  return pts;
}

function kit(pres, opt = {}) {
  const S = pres.shapes, F = opt.font || "Segoe UI";
  let sc = opt.scheme || SCHEMES.blue;
  const k = { W, H, S, F, SHAPE, ERROR, get sc() { return sc; }, set sc(v) { sc = v; } };

  k.page = (bg) => { const s = pres.addSlide(); s.background = { color: bg || sc.surface }; return s; };
  k.T = (s, name, text, x, y, w, h, o = {}) => s.addText(text, Object.assign({ objectName: name, x, y, w, h, fontFace: F, fontSize: 14,
    color: sc.on, margin: 0, valign: "top", isTextBox: true, fit: "none" }, o));
  // container: a Material surface (card, tile, sheet, app bar) = rounded rect with a tonal fill
  k.box = (s, name, x, y, w, h, fill, o = {}) => s.addShape(S.ROUNDED_RECTANGLE, { objectName: name, x, y, w, h,
    rectRadius: Math.min(o.r === undefined ? SHAPE.xl : o.r, Math.min(w, h) / 2),
    fill: { color: fill, transparency: o.tr || 0 }, line: o.line ? { color: o.line, width: o.lw || 1 } : { type: "none" } });
  // expressive shape (custom geometry, N points): morphs into any other expressive shape of the same name
  k.shape = (s, name, kind, x, y, w, h, fill, o = {}) => s.addShape(S.CUSTOM_GEOMETRY, { objectName: name, x, y, w, h,
    points: shapePoints(kind, w, h, o), fill: { color: fill, transparency: o.tr || 0 },
    line: o.line ? { color: o.line, width: o.lw || 1, transparency: o.ltr || 0 } : { type: "none" } });
  // a shape with a centred label (the label is its own text box so it can change words in place)
  k.badgeShape = (s, name, kind, cx, cy, d, fill, label, o = {}) => {
    k.shape(s, name, kind, cx - d / 2, cy - d / 2, d, d, fill, o);
    k.T(s, name + "T", label, cx - d / 2, cy - d / 2, d, d, { align: "center", valign: "middle", bold: true,
      fontSize: o.fs || Math.round(d * 22), color: o.color || "FFFFFF", fontFace: o.font || F, lineSpacingMultiple: 0.9 });
  };
  // state layer: the ripple of a press, an 8-16 % tint of the content colour
  k.ripple = (s, name, cx, cy, d, color, tr = 86) => s.addShape(S.OVAL, { objectName: name, x: cx - d / 2, y: cy - d / 2, w: d, h: d,
    fill: { color, transparency: tr }, line: { type: "none" } });
  // FAB (56 dp, 16 dp corners) and extended FAB; one name so a FAB can extend or grow into a screen
  k.fab = (s, name, x, y, w, h, label, o = {}) => {
    k.box(s, name, x, y, w, h, o.fill || sc.pc, { r: o.r === undefined ? Math.min(h * 0.29, 0.3) : o.r });
    k.T(s, name + "T", label, x, y, w, h, { align: "center", valign: "middle", bold: true, fontSize: o.fs || 16, color: o.color || sc.onPc });
  };
  // buttons: filled / tonal / outlined pills, 40 dp
  k.button = (s, name, label, x, y, w, kind = "filled", o = {}) => {
    const h = o.h || 0.5, fill = kind === "filled" ? sc.primary : kind === "tonal" ? sc.sc : "FFFFFF";
    s.addText(label, { objectName: name, shape: S.ROUNDED_RECTANGLE, rectRadius: h / 2, x, y, w, h,
      fill: { color: fill, transparency: kind === "outlined" ? 100 : 0 }, line: kind === "outlined" ? { color: sc.outline, width: 1 } : { type: "none" },
      fontFace: F, fontSize: o.fs || 14, bold: true, color: kind === "filled" ? sc.onPrimary : kind === "tonal" ? sc.onSc : sc.primary,
      align: "center", valign: "middle", margin: 0 });
  };
  // chips: 32 dp, 8 dp corners; selected filter chip = secondary container with a check
  k.chip = (s, name, label, x, y, o = {}) => {
    const h = o.h || 0.42, w = o.w || 0.3 + label.length * (o.fs || 13) * 0.0105 + (o.selected ? 0.28 : 0);
    s.addText((o.selected ? "✓  " : "") + label, { objectName: name, shape: S.ROUNDED_RECTANGLE, rectRadius: SHAPE.sm, x, y, w, h,
      fill: { color: o.selected ? (o.fill || sc.sc) : "FFFFFF", transparency: o.selected ? 0 : (o.clear ? 100 : 0) },
      line: o.selected ? { type: "none" } : { color: sc.outVar, width: 1 }, fontFace: F, fontSize: o.fs || 13, bold: !!o.selected,
      color: o.selected ? (o.color || sc.onSc) : sc.onVar, align: "center", valign: "middle", margin: 0 });
    return w;
  };
  // badge: the small error-coloured count on an icon
  k.badge = (s, name, n, cx, cy, d = 0.42, o = {}) => s.addText(String(n), { objectName: name, shape: S.OVAL, x: cx - d / 2, y: cy - d / 2,
    w: d, h: d, fill: { color: o.fill || ERROR }, line: { color: o.ring || "FFFFFF", width: 2 }, fontFace: F, fontSize: o.fs || Math.round(d * 30),
    bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
  // navigation rail: destinations with an active-indicator pill (one name per destination: it fades through)
  k.rail = (s, x, y, items, active, o = {}) => {
    const gap = o.gap || 1.0, iw = 0.86, ih = 0.46;
    items.forEach((it, i) => {
      const cy = y + i * gap;
      if (i === active) k.box(s, `!!railInd${i}`, x + 0.07, cy, iw, ih, sc.sc, { r: ih / 2 });
      k.shape(s, `!!railIc${i}`, it.icon || "circle", x + 0.5 - 0.11, cy + ih / 2 - 0.11, 0.22, 0.22,
        i === active ? sc.onSc : sc.onVar, { tr: i === active ? 0 : 0 });
      k.T(s, `!!railLb${i}`, it.label, x - 0.1, cy + ih + 0.04, 1.2, 0.3, { align: "center", fontSize: 11, bold: i === active,
        color: i === active ? sc.on : sc.onVar });
    });
  };
  // tabs: labels with a 3 dp indicator under the active one (one name per tab: it fades through)
  k.tabs = (s, x, y, w, labels, active) => {
    const tw = w / labels.length;
    labels.forEach((l, i) => k.T(s, `!!tab${i}`, l, x + i * tw, y, tw, 0.42, { align: "center", valign: "middle", fontSize: 14,
      bold: i === active, color: i === active ? sc.primary : sc.onVar }));
    s.addShape(S.LINE, { objectName: "!!tabRule", x, y: y + 0.48, w, h: 0, line: { color: sc.outVar, width: 1 } });
    k.box(s, `!!tabInd${active}`, x + active * tw + tw * 0.22, y + 0.44, tw * 0.56, 0.06, sc.primary, { r: 0.03 });
  };
  // wavy linear progress (M3 Expressive): wave indicator, a gap, the flat track, a stop dot at the end
  k.wavy = (s, name, x, y, w, frac, o = {}) => {
    const amp = o.amp || 0.045, wl = o.wl || 0.32, lw = o.lw || 4, color = o.color || sc.primary, track = o.track || sc.highest;
    const len = Math.max(0.12, w * frac), n = 72, pts = [];
    for (let i = 0; i <= n; i++) { const px = (len * i) / n; pts.push({ x: +px.toFixed(4), y: +(amp + amp * Math.sin((px / wl) * 2 * Math.PI)).toFixed(4) }); }
    s.addShape(S.CUSTOM_GEOMETRY, { objectName: name + "W", x, y: y - amp, w: len, h: amp * 2, points: pts, fill: { type: "none" },
      line: { color, width: lw } });
    const tx = x + len + 0.1, tw = Math.max(0.02, w - len - 0.1);
    k.box(s, name + "Tr", tx, y - 0.035, tw, 0.07, track, { r: 0.035, tr: frac >= 0.999 ? 100 : 0 });
    s.addShape(S.OVAL, { objectName: name + "Dot", x: x + w - 0.07, y: y - 0.035, w: 0.07, h: 0.07, fill: { color, transparency: frac >= 0.999 ? 100 : 0 }, line: { type: "none" } });
  };
  // circular progress (M3 Expressive): a wavy indicator arc and a track arc with gaps, about (cx, cy)
  k.ring = (s, name, cx, cy, d, frac, o = {}) => {
    const r = d / 2, lw = o.lw || 6, amp = o.amp === undefined ? Math.min(0.045, d * 0.007) : o.amp, waves = o.waves || Math.max(10, Math.round(d * 4.5)), color = o.color || sc.primary;
    const gap = 0.06, a1 = Math.max(0.02, frac) * (1 - (frac >= 0.999 ? 0 : gap)) * 2 * Math.PI, n = 120;
    const arc = (from, to, wav) => { const p = []; for (let i = 0; i <= n; i++) { const t = from + ((to - from) * i) / n;
      const rr = r + (wav ? amp * Math.sin(t * waves) : 0); p.push({ x: +(r + rr * Math.sin(t)).toFixed(4), y: +(r - rr * Math.cos(t)).toFixed(4) }); } return p; };
    s.addShape(S.CUSTOM_GEOMETRY, { objectName: name + "I", x: cx - r, y: cy - r, w: d, h: d, points: arc(0, a1, true), fill: { type: "none" }, line: { color, width: lw } });
    const t0 = a1 + gap * Math.PI, t1 = 2 * Math.PI - gap * Math.PI;
    s.addShape(S.CUSTOM_GEOMETRY, { objectName: name + "Tr", x: cx - r, y: cy - r, w: d, h: d, points: arc(Math.min(t0, t1 - 0.01), t1, false), fill: { type: "none" },
      line: { color: o.track || sc.highest, width: lw, transparency: frac >= 0.999 ? 100 : 0 } });
  };
  // list item: leading shape with a number, headline, supporting text
  k.listItem = (s, name, x, y, w, head, sub, o = {}) => {
    const h = o.h || 0.9;
    if (o.card) k.box(s, name + "Bg", x, y, w, h, o.card, { r: SHAPE.lg });
    k.badgeShape(s, name + "L", o.shape || "circle", x + 0.45, y + h / 2, 0.52, o.lead || sc.primary, o.n || "", { fs: 15, color: o.leadOn || sc.onPrimary });
    k.T(s, name + "H", head, x + 0.9, y + 0.14, w - 1.0, 0.36, { fontSize: 16, bold: true, color: o.color || sc.on });
    k.T(s, name + "S", sub, x + 0.9, y + 0.48, w - 1.0, 0.34, { fontSize: 12.5, color: o.subColor || sc.onVar });
  };
  // snackbar: inverse surface, one line, one action
  k.snackbar = (s, name, text, action, x, y, w) => {
    k.box(s, name, x, y, w, 0.6, sc.inv, { r: SHAPE.xs * 1.6 });
    k.T(s, name + "T", text, x + 0.3, y, w - 1.8, 0.6, { valign: "middle", fontSize: 13, color: sc.onInv });
    k.T(s, name + "A", action, x + w - 1.4, y, 1.15, 0.6, { valign: "middle", align: "right", fontSize: 13, bold: true, color: sc.invPrimary });
  };
  // screenshot in a rounded frame (morph.py rounds pictures named "!!s...")
  k.shot = (s, name, file, x, y, w, h) => s.addImage({ objectName: name, path: file, x, y, w, h });
  // screenshot cropped to a box (M3 carousel items mask their content instead of squashing it);
  // ratio = picture height / width; the crop keeps the top-left, where an app screen keeps its point
  k.crop = (s, name, file, x, y, w, h, ratio) => {
    let iw = h / ratio, ih = h;
    if (iw < w) { iw = w; ih = w * ratio; }
    s.addImage({ objectName: name, path: file, x, y, w: iw, h: ih, sizing: { type: "crop", x: 0, y: 0, w, h } });
  };
  // two-tone display line (the reference sites' word emphasis, in Material weights): [["calm ", 0], ["back office", 1]]
  k.display = (s, name, parts, x, y, w, h, o = {}) => k.T(s, name, parts.map(([t, hi], i) => ({ text: t,
    options: { bold: !!hi || o.allBold, color: hi ? (o.hi || sc.primary) : (o.color || sc.on), fontFace: hi ? F : (o.lightFont || F + " Light"),
      breakLine: t.endsWith("\n") } })).map((r) => (r.text = r.text.replace(/\n$/, ""), r)), x, y, w, h,
    Object.assign({ fontSize: o.fs || 44, lineSpacingMultiple: 0.92 }, o.text || {}));
  return k;
}

module.exports = { kit, SCHEMES, SHAPE, W, H, N, shapePoints, ERROR };
