/* MOCKUP ONLY: switch between transition ideas with ?t=1|2|3 */
(() => {
  const t = new URLSearchParams(location.search).get("t") || "1";
  document.documentElement.classList.add("t" + t);
  if (t.startsWith("2")) document.documentElement.classList.add("wallv");
  const sw = document.createElement("nav"); sw.className = "mock-switch";
  [["1", "1 · Line"], ["2a", "2a · Cork"], ["2b", "2b · Kraft"], ["2c", "2c · Blue"], ["2d", "2d · Cutting mat"], ["2e", "2e · Grid paper"]].forEach(([k, label]) => {
    const a = document.createElement("a"); a.href = "?t=" + k + "#letter-line"; a.textContent = label; if (k === t) a.className = "on"; sw.append(a);
  });
  document.body.append(sw);
  if (t !== "1") return;
  /* draw a path from the end of the last strike to the "show up" underline, as you scroll */
  const box = document.getElementById("letter-line"), last = [...box.querySelectorAll(".wq-labels s")].pop();
  const target = document.querySelector("#work-title .ink-line");
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "t1-path");
  const path = document.createElementNS(NS, "path"); svg.append(path);
  document.body.append(svg);
  let len = 0;
  function layout() {
    const sy = window.scrollY, a = last.getBoundingClientRect(), b = target.getBoundingClientRect();
    const x1 = a.right + a.width * 0.04, y1 = a.top + sy + a.height * 0.52 - 3;
    const x2 = b.left, y2 = b.top + sy + b.height * 0.98;
    const x3 = b.right;
    const W = document.documentElement.clientWidth;
    svg.style.width = W + "px"; svg.style.height = document.documentElement.scrollHeight + "px";
    svg.setAttribute("viewBox", `0 0 ${W} ${document.documentElement.scrollHeight}`);
    const link = box.querySelector(".wq-link").getBoundingClientRect();
    const xr = Math.min(W - 28, Math.max(x1 + 70, x3 + 140));
    const yl = link.bottom + sy + 30;
    path.setAttribute("d", `M ${x1} ${y1} C ${x1 + 60} ${y1 + 6}, ${xr} ${y1 + 40}, ${xr} ${(y1 + yl) / 2} S ${xr} ${yl + 40}, ${(xr + x3) / 2} ${(yl + y2) / 2} S ${x3 + 30} ${y2}, ${x3} ${y2} L ${x2} ${y2}`);
    len = path.getTotalLength();
    path.style.strokeDasharray = len;
    tick();
  }
  function tick() {
    const a = box.getBoundingClientRect(), b = target.getBoundingClientRect(), vh = innerHeight;
    const qy = a.top + a.height * 0.35, D = b.bottom - qy;
    const p = Math.min(1, Math.max(0, (vh * 0.62 - qy) / D));
    path.style.strokeDashoffset = len * (1 - p);
  }
  addEventListener("scroll", tick, { passive: true });
  addEventListener("resize", layout);
  addEventListener("load", layout); setTimeout(layout, 600); setTimeout(layout, 2000);
})();
