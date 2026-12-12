# Add PowerPoint Morph transitions to a generated deck (pptxgenjs or any OOXML writer), and give
# screenshots a rounded frame. Run it AFTER harden.py (harden renumbers ids; morph pairs by NAME).
#   python3 morph.py in.pptx out.pptx [spec.json]
# spec.json (all keys optional):
#   {"default_ms": 1500,                       # Morph duration for every slide
#    "slides": {"1": {"ms": 1000, "auto_ms": 700}},  # per slide: duration, and auto-advance after N ms
#    "round_prefix": "!!s", "round_adj": 6000, # pictures named "!!s..." get roundRect, radius = adj/100000 of the short side
#                                              (a list of prefixes works too: ["!!s-", "!!mv-s-"])
#    "outline": "C3C8BB",                      # hairline around those pictures ("" = none)
#    "entrances": {"2": {"names": ["!!lab0", ["!!row1", "!!row1T"]], "stagger_ms": 250, "dur_ms": 500, "dx": 0, "dy": 0.04}},
#        after the slide's Morph, these objects fade in and glide from (dx, dy) (fractions of the slide) to their
#        place, one after another, with no click (the "fade-up stagger" PowerPoint writes as Fade + a motion path)
#    "round_caps": ["!!prog"],                 # shapes whose name starts with one of these get round line caps
#        (wavy progress indicators: pptxgenjs cannot set the cap itself)
#    "shakes": {"12": {"names": ["!!field", "!!fieldT"], "dur_ms": 420, "amp": 0.008}},
#        after the Morph these objects shake sideways once (an emphasis motion path, no fade: the M3 error shake)
#    "transform": {"fade_ms": 300, "stagger_ms": 30, "max_stagger_ms": 240}}
#        the transform grammar (DECK.md, "Motion is transform"): content (text, pictures) never travels, scales
#        or cross-fades. A content object whose box or words change from the slide before is renamed "name~N", so Morph does
#        not pair it: the old one fades out while its container transforms, and every new piece of content
#        (and every new shape that is not a surface) fades in AFTER the Morph (Material "fade through" inside
#        a container transform), in reading order. New surfaces fade in during the Morph.
#        Names that start with "!!mv-" are left alone: the few Material components whose spec MOVES them
#        (the carousel's items and indicator, a burst, a FAB menu's actions, a fanned stack); see DECK.md.
# Markup = what PowerPoint itself writes: p159:morph byObject inside mc:AlternateContent, fade fallback
# for viewers without Morph (LibreOffice, Keynote, PowerPoint 2016 and older).
import json, os, re, sys, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pptx_objs import objects, same_box

src, dst = sys.argv[1], sys.argv[2]
spec = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else {}
DEF = spec.get("default_ms", 1500)
PER = {int(k): v for k, v in spec.get("slides", {}).items()}
PREFIX, ADJ, OUTLINE = spec.get("round_prefix", "!!s"), spec.get("round_adj", 6000), spec.get("outline", "C3C8BB")
PREFIXES = tuple(PREFIX) if isinstance(PREFIX, list) else ((PREFIX,) if PREFIX else ())
MOVE = "!!mv-"  # motion by design: never renamed here, never flagged by check_morph.py
SHK = {int(k): v for k, v in spec.get("shakes", {}).items()}

def transition(n):
    o = PER.get(n, {})
    dur = o.get("ms", DEF)
    adv = f' advTm="{o["auto_ms"]}"' if "auto_ms" in o else ""
    return ('<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" '
            'xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main"><mc:Choice Requires="p159">'
            f'<p:transition xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" spd="slow" p14:dur="{dur}"{adv}>'
            '<p159:morph option="byObject"/></p:transition></mc:Choice>'
            f'<mc:Fallback><p:transition spd="slow"{adv}><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>')

ENTR = {int(k): v for k, v in spec.get("entrances", {}).items()}
CAPS = tuple(spec.get("round_caps", []))

def round_caps(x):
    if not CAPS:
        return x
    def fix(m):
        sp = m.group(0)
        n = re.search(r'<p:cNvPr [^>]*name="([^"]*)"', sp)
        if not n or not n.group(1).startswith(CAPS):
            return sp
        return re.sub(r'<a:ln(?![^>]*\bcap=)(\s|>)', r'<a:ln cap="rnd"\1', sp)
    return re.sub(r'<p:sp>.*?</p:sp>', fix, x, flags=re.S)

def entrance_items(x, e):
    """explicit spec entrances -> [(spid, delay_ms, fade_ms, move_ms, dx, dy)]"""
    ids = {}
    for m in re.finditer(r'<p:cNvPr id="(\d+)" name="([^"]*)"', x):
        ids.setdefault(m.group(2), m.group(1))
    # names: "a" or a group ["a", "b"]: a group's objects share one delay (one list row = one step)
    groups = [[n] if isinstance(n, str) else list(n) for n in e.get("names", [])]
    steps = [[ids[n] for n in g if n in ids] for g in groups]
    steps = [g for g in steps if g]
    st, du, dx, dy = e.get("stagger_ms", 250), e.get("dur_ms", 500), e.get("dx", 0), e.get("dy", 0.04)
    return [(spid, gi * st, e.get("fade_ms", 250), du, dx, dy) for gi, g in enumerate(steps) for spid in g]

def timing(items):
    if not items:
        return ""
    cid = [4]
    def nid():
        cid[0] += 1; return cid[0]
    pars, bld = [], []
    for it in items:
        spid, d, fd, du, dx, dy = it[:6]
        if len(it) > 6:  # emphasis path only (a shake): the object is already visible, so no fade, no visibility set
            pars.append(f'<p:par><p:cTn id="{nid()}" presetID="0" presetClass="path" presetSubtype="0" fill="hold" grpId="2" nodeType="withEffect">'
                        f'<p:stCondLst><p:cond delay="{d}"/></p:stCondLst><p:childTnLst>'
                        f'<p:animMotion origin="layout" path="{it[6]}" pathEditMode="relative" ptsTypes=""><p:cBhvr>'
                        f'<p:cTn id="{nid()}" dur="{du}" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
                        '<p:attrNameLst><p:attrName>ppt_x</p:attrName><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr></p:animMotion>'
                        '</p:childTnLst></p:cTn></p:par>')
            bld.append(f'<p:bldP spid="{spid}" grpId="2"/>')
            continue
        a, b = nid(), nid()
        pars.append(f'<p:par><p:cTn id="{a}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" grpId="0" nodeType="withEffect">'
                    f'<p:stCondLst><p:cond delay="{d}"/></p:stCondLst><p:childTnLst><p:set><p:cBhvr><p:cTn id="{b}" dur="1" fill="hold">'
                    '<p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
                    f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
                    '<p:to><p:strVal val="visible"/></p:to></p:set>'
                    f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{nid()}" dur="{fd}"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
                    '</p:childTnLst></p:cTn></p:par>')
        bld.append(f'<p:bldP spid="{spid}" grpId="0"/>')
        if dx or dy:
            pars.append(f'<p:par><p:cTn id="{nid()}" presetID="42" presetClass="path" presetSubtype="0" decel="100000" fill="hold" grpId="1" nodeType="withEffect">'
                        f'<p:stCondLst><p:cond delay="{d}"/></p:stCondLst><p:childTnLst>'
                        f'<p:animMotion origin="layout" path="M {dx} {dy} L 0 0 E" pathEditMode="relative" rAng="0" ptsTypes="AA"><p:cBhvr>'
                        f'<p:cTn id="{nid()}" dur="{du}" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
                        '<p:attrNameLst><p:attrName>ppt_x</p:attrName><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr></p:animMotion>'
                        '</p:childTnLst></p:cTn></p:par>')
            bld.append(f'<p:bldP spid="{spid}" grpId="1"/>')
    return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
            '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>' + "".join(pars) +
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn>'
            '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
            f'</p:childTnLst></p:cTn></p:par></p:tnLst><p:bldLst>{"".join(bld)}</p:bldLst></p:timing>')

TRANS = spec.get("transform")
if TRANS is True:
    TRANS = {}

def transform(n, x, prev):
    """rename content that would travel; return (x, items) with a fade-in for every new piece of content"""
    if TRANS is None or prev is None:
        return x, []
    pv = {o["name"]: o for o in prev}
    base = {re.sub(r"~\d+$", "", o["name"]): o for o in prev}  # a renamed object pairs again where it stays put
    objs = objects(x)
    for o in reversed(objs):  # back to front so spans stay valid
        p = pv.get(o["name"]) or base.get(o["name"])
        if o["name"].startswith(MOVE) or not ((o["content"] or (p is not None and p["content"])) and o["name"].startswith("!!") and p is not None):
            continue
        # content stays paired only where it stays put with the same words; new words fade through
        to = p["name"] if same_box(o["box"], p["box"]) and o["text"] == p["text"] else f'{o["name"]}~{n}'
        if to != o["name"]:
            a, b = o["span"]
            x = x[:a] + x[a:b].replace(f'name="{o["name"]}"', f'name="{to}"', 1) + x[b:]
    objs = objects(x)
    # new content, and new shapes that are not surfaces (expressive shapes, markers, lines), fade in after the
    # Morph; new surfaces (rect / rounded rect) fade in during it, so they are there when their content arrives
    new = [o for o in objs if o["name"] not in pv and not o["name"].startswith(MOVE) and (o["content"] or o["geom"] not in ("rect", "roundRect"))]
    new.sort(key=lambda o: (round(o["box"][1] / 0.4), o["box"][0]))
    fd, st, mx = TRANS.get("fade_ms", 300), TRANS.get("stagger_ms", 30), TRANS.get("max_stagger_ms", 240)
    return x, [(o["id"], min(i * st, mx), fd, 0, 0, 0) for i, o in enumerate(new)]

def round_pics(x):
    if not PREFIXES:
        return x
    ln = f'<a:ln w="9525"><a:solidFill><a:srgbClr val="{OUTLINE}"/></a:solidFill></a:ln>' if OUTLINE else ""
    def fix(m):
        pic = m.group(0)
        if not re.search(r'<p:cNvPr [^>]*name="(?:' + "|".join(map(re.escape, PREFIXES)) + ')', pic):
            return pic
        return re.sub(r'<a:prstGeom prst="rect">\s*<a:avLst\s*/>\s*</a:prstGeom>',
                      f'<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val {ADJ}"/></a:avLst></a:prstGeom>{ln}', pic, count=1)
    return re.sub(r'<p:pic>.*?</p:pic>', fix, x, flags=re.S)

zin = zipfile.ZipFile(src)
zout = zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED)
slide_parts = sorted([i_.filename for i_ in zin.infolist() if re.match(r"ppt/slides/slide\d+\.xml$", i_.filename)],
                     key=lambda f: int(re.findall(r"\d+", f)[0]))
out, prev, renamed = {}, None, 0
for f in slide_parts:  # in slide order: the transform grammar compares each slide with the one before
    n = int(re.findall(r"\d+", f)[0])
    x = zin.read(f).decode("utf-8")
    x = re.sub(r'<mc:AlternateContent\b(?:(?!</mc:AlternateContent>).)*?<p:transition\b.*?</mc:AlternateContent>', "", x, flags=re.S)
    x = re.sub(r'<p:transition\b.*?</p:transition>|<p:transition\b[^>]*/>', "", x, flags=re.S)
    x = round_pics(x)
    x = round_caps(x)
    before = len(re.findall(r'name="!![^"]*~\d+"', x))
    x, items = transform(n, x, prev)
    renamed += len(re.findall(r'name="!![^"]*~\d+"', x)) - before
    prev = objects(x)
    if n in ENTR:  # explicit entrances win for their objects
        ex = entrance_items(x, ENTR[n])
        taken = {it[0] for it in ex}
        items = ex + [it for it in items if it[0] not in taken]
    if n in SHK:
        e = SHK[n]; ids = {}
        for m in re.finditer(r'<p:cNvPr id="(\d+)" name="([^"]*)"', x):
            ids.setdefault(m.group(2), m.group(1))
        a = e.get("amp", 0.008)
        path = f"M 0 0 L {a} 0 L {-a} 0 L {a * 0.6:.4f} 0 L {-a * 0.3:.4f} 0 L 0 0 E"
        items += [(ids[nm], e.get("delay_ms", 0), 0, e.get("dur_ms", 420), 0, 0, path) for nm in e.get("names", []) if nm in ids]
    tr = transition(n)
    if items and "<p:timing" not in x:
        tr += timing(items)
    # schema order: cSld, clrMapOvr, transition, timing, extLst
    x = x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + tr, 1) if "</p:clrMapOvr>" in x else x.replace("</p:cSld>", "</p:cSld>" + tr, 1)
    out[f] = x.encode("utf-8")
for info in zin.infolist():
    if info.filename.endswith("/"):  # folder entries: cloud services (OneDrive, SharePoint) refuse to co-edit such files
        continue
    zout.writestr(info, out.get(info.filename, zin.read(info.filename)))
zout.close()
print("morph", dst, "slides", len(out), "content renamed to fade", renamed)
