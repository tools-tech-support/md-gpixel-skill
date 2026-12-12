# Render a Morph deck to an MP4 preview, without PowerPoint.
#   python3 morph_video.py deck.pptx out.mp4 [spec.json] [--hold 1.8] [--fps 30] [--width 1280]
# It reads the slides the way PowerPoint's Morph sees them: objects with the same name on two slides
# are tweened (position, size, rotation, fill, line, transparency, geometry), different text or pictures
# cross-fade, unpaired objects fade out / in; then the entrances written in the slide (fade, or fade + rise)
# play. Covers what pptxgenjs writes (rect, roundRect, ellipse, pie, blockArc, donut, triangle, custom geometry
# with the same point count morphs point by point, pictures, text boxes). It is a preview: PowerPoint's own export (deck/scripts/export_video.ps1) is the reference.
# Needs: Python 3, node + the repo's playwright-core and a Chrome (CHROME_PATH), ffmpeg.
import base64, json, os, re, subprocess, sys, tempfile, zipfile, posixpath
import xml.etree.ElementTree as ET

NS = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main",
      "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
      "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      "p14": "http://schemas.microsoft.com/office/powerpoint/2010/main"}
EMU = 914400.0

def args():
    a = sys.argv[1:]
    opt = {"hold": 1.8, "fps": 30, "width": 1280}
    pos = []
    i = 0
    while i < len(a):
        if a[i].startswith("--"):
            opt[a[i][2:]] = float(a[i + 1]); i += 2
        else:
            pos.append(a[i]); i += 1
    return pos, opt

def color(el):
    """solidFill element -> (hex, alpha 0..1) or None"""
    if el is None:
        return None
    c = el.find("a:srgbClr", NS)
    if c is None:
        c = el.find("a:schemeClr", NS)
        hexv = {"bg1": "FFFFFF", "tx1": "000000"}.get(c.get("val"), "808080") if c is not None else "808080"
    else:
        hexv = c.get("val")
    al = c.find("a:alpha", NS) if c is not None else None
    return [hexv, (int(al.get("val")) / 100000.0) if al is not None else 1.0]

def parse(pptx):
    z = zipfile.ZipFile(pptx)
    pres = z.read("ppt/presentation.xml").decode()
    sz = re.search(r'<p:sldSz cx="(\d+)" cy="(\d+)"', pres)
    W, H = int(sz.group(1)) / EMU, int(sz.group(2)) / EMU
    names = sorted([n for n in z.namelist() if re.match(r"ppt/slides/slide\d+\.xml$", n)], key=lambda s: int(re.findall(r"\d+", s)[0]))
    slides, media = [], {}
    for n in names:
        raw = z.read(n).decode()
        root = ET.fromstring(raw)
        rels = {}
        rp = n.replace("slides/", "slides/_rels/") + ".rels"
        if rp in z.namelist():
            for m in re.finditer(r'Id="([^"]+)"[^>]*Target="([^"]+)"', z.read(rp).decode()):
                rels[m.group(1)] = posixpath.normpath(posixpath.join("ppt/slides", m.group(2)))
        bg = root.find(".//p:bg//a:solidFill", NS)
        dur = re.search(r'p14:dur="(\d+)"', raw)
        adv = re.search(r'advTm="(\d+)"', raw)
        objs = []
        tree = root.find(".//p:spTree", NS)
        for el in tree:
            tag = el.tag.split("}")[1]
            if tag not in ("sp", "pic"):
                continue
            nv = el.find(".//p:cNvPr", NS)
            xf = el.find(".//a:xfrm", NS)
            if xf is None:
                continue
            off, ext = xf.find("a:off", NS), xf.find("a:ext", NS)
            o = {"name": nv.get("name"), "id": nv.get("id"), "x": int(off.get("x")) / EMU, "y": int(off.get("y")) / EMU,
                 "w": int(ext.get("cx")) / EMU, "h": int(ext.get("cy")) / EMU, "rot": int(xf.get("rot", "0")) / 60000.0}
            sp = el.find("p:spPr", NS)
            g = sp.find("a:prstGeom", NS) if sp is not None else None
            o["geom"] = g.get("prst") if g is not None else "rect"
            o["adj"] = {gd.get("name"): int(gd.get("fmla").split()[1]) for gd in (g.findall(".//a:gd", NS) if g is not None else [])}
            cg = sp.find("a:custGeom", NS) if sp is not None else None
            if cg is not None:  # custom geometry (expressive shapes, wavy progress): normalised polyline
                pa = cg.find(".//a:path", NS)
                pw, ph = max(1, int(pa.get("w", "1"))), max(1, int(pa.get("h", "1")))
                pts = [[int(pt.get("x")) / pw, int(pt.get("y")) / ph] for c in pa for pt in c.findall("a:pt", NS)]
                o["geom"] = "cust"
                o["cust"] = {"pts": pts, "closed": pa.find("a:close", NS) is not None}
            fill = sp.find("a:solidFill", NS) if sp is not None else None
            o["fill"] = color(fill) if fill is not None else None
            ln = sp.find("a:ln", NS) if sp is not None else None
            if ln is not None and ln.find("a:solidFill", NS) is not None:
                dash = ln.find("a:prstDash", NS)
                o["line"] = {"c": color(ln.find("a:solidFill", NS)), "w": int(ln.get("w", "12700")) / 12700.0,
                             "dash": dash.get("val") if dash is not None else "solid", "cap": ln.get("cap", "flat")}
            if tag == "pic":
                blip = el.find(".//a:blip", NS)
                target = rels.get(blip.get("{%s}embed" % NS["r"]))
                if target and target not in media:
                    ext_ = target.rsplit(".", 1)[-1].lower()
                    mime = {"jpg": "jpeg", "jpeg": "jpeg", "png": "png", "gif": "gif", "svg": "svg+xml"}.get(ext_, "png")
                    media[target] = f"data:image/{mime};base64," + base64.b64encode(z.read(target)).decode()
                o["img"] = target
                sr = el.find(".//a:srcRect", NS)
                o["src"] = [int(sr.get(k_, "0")) / 100000.0 for k_ in ("l", "t", "r", "b")] if sr is not None else [0, 0, 0, 0]
                o["kind"] = "pic"
            else:
                o["kind"] = "sp"
                tx = el.find("p:txBody", NS)
                if tx is not None:
                    bp = tx.find("a:bodyPr", NS)
                    paras = []
                    for p in tx.findall("a:p", NS):
                        ppr = p.find("a:pPr", NS)
                        runs = []
                        for r in p:
                            t = r.tag.split("}")[1]
                            if t in ("r", "fld"):
                                rpr = r.find("a:rPr", NS)
                                runs.append({"t": (r.find("a:t", NS).text or ""), "sz": int(rpr.get("sz", "1800")) / 100.0 if rpr is not None else 18,
                                             "b": rpr is not None and rpr.get("b") == "1",
                                             "wt": next((v for k_, v in (("Light", 300), ("Semilight", 350), ("Semibold", 600), ("Black", 900))
                                                         if rpr is not None and rpr.find("a:latin", NS) is not None and k_ in rpr.find("a:latin", NS).get("typeface", "")), 0),
                                             "c": color(rpr.find("a:solidFill", NS)) if rpr is not None and rpr.find("a:solidFill", NS) is not None else ["000000", 1]})
                            elif t == "br":
                                runs.append({"br": True})
                        lsp = p.find(".//a:lnSpc/a:spcPct", NS)
                        paras.append({"al": ppr.get("algn", "l") if ppr is not None else "l", "bu": ppr is not None and ppr.find("a:buChar", NS) is not None,
                                      "ls": int(lsp.get("val")) / 100000.0 if lsp is not None else 1.0, "runs": runs})
                    if any(r.get("t") for p in paras for r in p["runs"]):
                        ins = lambda k, d: int(bp.get(k, d)) / EMU if bp is not None else d / EMU
                        o["text"] = {"anchor": bp.get("anchor", "t") if bp is not None else "t", "paras": paras,
                                     "pad": [ins("tIns", 45720), ins("rIns", 91440), ins("bIns", 45720), ins("lIns", 91440)]}
            objs.append(o)
        idn = {o["id"]: o["name"] for o in objs}
        ent = {}
        for m in re.finditer(r'presetClass="entr"[^>]*>\s*<p:stCondLst><p:cond delay="(\d+)"/>.*?<p:spTgt spid="(\d+)"/>.*?filter="fade"><p:cBhvr><p:cTn id="\d+" dur="(\d+)"', raw, re.S):
            nm = idn.get(m.group(2))
            if nm: ent[nm] = {"delay": int(m.group(1)) / 1000.0, "fd": int(m.group(3)) / 1000.0, "dur": 0.0, "dx": 0.0, "dy": 0.0}
        for m in re.finditer(r'presetClass="path"[^>]*>\s*<p:stCondLst><p:cond delay="\d+"/>.*?path="M (\S+) (\S+) L 0 0 E".*?dur="(\d+)".*?spid="(\d+)"', raw, re.S):
            nm = idn.get(m.group(4))
            if nm in ent: ent[nm].update(dx=float(m.group(1)), dy=float(m.group(2)), dur=int(m.group(3)) / 1000.0)
        shk = {}  # emphasis paths (a shake): offsets in slide fractions over time, after the Morph
        for m in re.finditer(r'presetID="0" presetClass="path"[^>]*>\s*<p:stCondLst><p:cond delay="(\d+)"/>.*?path="([^"]+)".*?dur="(\d+)".*?spid="(\d+)"', raw, re.S):
            nm = idn.get(m.group(4))
            pts = [[float(a), float(b)] for a, b in re.findall(r'[ML] (\S+) (\S+)', m.group(2))]
            if nm and pts: shk[nm] = {"delay": int(m.group(1)) / 1000.0, "dur": int(m.group(3)) / 1000.0, "pts": pts}
        slides.append({"shk": shk, "ent": ent, "bg": color(bg) if bg is not None else ["FFFFFF", 1], "dur": int(dur.group(1)) / 1000.0 if dur else (0.0 if "p159:morph" not in raw else 1.5),
                       "adv": int(adv.group(1)) / 1000.0 if adv else None, "objs": objs})
    return {"W": W, "H": H, "slides": slides, "media": media}

PLAYER = r"""<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;background:#000;overflow:hidden} #s{position:relative;overflow:hidden}
.o{position:absolute;transform-origin:50% 50%} .o svg{position:absolute;left:0;top:0;overflow:visible}
.t{position:absolute;display:flex;flex-direction:column;font-family:'Segoe UI',Inter,'Noto Sans Thai',Loma,sans-serif;white-space:pre-wrap;word-break:break-word}
.t p{margin:0}
</style></head><body><div id="s"></div><script>
const D = __DATA__, PX = __PX__;
const S = document.getElementById('s'); S.style.width = D.W*PX+'px'; S.style.height = D.H*PX+'px';
const lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, dec=t=>1-Math.pow(1-t,3);
const hex=h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
const css=c=>c?`rgba(${c[0][0]},${c[0][1]},${c[0][2]},${c[1]})`:'none';
const toC=c=>c?[hex(c[0]),c[1]]:null;
function rotD(a,b){ let d=((b-a)%360+540)%360-180; return a+d; }
let o_cust=null;
function geomPath(g,adj,w,h,cust){ o_cust=cust||null;
  const P=(x,y)=>x.toFixed(2)+' '+y.toFixed(2), md=Math.min(w,h), cx=w/2, cy=h/2, rx=w/2, ry=h/2;
  const pt=(deg,fx,fy)=>{const r=deg*Math.PI/180; return [cx+fx*Math.cos(r), cy+fy*Math.sin(r)];};
  const arc=(a1,a2,fx,fy,back)=>{ let sw=((a2-a1)%360+360)%360; if(sw===0) sw=360; const n=Math.max(8,Math.ceil(sw/4)); let s='';
    for(let i=0;i<=n;i++){ const a=back? a2-sw*i/n : a1+sw*i/n; const p=pt(a,fx,fy); s+=(i===0&&!back?'M':'L')+P(p[0],p[1]); } return s; };
  if(g==='ellipse') return `M${P(0,cy)}A${P(rx,ry)} 0 1 1 ${P(w,cy)}A${P(rx,ry)} 0 1 1 ${P(0,cy)}Z`;
  if(g==='roundRect'){ const r=Math.min((adj.adj??16667)/100000*md, md/2);
    return `M${P(r,0)}L${P(w-r,0)}Q${P(w,0)} ${P(w,r)}L${P(w,h-r)}Q${P(w,h)} ${P(w-r,h)}L${P(r,h)}Q${P(0,h)} ${P(0,h-r)}L${P(0,r)}Q${P(0,0)} ${P(r,0)}Z`; }
  if(g==='pie'){ const a1=(adj.adj1??0)/60000, a2=(adj.adj2??16200000)/60000; return `M${P(cx,cy)}`+arc(a1,a2,rx,ry).replace(/^M/,'L')+'Z'; }
  if(g==='blockArc'){ const a1=(adj.adj1??10800000)/60000, a2=(adj.adj2??0)/60000, th=(adj.adj3??25000)/100000*md;
    return arc(a1,a2,rx,ry)+arc(a1,a2,rx-th,ry-th,true).replace(/^M/,'L')+'Z'; }
  if(g==='donut'){ const th=(adj.adj??25000)/100000*md;
    return `M${P(0,cy)}A${P(rx,ry)} 0 1 1 ${P(w,cy)}A${P(rx,ry)} 0 1 1 ${P(0,cy)}Z M${P(th,cy)}A${P(rx-th,ry-th)} 0 1 0 ${P(w-th,cy)}A${P(rx-th,ry-th)} 0 1 0 ${P(th,cy)}Z`; }
  if(g==='cust'&&o_cust){ const c=o_cust; return c.pts.map((p,i)=>(i?'L':'M')+P(p[0]*w,p[1]*h)).join('')+(c.closed?'Z':''); }
  if(g==='triangle'){ const ax=(adj.adj??50000)/100000*w; return `M${P(ax,0)}L${P(w,h)}L${P(0,h)}Z`; }
  return `M0 0L${P(w,0)}L${P(w,h)}L${P(0,h)}Z`;
}
function textHtml(t, op){
  const j={l:'left',ctr:'center',r:'right',just:'justify'};
  const body=t.paras.map(p=>`<p style="text-align:${j[p.al]||'left'};line-height:${1.2*p.ls}">${p.bu?'• ':''}`+p.runs.map(r=>r.br?'<br>':
    `<span style="font-size:${r.sz*PX/72}px;font-weight:${r.b?700:(r.wt||400)};color:${css(toC(r.c))}">${r.t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`).join('')+(p.runs.length?'':'&nbsp;')+'</p>').join('');
  return body;
}
function draw(o, op){ // o: {x,y,w,h,rot,geom,adj,fill,line,img,text}, colours already mixed
  const d=document.createElement('div'); d.className='o';
  d.style.cssText=`left:${o.x*PX}px;top:${o.y*PX}px;width:${o.w*PX}px;height:${o.h*PX}px;transform:rotate(${o.rot}deg);opacity:${op}`;
  const w=o.w*PX, h=o.h*PX;
  if(o.img){ const path=geomPath(o.geom,o.adj||{},w,h,o.cust); const id='c'+Math.random().toString(36).slice(2);
    d.innerHTML=`<svg width="${w}" height="${h}"><defs><clipPath id="${id}"><path d="${path}"/></clipPath></defs><g clip-path="url(#${id})"><image href="${D.media[o.img]}" x="${-(o.src||[0])[0]*w/(1-(o.src||[0,0,0,0])[0]-(o.src||[0,0,0,0])[2])}" y="${-(o.src||[0,0])[1]*h/(1-(o.src||[0,0,0,0])[1]-(o.src||[0,0,0,0])[3])}" width="${w/(1-(o.src||[0,0,0,0])[0]-(o.src||[0,0,0,0])[2])}" height="${h/(1-(o.src||[0,0,0,0])[1]-(o.src||[0,0,0,0])[3])}" preserveAspectRatio="none"/></g>`+
      (o.line?`<path d="${path}" fill="none" stroke="${css(o.line.c)}" stroke-width="${o.line.w*PX/72}"/>`:'')+`</svg>`; }
  else if(o.fill||o.line){ const path=geomPath(o.geom,o.adj||{},w,h,o.cust);
    const dash=o.line&&o.line.dash&&o.line.dash!=='solid'?`stroke-dasharray="${o.line.w*PX/72*4} ${o.line.w*PX/72*3}"`:'';
    d.innerHTML=`<svg width="${w}" height="${h}"><path d="${path}" fill="${css(o.fill)}" ${o.line?`stroke="${css(o.line.c)}" stroke-width="${o.line.w*PX/72}" stroke-linecap="${o.line.cap==='rnd'?'round':'butt'}" stroke-linejoin="round" ${dash}`:''}/></svg>`; }
  if(o.text){ const t=o.text, pd=t.pad.map(v=>v*PX+'px').join(' ');
    const td=document.createElement('div'); td.className='t';
    // text that changes during a morph is laid out in its own slide's box and scaled to the tweened box
    const tb=o.tbox||{w:o.w,h:o.h}, tw=tb.w*PX, th=tb.h*PX, sc=o.tbox?Math.min(w/tw,h/th):1;
    td.style.cssText=`left:${(w-tw)/2}px;top:${(h-th)/2}px;width:${tw}px;height:${th}px;transform:scale(${sc});padding:${pd};box-sizing:border-box;justify-content:${{t:'flex-start',ctr:'center',b:'flex-end'}[t.anchor]||'flex-start'};opacity:${o.textOp??1}`;
    td.innerHTML=textHtml(t); d.appendChild(td); }
  S.appendChild(d);
}
const prep=o=>Object.assign({},o,{fill:toC(o.fill),line:o.line?{c:toC(o.line.c),w:o.line.w,dash:o.line.dash,cap:o.line.cap}:null});
function pairs(A,B){ const used=new Set(), map=new Map();
  B.forEach((b,bi)=>{ const ai=A.findIndex((a,i)=>!used.has(i)&&a.name===b.name&&b.name&&!/^(Text|Shape|Image|Picture) \d+$/.test(b.name)); if(ai>=0){used.add(ai); map.set(bi,ai);} });
  return {map, gone:A.map((a,i)=>i).filter(i=>!used.has(i))}; }
function mix(a,b,t){ // tween two objects
  const o={x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),w:lerp(a.w,b.w,t),h:lerp(a.h,b.h,t),rot:lerp(a.rot,rotD(a.rot,b.rot),t),
    geom:b.geom, adj:{}};
  if(a.src||b.src){ const sa=a.src||[0,0,0,0], sb=b.src||[0,0,0,0]; o.src=sa.map((v,i)=>lerp(v,sb[i],t)); }
  if(a.cust&&b.cust){ if(a.cust.pts.length===b.cust.pts.length) o.cust={closed:b.cust.closed, pts:a.cust.pts.map((p,i)=>[lerp(p[0],b.cust.pts[i][0],t),lerp(p[1],b.cust.pts[i][1],t)])}; else o.cust=t<.5?a.cust:b.cust; o.geom='cust'; }
  else if(b.cust||a.cust){ o.cust=b.cust||a.cust; o.geom=b.cust?'cust':b.geom; }
  for(const k of new Set([...Object.keys(a.adj||{}),...Object.keys(b.adj||{})])) o.adj[k]=lerp((a.adj||{})[k]??(b.adj||{})[k],(b.adj||{})[k]??(a.adj||{})[k],t);
  o.fill=mixRGBA(a.fill,b.fill,t); o.line=a.line||b.line?{c:mixRGBA(a.line&&a.line.c,b.line&&b.line.c,t),w:lerp((a.line||b.line).w,(b.line||a.line).w,t),dash:(b.line||a.line).dash,cap:(b.line||a.line).cap}:null;
  return o; }
function mixRGBA(a,b,t){ if(!a&&!b) return null; a=a||[b[0],0]; b=b||[a[0],0]; return [a[0].map((v,i)=>Math.round(lerp(v,b[0][i],t))), lerp(a[1],b[1],t)]; }
// entrances: name -> {delay,dur,dx,dy}
function render(t){ // t seconds on the timeline
  S.innerHTML='';
  let k=0; while(k<TL.length-1 && t>=TL[k+1].start) k++;
  const seg=TL[k], sl=D.slides[seg.slide], prev=seg.slide>0?D.slides[seg.slide-1]:null;
  const local=t-seg.start, tr=prev&&sl.dur>0?Math.min(1,local/sl.dur):1, e=ease(tr);
  const bgA=prev?toC(prev.bg):toC(sl.bg), bgB=toC(sl.bg); S.style.background=css(mixRGBA(bgA,bgB,e));
  const B=sl.objs.map(prep);
  const ent=(seg.ent||{});
  const shake=(name)=>{ const k_=(sl.shk||{})[name]; if(!k_) return 0; const lt=local-sl.dur-k_.delay; if(lt<=0||lt>=k_.dur) return 0;
    const f=lt/k_.dur*(k_.pts.length-1), i=Math.floor(f), r=f-i, a=k_.pts[i], b=k_.pts[Math.min(i+1,k_.pts.length-1)]; return a[0]+(b[0]-a[0])*r; };
  const entOp=(name)=>{ const sx=shake(name); const en=ent[name]; if(!en) return [1,sx,0]; const lt=local-sl.dur-en.delay; const p=en.dur>0?Math.max(0,Math.min(1,lt/en.dur)):1;
    return [Math.max(0,Math.min(1,lt/(en.fd||0.25))), en.dx*(1-dec(p))+sx, en.dy*(1-dec(p))]; };
  if(!prev||tr>=1){ B.forEach(o=>{ const [op,dx,dy]=entOp(o.name); draw(Object.assign({},o,{x:o.x+dx*D.W,y:o.y+dy*D.H}),op); }); return; }
  const A=prev.objs.map(prep), {map,gone}=pairs(A,B);
  // layer order: an outgoing object stays just above the paired object that sat below it on its own slide
  const inv=new Map([...map].map(([bi,ai])=>[ai,bi])), Q=[];
  gone.forEach(i=>{ let j=i-1; while(j>=0&&!inv.has(j)) j--; Q.push({z:(j>=0?inv.get(j)+0.5:-1)+i/1e4, f:()=>draw(A[i],1-e)}); });
  B.forEach((b,bi)=>Q.push({z:bi, f:()=>{ if(map.has(bi)){ const a=A[map.get(bi)], m=mix(a,b,e);
      if(a.img&&b.img&&a.img!==b.img){ draw(Object.assign({},m,{img:a.img}),1-e); draw(Object.assign({},m,{img:b.img}),e); }
      else if(a.img||b.img){ draw(Object.assign({},m,{img:(b.img||a.img)}),1); }
      else if(JSON.stringify(a.text)!==JSON.stringify(b.text)){ if(a.text){draw(Object.assign({},m,{text:a.text,tbox:{w:a.w,h:a.h},fill:null,line:null}),1-e);} draw(Object.assign({},m,{text:b.text,tbox:{w:b.w,h:b.h},textOp:e}),1); }
      else draw(Object.assign({},m,{text:b.text}),1); }
    else { if(ent[b.name]) return; draw(b,e); } }}));
  Q.sort((p,q)=>p.z-q.z).forEach(q=>q.f());
}
const TL=__TL__;
window.render=render; window.TOTAL=__TOTAL__;
</script></body></html>"""

def main():
    pos, opt = args()
    pptx, out = pos[0], pos[1]
    spec = json.load(open(pos[2])) if len(pos) > 2 else {}
    d = parse(pptx)
    ents = spec.get("entrances", {})
    hold = opt["hold"]
    tl, t = [], 0.0
    for i, s in enumerate(d["slides"]):
        e = ents.get(str(i + 1))
        entmap, extra = dict(s.get("ent") or {}), 0.0  # entrances as written in the slide (morph.py)
        if e and not entmap:
            for j, grp in enumerate(e.get("names", [])):
                dl = j * e.get("stagger_ms", 250) / 1000.0
                for nm in ([grp] if isinstance(grp, str) else grp):  # a group shares one delay
                    entmap[nm] = {"delay": dl, "fd": 0.25, "dur": e.get("dur_ms", 500) / 1000.0, "dx": e.get("dx", 0), "dy": e.get("dy", 0.04)}
        for en in entmap.values():
            extra = max(extra, en["delay"] + max(en["fd"], en["dur"]))
        for sh in (s.get("shk") or {}).values():
            extra = max(extra, sh["delay"] + sh["dur"])
        dur = s["dur"] if i > 0 else 0.0
        stay = (s["adv"] if s["adv"] is not None else hold) + extra
        tl.append({"slide": i, "start": t, "ent": entmap})
        t += dur + stay
    px = opt["width"] / d["W"]
    html = PLAYER.replace("__DATA__", json.dumps(d)).replace("__PX__", str(px)).replace("__TL__", json.dumps(tl)).replace("__TOTAL__", str(t))
    tmp = tempfile.mkdtemp()
    hp = os.path.join(tmp, "player.html")
    open(hp, "w").write(html)
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run(["node", os.path.join(here, "capture_frames.mjs"), hp, out, str(int(opt["fps"])), str(t),
                    str(int(round(d["W"] * px))), str(int(round(d["H"] * px)))], check=True)
    print("video", out, f"{t:.1f}s", len(d["slides"]), "slides")

if __name__ == "__main__":
    main()
