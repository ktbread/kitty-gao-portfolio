/* MOCKUP ONLY */
(() => {
  const q = new URLSearchParams(location.search);
  const top = q.get("top") || "slip", bot = q.get("bot") || "overlap", grid = q.get("grid") || "on";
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
