/* MOCKUP ONLY */
(() => {
  const q = new URLSearchParams(location.search);
  const top = q.get("top") || "slip", bot = q.get("bot") || "overlap";
  const root = document.documentElement;
  root.classList.add("top-" + top, "bot-" + bot);
  const sw = document.createElement("nav"); sw.className = "mock-switch";
  const row = (label, key, opts, cur) => {
    const d = document.createElement("div"); d.innerHTML = `<span>${label}</span>`;
    opts.forEach(([v, t]) => { const p = new URLSearchParams({ top, bot }); p.set(key, v); const a = document.createElement("a"); a.href = "?" + p + "#letter-line"; a.textContent = t; if (v === cur) a.className = "on"; d.append(a); });
    sw.append(d);
  };
  row("Top", "top", [["slip", "Taped slip"], ["tight", "Closer"], ["slide", "Slides in"], ["none", "As now"]], top);
  row("Bottom", "bot", [["overlap", "Folder overlaps"], ["nogrid", "No folder grid"], ["none", "As now"]], bot);
  document.body.append(sw);
  if (top === "slide") {
    const w = document.getElementById("work");
    new IntersectionObserver(([e]) => { if (e.isIntersecting) w.classList.add("settled"); }, { rootMargin: "0px 0px -25% 0px" }).observe(w);
  }
})();
