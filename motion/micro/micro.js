// 20 micro-transitions in Material motion: the state changes behind each card (CSS does the motion).
// Every card plays a full in-and-out cycle by itself; add ?auto=0 to the URL to stop that and use hover / click.
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  // M3 Expressive springs as CSS linear() curves: unit mass, stiffness k, damping ratio z (spatial fast / default)
  function spring(k, z) {
    const c = 2 * z * Math.sqrt(k), dt = 1 / 600, pts = [];
    let x = 0, v = 0, t = 0;
    while (t < 2) {
      for (let i = 0; i < 10; i++) { const a = -k * (x - 1) - c * v; v += a * dt; x += v * dt; t += dt; }
      pts.push(x);
      if (t > 0.1 && Math.abs(x - 1) < 0.002 && Math.abs(v) < 0.02) break;
    }
    const step = Math.max(1, Math.round(pts.length / 48));
    const out = [0]; for (let i = step; i < pts.length; i += step) out.push(+pts[i].toFixed(4)); out.push(1);
    return `linear(${out.join(", ")})`;
  }
  const root = document.documentElement.style;
  root.setProperty("--spring-fast", spring(800, 0.6));
  root.setProperty("--spring-default", spring(380, 0.8));

  const demo = {};
  const el = (name) => $(`[data-demo="${name}"]`);

  // 01 3D tilt
  demo.tilt = () => {
    const card = $(".card", el("tilt")), st = $(".stage", el("tilt"));
    const set = (px, py) => { // px, py in 0..1
      card.style.setProperty("--ry", `${(px - 0.5) * 12}deg`); card.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
      card.style.setProperty("--lx", `${px * 100}%`); card.style.setProperty("--ly", `${py * 100}%`);
    };
    const on = (b) => { card.classList.toggle("on", b); card.style.setProperty("--lo", b ? 1 : 0); if (!b) set(0.5, 0.5); };
    st.addEventListener("pointermove", (e) => { const r = card.getBoundingClientRect(); on(true); set((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
    st.addEventListener("pointerleave", () => on(false));
    return async () => {
      on(true);
      for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI * 2; set(0.5 + 0.45 * Math.cos(a), 0.5 + 0.45 * Math.sin(a)); await sleep(260); }
      on(false);
    };
  };

  // 02 number pop-in
  demo.num = () => {
    const box = $(".val", el("num")), vals = [1482, 2915, 3604, 7188];
    let n = 0, cur = "";
    const show = async (v) => {
      const s = v.toLocaleString("en-US"), old = [...box.querySelectorAll(".d")].map((d) => d.querySelector("i:not(.out)")?.textContent);
      box.innerHTML = "";
      [...s].forEach((ch, i) => {
        const d = document.createElement("span"); d.className = "d";
        if (old[i] !== undefined && old[i] !== ch && cur) { const o = document.createElement("i"); o.className = "out"; o.textContent = old[i]; d.appendChild(o); }
        const ni = document.createElement("i"); ni.textContent = ch; d.appendChild(ni);
        const changed = !cur || old[i] !== ch;
        d.style.setProperty("--dl", `${i * 45}ms`);
        if (changed) { ni.style.setProperty("--y", "100%"); ni.style.setProperty("--o", "0"); }
        box.appendChild(d);
      });
      cur = s; await frame();
      box.querySelectorAll(".d").forEach((d) => {
        d.querySelectorAll("i").forEach((i) => { if (i.classList.contains("out")) { i.style.setProperty("--y", "-100%"); i.style.setProperty("--o", "0"); } else { i.style.setProperty("--y", "0"); i.style.setProperty("--o", "1"); } });
      });
    };
    show(vals[0]);
    el("num").addEventListener("click", () => show(vals[++n % vals.length]));
    return async () => show(vals[++n % vals.length]);
  };

  // 03 text state swaps
  demo.swap = () => {
    const btn = $(".btn", el("swap")), lab = $(".lab", btn), spin = $(".spin", btn);
    const label = async (text) => {
      const old = lab.querySelector("span:not(.leave)"), nu = document.createElement("span");
      nu.textContent = text; nu.className = "enter"; lab.appendChild(nu);
      lab.style.width = `${nu.offsetWidth}px`;
      if (old) old.classList.add("leave");
      await frame(); nu.classList.remove("enter");
      setTimeout(() => old && old.remove(), 400);
    };
    lab.style.width = `${lab.firstElementChild.offsetWidth}px`;
    let busy = false;
    const run = async () => {
      if (busy) return; busy = true;
      spin.classList.remove("off"); await label("Saving…"); await sleep(1100);
      spin.classList.add("off"); btn.classList.add("done"); await label("Saved"); await sleep(1300);
      btn.classList.remove("done"); await label("Save changes"); busy = false;
    };
    btn.addEventListener("click", run);
    return run;
  };

  // 04 confetti burst
  demo.confetti = () => {
    const st = $(".stage", el("confetti")), btn = $(".btn", st);
    const colors = ["var(--primary)", "var(--tertiary)", "var(--pc)", "var(--tc)", "var(--inv-primary)", "var(--secondary)"];
    const shapes = ["50%", "4px", "tri", "cookie"];
    const run = async () => {
      btn.classList.add("press"); setTimeout(() => btn.classList.remove("press"), 160);
      const bits = [];
      for (let i = 0; i < 18; i++) {
        const b = document.createElement("i"); b.className = "bit";
        const a = (i / 18) * Math.PI * 2 + Math.random() * 0.3, d = 74 + Math.random() * 48, sh = shapes[i % 4];
        b.style.background = colors[i % colors.length];
        if (sh === "tri") b.style.clipPath = "polygon(50% 0, 100% 100%, 0 100%)";
        else if (sh === "cookie") b.style.clipPath = "polygon(50% 0,61% 15%,79% 10%,80% 29%,98% 35%,88% 50%,98% 65%,80% 71%,79% 90%,61% 85%,50% 100%,39% 85%,21% 90%,20% 71%,2% 65%,12% 50%,2% 35%,20% 29%,21% 10%,39% 15%)";
        else b.style.borderRadius = sh;
        b.style.setProperty("--tx", `${Math.cos(a) * d * 1.4}px`); b.style.setProperty("--ty", `${Math.sin(a) * d}px`);
        b.style.setProperty("--r", `${(Math.random() - 0.5) * 540}deg`);
        st.appendChild(b); bits.push(b);
      }
      await frame(); bits.forEach((b) => b.classList.add("show"));
      await frame(); bits.forEach((b) => b.classList.add("go"));
      setTimeout(() => bits.forEach((b) => b.remove()), 1000);
    };
    btn.addEventListener("click", run);
    return run;
  };

  // toggles that run in and out
  const toggler = (name, cls, holdMs, target) => () => {
    const node = target ? $(target, el(name)) : el(name);
    $(".stage", el(name)).addEventListener("click", () => node.classList.toggle(cls));
    return async () => { node.classList.add(cls); await sleep(holdMs); node.classList.remove(cls); };
  };
  demo.goo = toggler("goo", "open", 1700);
  demo.icon = toggler("icon", "on", 1600, ".ib");
  demo.stack = toggler("stack", "open", 1700);
  demo.menu = toggler("menu", "open", 1800);
  demo.toast = toggler("toast", "open", 2000);
  demo.more = toggler("more", "on", 1500);

  // 07 success check
  demo.check = () => {
    const c = el("check");
    const run = async () => { c.classList.remove("done"); await sleep(900); c.classList.add("done"); await sleep(2200); c.classList.remove("done"); };
    c.addEventListener("click", () => c.classList.toggle("done"));
    return run;
  };

  // 08 avatar group hover
  demo.avatars = () => {
    const c = el("avatars"), row = $(".row", c);
    [["AK", "pc", "on-pc"], ["MS", "tc", "on-tc"], ["JW", "sc", "on-sc"], ["PN", "ec", "on-ec"], ["+2", "highest", "on-var"]].forEach(([t, bg, fg], i) => {
      const a = document.createElement("span"); a.className = "av"; a.textContent = t;
      a.style.background = `var(--${bg})`; a.style.color = `var(--${fg})`; a.style.setProperty("--dl", `${i * 35}ms`);
      a.addEventListener("pointerenter", () => a.classList.add("lift")); a.addEventListener("pointerleave", () => a.classList.remove("lift"));
      row.appendChild(a);
    });
    const st = $(".stage", c);
    st.addEventListener("pointerenter", () => c.classList.add("open")); st.addEventListener("pointerleave", () => c.classList.remove("open"));
    return async () => {
      c.classList.add("open"); await sleep(500);
      for (const a of row.children) { a.classList.add("lift"); await sleep(260); a.classList.remove("lift"); }
      await sleep(200); c.classList.remove("open");
    };
  };

  // 10 error state shake
  demo.shake = () => {
    const c = el("shake");
    const run = async () => { c.classList.add("err", "go"); await sleep(450); c.classList.remove("go"); await sleep(1600); c.classList.remove("err"); };
    c.addEventListener("click", run);
    return run;
  };

  // 11 input clear with dissolve
  demo.clear = () => {
    const c = el("clear"), txt = $(".txt", c), word = "Riverside branch";
    txt.innerHTML = [...word].map((ch) => `<i>${ch === " " ? "&nbsp;" : ch}</i>`).join("");
    const letters = [...txt.children];
    const clear = async () => {
      letters.forEach((l, i) => l.style.setProperty("--dl", `${i * 16}ms`));
      txt.classList.add("gone"); await sleep(520); c.classList.add("empty");
    };
    const type = async () => {
      c.classList.remove("empty"); await sleep(250);
      letters.forEach((l, i) => l.style.setProperty("--dl", `${i * 40}ms`)); txt.classList.remove("gone");
    };
    $(".x", c).addEventListener("click", clear);
    c.addEventListener("click", (e) => { if (c.classList.contains("empty")) type(); });
    return async () => { await clear(); await sleep(1300); await type(); };
  };

  // 12 skeleton loader and reveal
  demo.skel = () => {
    const c = el("skel"), list = $(".list", c);
    [["NB", "Night shift", "4 people · 22:00", "tc", "on-tc"], ["TA", "Till app", "9 keys on one screen", "pc", "on-pc"], ["RO", "Rollout", "every branch in April", "sc", "on-sc"]].forEach(([a, h, sub, bg, fg], i) => {
      const r = document.createElement("div"); r.className = "r";
      r.innerHTML = `<div class="ph"><i class="a"></i><div><div class="l1"></div><div class="l2"></div></div></div>
        <div class="real" style="--dl:${i * 70}ms"><i class="a" style="background:var(--${bg});color:var(--${fg})">${a}</i><div><b>${h}</b><small>${sub}</small></div></div>`;
      list.appendChild(r);
    });
    c.addEventListener("click", () => c.classList.toggle("ready"));
    return async () => { c.classList.remove("ready"); await sleep(1300); c.classList.add("ready"); await sleep(2000); c.classList.remove("ready"); };
  };

  // 13 text reveal
  demo.reveal = () => {
    const c = el("reveal"), t = $(".t", c);
    t.innerHTML = "Every branch, <b>one calm</b> board.".split(/(<b>.*?<\/b>| )/).filter((w) => w && w !== " ")
      .flatMap((w) => w.startsWith("<b>") ? w.replace(/<\/?b>/g, "").split(" ").map((x) => `<b>${x}</b>`) : [w])
      .map((w, i) => `<span class="w"><i style="--dl:${i * 70}ms">${w}</i></span>`).join(" ");
    const run = async () => {
      t.querySelectorAll("i").forEach((i) => (i.style.transition = "none")); c.classList.remove("in");
      await frame(); t.querySelectorAll("i").forEach((i) => (i.style.transition = "")); c.classList.add("in");
    };
    c.addEventListener("click", run);
    c.classList.add("in");
    return run;
  };

  // 18 like button
  demo.like = () => {
    const c = el("like"), heart = $(".heart", c);
    ["var(--error)", "var(--primary)", "var(--tertiary)", "var(--error)", "var(--inv-primary)", "var(--primary)", "var(--tertiary)", "var(--error)"].forEach((col, i) => {
      const d = document.createElement("i"); d.className = "dot"; d.style.background = col; d.style.setProperty("--a", `${i * 45}deg`); heart.appendChild(d);
    });
    const toggle = () => {
      const on = !c.classList.contains("on"); c.classList.toggle("on", on);
      if (on) { c.classList.add("pop"); setTimeout(() => c.classList.remove("pop"), 620); }
    };
    $(".lb", c).addEventListener("click", toggle);
    return async () => { toggle(); await sleep(1700); toggle(); };
  };

  // 20 checkbox check
  demo.cbx = () => {
    const c = el("cbx");
    const toggle = async () => { c.classList.add("press"); await sleep(120); c.classList.toggle("on"); await sleep(160); c.classList.remove("press"); };
    $(".row", c).addEventListener("click", (e) => { e.preventDefault(); toggle(); });
    return async () => { await toggle(); await sleep(1500); await toggle(); };
  };

  const runs = Object.fromEntries(Object.entries(demo).map(([k, f]) => [k, f()]));
  if (new URLSearchParams(location.search).get("auto") === "0") return;
  const order = ["tilt", "num", "swap", "confetti", "goo", "icon", "check", "avatars", "stack", "shake", "clear", "skel", "reveal", "menu", "toast", "like", "more", "cbx"];
  order.forEach((k, i) => {
    const loop = async () => { await runs[k](); };
    setTimeout(() => { loop(); setInterval(loop, 4200); }, 300 + i * 140);
  });
})();
