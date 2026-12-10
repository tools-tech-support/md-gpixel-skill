# Post-process a pptxgenjs deck: drop content-type overrides for parts that do not exist,
# give every shape on a slide a unique id. Usage: python3 harden.py in.pptx out.pptx
import re, sys, zipfile
src, dst = sys.argv[1], sys.argv[2]
zin = zipfile.ZipFile(src)
names = set(zin.namelist())
zout = zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED)
fixed = {"overrides": 0, "ids": 0}
for info in zin.infolist():
    data = zin.read(info.filename)
    if info.filename == "[Content_Types].xml":
        t = data.decode("utf-8")
        def keep(m):
            if m.group(1).lstrip("/") in names: return m.group(0)
            fixed["overrides"] += 1; return ""
        t = re.sub(r'<Override PartName="([^"]+)"[^>]*/>', keep, t)
        data = t.encode("utf-8")
    elif re.match(r"ppt/slides/slide\d+\.xml$", info.filename):
        t = data.decode("utf-8")
        seen, nxt = set(), [max([int(x) for x in re.findall(r'<p:cNvPr id="(\d+)"', t)] or [1]) + 1]
        def uniq(m):
            i = int(m.group(1))
            if i in seen:
                fixed["ids"] += 1; i = nxt[0]; nxt[0] += 1
            seen.add(i); return f'<p:cNvPr id="{i}"'
        t = re.sub(r'<p:cNvPr id="(\d+)"', uniq, t)
        data = t.encode("utf-8")
    zout.writestr(info, data)
zout.close()
print("hardened", dst, fixed)
