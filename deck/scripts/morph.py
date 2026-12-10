# Add PowerPoint Morph transitions to a generated deck (pptxgenjs or any OOXML writer), and give
# screenshots a rounded frame. Run it AFTER harden.py (harden renumbers ids; morph pairs by NAME).
#   python3 morph.py in.pptx out.pptx [spec.json]
# spec.json (all keys optional):
#   {"default_ms": 1500,                       # Morph duration for every slide
#    "slides": {"1": {"ms": 1000, "auto_ms": 700}},  # per slide: duration, and auto-advance after N ms
#    "round_prefix": "!!s", "round_adj": 6000, # pictures named "!!s..." get roundRect, radius = adj/100000 of the short side
#    "outline": "C3C8BB"}                      # hairline around those pictures ("" = none)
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
        tr = transition(int(m.group(1)))
        # schema order: cSld, clrMapOvr, transition, timing, extLst
        x = x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + tr, 1) if "</p:clrMapOvr>" in x else x.replace("</p:cSld>", "</p:cSld>" + tr, 1)
        data = x.encode("utf-8"); done += 1
    zout.writestr(info, data)
zout.close()
print("morph", dst, "slides", done)
