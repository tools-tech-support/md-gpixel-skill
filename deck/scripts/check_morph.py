# Checks a Morph deck: XML values pptxgenjs can break (Infinity/NaN/undefined), duplicate shape ids,
# broken relationships, a Morph transition on every slide, "!!" names unique per slide (a duplicate
# name makes PowerPoint pair the wrong object), and how many objects each slide pairs with the one before.
# Then the transform audit (DECK.md, "Motion is transform"; skip it with --loose):
#   - nothing is parked off the slide to glide in or out
#   - content (text, pictures) paired with the slide before keeps its box (morph.py renames it otherwise)
#   - a surface (rect / rounded rect) that is paired either stays or TRANSFORMS: its size changes too;
#     a surface that only slides to a new place is a move
#   - an expressive shape, ring, ripple or line transforms in place: its centre stays put, or it grows from
#     an edge that stays put (a wavy progress indicator)
#   - no surface goes A -> B -> back to A over three slides (resize back and forth)
#   - an unpaired picture or text never repeats the one before at another place (Morph would pair it by content)
#   Names that start with "!!mv-" are motion by design (the M3 carousel's items and indicator, a burst, a FAB
#   menu's actions, a fanned stack): the audit skips them, so keep that prefix for those components only.
#   python3 check_morph.py deck.pptx [--loose]     (exit 1 on any problem)
import os, re, sys, zipfile, posixpath
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pptx_objs import objects, same_box, centre, off_slide
from collections import Counter
LOOSE = '--loose' in sys.argv
z = zipfile.ZipFile([a for a in sys.argv[1:] if not a.startswith('--')][0]); names = set(z.namelist()); bad = []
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
if not LOOSE:
    sz = re.search(r'<p:sldSz cx="(\d+)" cy="(\d+)"', z.read('ppt/presentation.xml').decode())
    SW, SH = int(sz.group(1)) / 914400, int(sz.group(2)) / 914400
    def rels(n):
        rp = n.replace('slides/', 'slides/_rels/') + '.rels'
        return dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', z.read(rp).decode())) if rp in names else {}
    S = []
    for n in slides:
        r = rels(n); objs = objects(z.read(n).decode())
        for o in objs:
            t = posixpath.normpath(posixpath.join('ppt/slides', r[o['img']])) if o['img'] and o['img'] in r else None
            o['media'] = hash(z.read(t)) if t in names else None
        S.append({o['name']: o for o in objs})
    def anchored(a, b, t=0.03):  # grows or shrinks from one edge that stays put (a progress wave, a track)
        x0, y0, x1, y1 = a[0], a[1], a[0] + a[2], a[1] + a[3]; u0, v0, u1, v1 = b[0], b[1], b[0] + b[2], b[1] + b[3]
        return (abs(x0 - u0) < t or abs(x1 - u1) < t) and (abs(y0 - v0) < t or abs(y1 - v1) < t)
    moves = 0
    for i in range(1, len(S)):
        a, b, tag = S[i - 1], S[i], f'slide{i}->{i + 1}'
        for nm, o in b.items():
            if nm.startswith('!!mv-'): continue
            p = a.get(nm)
            if p is None:
                for q in a.values():  # Morph pairs unnamed look-alikes by content
                    if q['name'] in b: continue
                    if o['content'] and ((o['media'] and o['media'] == q['media']) or (o['text'] and o['text'] == q['text'])) and not same_box(o['box'], q['box']):
                        bad.append(('same content at a new place (Morph pairs it)', tag, nm, q['name'])); break
                continue
            if off_slide(o['box'], SW, SH) or off_slide(p['box'], SW, SH):
                bad.append(('parked off the slide (glide)', tag, nm)); continue
            if same_box(o['box'], p['box']): continue
            if o['content']:
                bad.append(('content travels', tag, nm)); continue
            (cx0, cy0), (cx1, cy1) = centre(p['box']), centre(o['box'])
            shift = ((cx1 - cx0) ** 2 + (cy1 - cy0) ** 2) ** 0.5
            if o['geom'] in ('rect', 'roundRect') and p['geom'] == o['geom']:
                dw, dh = o['box'][2] / max(p['box'][2], .01), o['box'][3] / max(p['box'][3], .01)
                if shift > 0.25 and 0.85 < dw < 1.18 and 0.85 < dh < 1.18:
                    bad.append(('surface moves without transforming', tag, nm)); moves += 1
            elif shift > 0.3 and not anchored(p['box'], o['box']):
                bad.append(('shape travels (transform it in place)', tag, nm)); moves += 1
        if i >= 2:
            for nm, o in b.items():
                if nm.startswith('!!mv-'): continue
                p, q = a.get(nm), S[i - 2].get(nm)
                if p and q and not o['content'] and same_box(o['box'], q['box'], 0.05) and not same_box(o['box'], p['box'], 0.05):
                    bad.append(('back and forth', f'slide{i - 1}->{i}->{i + 1}', nm))
print('problems', bad[:30], len(bad))
sys.exit(1 if bad else 0)
