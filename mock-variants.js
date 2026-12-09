/* MOCKUP ONLY */
function root_alt(alt) {
  const root = document.documentElement; root.classList.add("alt", "alt" + alt);
  const work = document.getElementById("work"), head = work.querySelector(".wall-head");
  const NS = "http://www.w3.org/2000/svg";
  let seed = 5; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  if (alt === "1") {
    const lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Shadows+Into+Light&display=swap"; document.head.append(lk);
    const d = document.createElement("div"); d.className = "alt-divider";
    const W = 1132; let p = "M 0 10"; let y = 10;
    for (let x = 14; x <= W; x += 14) { y = Math.min(16, Math.max(4, y + (rnd() - .5) * 2.4)); p += ` L ${x} ${y.toFixed(1)}`; }
    d.innerHTML = `<span>Design</span><svg viewBox="0 0 ${W} 20" preserveAspectRatio="none"><path d="${p}" filter="url(#graphite)"/></svg>`;
    work.before(d);
  }
  if (alt === "4") { const t = document.createElement("div"); t.className = "alt-tab"; t.innerHTML = "<span>Design</span>"; work.prepend(t); }
  if (alt === "2") {
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "alt-string"); const path = document.createElementNS(NS, "path"); svg.append(path);
    const wall = document.getElementById("wall"); wall.prepend(svg);
    const draw = () => {
      wall.querySelectorAll(".wp").forEach((wp) => wp.style.translate = "");
      const wr = wall.getBoundingClientRect(); const sheets = [...wall.querySelectorAll(".wp .sheet, .wp img")].filter((e, i, a) => a.findIndex((x) => x.closest(".wp") === e.closest(".wp")) === i);
      svg.setAttribute("viewBox", `0 0 ${wr.width} 120`); svg.style.width = wr.width + "px";
      const pts = sheets.map((s) => { const r = s.getBoundingClientRect(); return [r.left - wr.left + r.width / 2, r.top - wr.top]; });
      /* straight and level at both sides, then one big U in the middle */
      const W = wr.width, top = Math.min(...pts.map((p) => p[1])) - 40, drop = 90, mid = W / 2, half = W * 0.37;
      const yAt = (x) => { const t = Math.abs(x - mid) / half; return t >= 1 ? top : top + drop * Math.pow(Math.cos(t * Math.PI / 2), 1.4); };
      let d = `M -60 ${top}`;
      for (let x = mid - half; x <= mid + half + 0.1; x += 6) d += ` L ${x.toFixed(1)} ${yAt(x).toFixed(1)}`;
      d += ` L ${W + 60} ${top}`;
      wall.querySelectorAll(".wp").forEach((wp, i) => { const x = pts[i][0]; wp.style.translate = `0 ${yAt(x) + 14 - pts[i][1]}px`; });
      pts.forEach((pt) => { pt[1] = yAt(pt[0]) + 14; });
      path.setAttribute("d", d);
      wall.querySelectorAll(".alt-clip").forEach((c) => c.remove());
      pts.forEach(([x, y]) => { const c = document.createElement("span"); c.className = "alt-clip"; c.style.left = x - 7 + "px"; c.style.top = y - 16 + "px"; wall.append(c); });
    };
    addEventListener("load", draw); addEventListener("resize", draw); setTimeout(draw, 400); setTimeout(draw, 2600);
  }
}
(() => {
  const q = new URLSearchParams(location.search);
  const alt = q.get("alt");
  const top = alt ? "none" : (q.get("top") || "slip"), bot = alt ? "none" : (q.get("bot") || "overlap"), grid = alt ? "off" : (q.get("grid") || "on");
  if (alt) { root_alt(alt); }
  const root = document.documentElement;
  root.classList.add("top-" + top, "bot-" + bot, "grid-" + grid);
  const sw = document.createElement("nav"); sw.className = "mock-switch";
  const row = (label, key, opts, cur) => {
    const d = document.createElement("div"); d.innerHTML = `<span>${label}</span>`;
    opts.forEach(([v, t]) => { const p = new URLSearchParams({ top, bot, grid }); p.set(key, v); const a = document.createElement("a"); a.href = "?" + p + "#letter-line"; a.textContent = t; if (v === cur) a.className = "on"; d.append(a); });
    sw.append(d);
  };
  row("Top", "top", [["slip", "Taped slip"], ["tight", "Closer"], ["slide", "Slides in"], ["none", "As now"]], top);
  row("Bottom", "bot", [["overlap", "Folder overlaps"], ["nogrid", "No folder grid"], ["none", "As now"]], bot);
  row("Grid bits", "grid", [["on", "On"], ["off", "Off"]], grid);
  document.body.append(sw);
  if (grid === "on") {
    /* a torn grid scrap tucked behind the About photo */
    const fig = document.querySelector(".about-top .about-photo"), sec = document.querySelector(".about-top");
    const scrap = document.createElement("span"); scrap.className = "grid-scrap"; sec.prepend(scrap);
    const placeScrap = () => {
      const f = fig.getBoundingClientRect(), s = sec.getBoundingClientRect();
      Object.assign(scrap.style, { left: f.left - s.left - f.width * 0.22 + "px", top: f.top - s.top + f.height * 0.18 + "px", width: f.width * 0.85 + "px", height: f.height * 0.7 + "px", transform: "rotate(6deg)" });
    };
    addEventListener("load", placeScrap); addEventListener("resize", placeScrap); setTimeout(placeScrap, 300); setTimeout(placeScrap, 1500);
  }
  if (top === "slide") {
    const w = document.getElementById("work");
    new IntersectionObserver(([e]) => { if (e.isIntersecting) w.classList.add("settled"); }, { rootMargin: "0px 0px -25% 0px" }).observe(w);
  }
})();
