# Shared helpers for morph.py and check_morph.py: read the objects of one slide XML the way Morph sees them.
# Each object: name, id, kind ("pic" / "sp"), content (True for pictures and shapes with text: they never
# travel in the transform grammar), geom (prstGeom name or "cust"), box (x, y, w, h in inches), text, img (rId).
import re

EMU = 914400.0
ELEM = re.compile(r'<p:(sp|pic)>.*?</p:\1>', re.S)


def objects(x):
    out = []
    for m in ELEM.finditer(x):
        el, kind = m.group(0), m.group(1)
        nm = re.search(r'<p:cNvPr id="(\d+)" name="([^"]*)"', el)
        off = re.search(r'<a:off x="(-?\d+)" y="(-?\d+)"', el)
        ext = re.search(r'<a:ext cx="(\d+)" cy="(\d+)"', el)
        if not (nm and off and ext):
            continue
        text = "".join(re.findall(r'<a:t>([^<]*)</a:t>', el)).strip()
        g = re.search(r'<a:prstGeom prst="(\w+)"', el)
        geom = "cust" if "<a:custGeom" in el else (g.group(1) if g else "rect")
        img = re.search(r'r:embed="([^"]+)"', el)
        out.append({"id": nm.group(1), "name": nm.group(2), "kind": kind, "geom": geom, "text": text,
                    "img": img.group(1) if img else None, "content": kind == "pic" or bool(text),
                    "box": tuple(int(v) / EMU for v in (off.group(1), off.group(2), ext.group(1), ext.group(2))),
                    "span": m.span()})
    return out


def same_box(a, b, tol=0.02):
    return all(abs(p - q) <= tol for p, q in zip(a, b))


def centre(b):
    return (b[0] + b[2] / 2, b[1] + b[3] / 2)


def off_slide(b, W, H):
    x, y, w, h = b
    return x >= W - 0.01 or y >= H - 0.01 or x + w <= 0.01 or y + h <= 0.01
