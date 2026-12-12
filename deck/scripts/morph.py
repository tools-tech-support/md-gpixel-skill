# Add PowerPoint Morph transitions to a generated deck (pptxgenjs or any OOXML writer), and give
# screenshots a rounded frame. Run it AFTER harden.py (harden renumbers ids; morph pairs by NAME).
#   python3 morph.py in.pptx out.pptx [spec.json]
# spec.json (all keys optional):
#   {"default_ms": 1500,                       # Morph duration for every slide
#    "slides": {"1": {"ms": 1000, "auto_ms": 700}},  # per slide: duration, and auto-advance after N ms
#    "round_prefix": "!!s", "round_adj": 6000, # pictures named "!!s..." get roundRect, radius = adj/100000 of the short side
#    "outline": "C3C8BB",                      # hairline around those pictures ("" = none)
#    "entrances": {"2": {"names": ["!!lab0", ["!!row1", "!!row1T"]], "stagger_ms": 250, "dur_ms": 500, "dx": 0, "dy": 0.04}},
#        after the slide's Morph, these objects fade in and glide from (dx, dy) (fractions of the slide) to their
#        place, one after another, with no click (the "fade-up stagger" PowerPoint writes as Fade + a motion path)
#    "round_caps": ["!!prog"]}                 # shapes whose name starts with one of these get round line caps
#        (wavy progress indicators: pptxgenjs cannot set the cap itself)
# Markup = what PowerPoint itself writes: p159:morph byObject inside mc:AlternateContent, fade fallback
# for viewers without Morph (LibreOffice, Keynote, PowerPoint 2016 and older).
import json, re, sys, zipfile

src, dst = sys.argv[1], sys.argv[2]
spec = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else {}
DEF = spec.get("default_ms", 1500)
PER = {int(k): v for k, v in spec.get("slides", {}).items()}
PREFIX, ADJ, OUTLINE = spec.get("round_prefix", "!!s"), spec.get("round_adj", 6000), spec.get("outline", "C3C8BB")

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

def timing(x, e):
    ids = {}
    for m in re.finditer(r'<p:cNvPr id="(\d+)" name="([^"]*)"', x):
        ids.setdefault(m.group(2), m.group(1))
    # names: "a" or a group ["a", "b"]: a group's objects share one delay (one list row = one step)
    groups = [[n] if isinstance(n, str) else list(n) for n in e.get("names", [])]
    steps = [[ids[n] for n in g if n in ids] for g in groups]
    steps = [g for g in steps if g]
    if not steps:
        return ""
    st, du, dx, dy = e.get("stagger_ms", 250), e.get("dur_ms", 500), e.get("dx", 0), e.get("dy", 0.04)
    cid = [4]
    def nid():
        cid[0] += 1; return cid[0]
    pars = []
    items = [spid for g in steps for spid in g]
    for spid, i in ((spid, gi) for gi, g in enumerate(steps) for spid in g):
        d = i * st
        a, b = nid(), nid()
        pars.append(f'<p:par><p:cTn id="{a}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" grpId="0" nodeType="withEffect">'
                    f'<p:stCondLst><p:cond delay="{d}"/></p:stCondLst><p:childTnLst><p:set><p:cBhvr><p:cTn id="{b}" dur="1" fill="hold">'
                    '<p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
                    f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
                    '<p:to><p:strVal val="visible"/></p:to></p:set>'
                    f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{nid()}" dur="250"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
                    '</p:childTnLst></p:cTn></p:par>')
        pars.append(f'<p:par><p:cTn id="{nid()}" presetID="42" presetClass="path" presetSubtype="0" decel="100000" fill="hold" grpId="1" nodeType="withEffect">'
                    f'<p:stCondLst><p:cond delay="{d}"/></p:stCondLst><p:childTnLst>'
                    f'<p:animMotion origin="layout" path="M {dx} {dy} L 0 0 E" pathEditMode="relative" rAng="0" ptsTypes="AA"><p:cBhvr>'
                    f'<p:cTn id="{nid()}" dur="{du}" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
                    '<p:attrNameLst><p:attrName>ppt_x</p:attrName><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr></p:animMotion>'
                    '</p:childTnLst></p:cTn></p:par>')
    bld = "".join(f'<p:bldP spid="{s_}" grpId="0"/><p:bldP spid="{s_}" grpId="1"/>' for s_ in items)
    return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
            '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>' + "".join(pars) +
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn>'
            '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
            f'</p:childTnLst></p:cTn></p:par></p:tnLst><p:bldLst>{bld}</p:bldLst></p:timing>')

def round_pics(x):
    if not PREFIX:
        return x
    ln = f'<a:ln w="9525"><a:solidFill><a:srgbClr val="{OUTLINE}"/></a:solidFill></a:ln>' if OUTLINE else ""
    def fix(m):
        pic = m.group(0)
        if not re.search(r'<p:cNvPr [^>]*name="' + re.escape(PREFIX), pic):
            return pic
        return re.sub(r'<a:prstGeom prst="rect">\s*<a:avLst\s*/>\s*</a:prstGeom>',
                      f'<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val {ADJ}"/></a:avLst></a:prstGeom>{ln}', pic, count=1)
    return re.sub(r'<p:pic>.*?</p:pic>', fix, x, flags=re.S)

zin = zipfile.ZipFile(src)
zout = zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED)
done = 0
for info in zin.infolist():
    if info.filename.endswith("/"):  # folder entries: cloud services (OneDrive, SharePoint) refuse to co-edit such files
        continue
    data = zin.read(info.filename)
    m = re.match(r"ppt/slides/slide(\d+)\.xml$", info.filename)
    if m:
        x = data.decode("utf-8")
        x = re.sub(r'<mc:AlternateContent\b(?:(?!</mc:AlternateContent>).)*?<p:transition\b.*?</mc:AlternateContent>', "", x, flags=re.S)
        x = re.sub(r'<p:transition\b.*?</p:transition>|<p:transition\b[^>]*/>', "", x, flags=re.S)
        x = round_pics(x)
        x = round_caps(x)
        tr = transition(int(m.group(1)))
        if int(m.group(1)) in ENTR and "<p:timing" not in x:
            tr += timing(x, ENTR[int(m.group(1))])
        # schema order: cSld, clrMapOvr, transition, timing, extLst
        x = x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + tr, 1) if "</p:clrMapOvr>" in x else x.replace("</p:cSld>", "</p:cSld>" + tr, 1)
        data = x.encode("utf-8"); done += 1
    zout.writestr(info, data)
zout.close()
print("morph", dst, "slides", done)
