# Checks a Morph deck: XML values pptxgenjs can break (Infinity/NaN/undefined), duplicate shape ids,
# broken relationships, a Morph transition on every slide, "!!" names unique per slide (a duplicate
# name makes PowerPoint pair the wrong object), and how many objects each slide pairs with the one before.
#   python3 check_morph.py deck.pptx      (exit 1 on any problem)
import re, sys, zipfile, posixpath
from collections import Counter
z = zipfile.ZipFile(sys.argv[1]); names = set(z.namelist()); bad = []
for n in names:
    if not (n.endswith('.xml') or n.endswith('.rels')): continue
    x = z.read(n).decode('utf8', 'replace')
    if re.search(r'"(?:-?Infinity|NaN|undefined|null)"', x): bad.append(('bad value', n))
    if n.endswith('.rels'):
        base = n.replace('_rels/', '').replace('.rels', ''); d = base.rsplit('/', 1)[0] if '/' in base else ''
        for tgt, mode in re.findall(r'Target="([^"]+)"(?: TargetMode="(\w+)")?', x):
            if mode == 'External': continue
            p = posixpath.normpath(posixpath.join(d, tgt)) if not tgt.startswith('/') else tgt[1:]
            if p not in names: bad.append(('missing part', n, tgt))
slides = sorted([n for n in names if re.match(r'ppt/slides/slide\d+\.xml$', n)], key=lambda s: int(re.findall(r'\d+', s)[0]))
prev = None
for n in slides:
    x = z.read(n).decode()
    ids = re.findall(r'<p:cNvPr id="(\d+)"', x)
    if [k for k, v in Counter(ids).items() if v > 1]: bad.append(('duplicate id', n))
    if 'p159:morph' not in x: bad.append(('no morph', n))
    nm = re.findall(r'<p:cNvPr [^>]*name="(!![^"]+)"', x)
    dn = [k for k, v in Counter(nm).items() if v > 1]
    if dn: bad.append(('duplicate !! name', n, dn[:5]))
    cur = set(nm)
    print(f"{n.split('/')[-1]:>12}: {len(cur):2} !! names, {len(cur & prev) if prev is not None else '-':>2} paired with the slide before")
    prev = cur
print('problems', bad[:20], len(bad))
sys.exit(1 if bad else 0)
