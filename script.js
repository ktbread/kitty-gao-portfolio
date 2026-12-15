/* Feature flag: the short portfolio is the default. ?full in the link, or the
   "See the full portfolio" button, switches on the extra sections. */
const params = new URLSearchParams(location.search);
if (params.has("full")) document.body.classList.add("full");
/* A refresh always starts at the very top (links with #section still work on a fresh visit) */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
const navEntry = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
const isReload = navEntry ? navEntry.type === "reload" : false;
if (isReload || !location.hash) {
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, 0);
  window.addEventListener("load", () => window.scrollTo(0, 0));
}

/* =========================================================
   EDIT YOUR CONTENT HERE
   - Put poster images in assets/posters/ and set `image`
     (and `draft` if you have an early version).
   - Hotspot x / y are percentages from the top-left of the poster.
   ========================================================= */

const POSTERS = [
  {
    title: "Color Quest: Autumn Picnic",
    kicker: "EmpowerCHANGE Western · Event poster · 2026",
    image: "assets/posters/autumn-picnic.webp",
    draft: "",
    goal: "Get students out to a free Sunday picnic with games and prizes.",
    audience: "Western students looking for a low-pressure way to make friends.",
    result: "50+ attendees.",
    highlight: "50+ attendees",
    hotspots: [
      { x: 50, y: 12, title: "A date that feels like a doodle", text: "The date is handwritten between two bold words, so it reads as part of the fun instead of a line of admin." },
      { x: 30, y: 25, title: "Details at a glance", text: "Time, place and the free-food line sit in one tidy block, so nobody has to hunt for the basics." },
      { x: 62, y: 55, title: "A path for the eye", text: "The wavy edge pulls your eye from the details down into the picnic basket." },
      { x: 76, y: 85, title: "Name at the end", text: "“Autumn Picnic” sits at the bottom, so it’s the last thing you read." }
    ]
  },
  {
    title: "Puppy Therapy",
    kicker: "EmpowerCHANGE Western · Event poster · 2023",
    image: "assets/posters/puppy-therapy.webp",
    draft: "",
    goal: "Promote a stress-relief puppy session during exam season.",
    audience: "All Western students, especially anyone feeling exam stress.",
    result: "30+ attendees.",
    highlight: "30+ attendees",
    hotspots: [
      { x: 50, y: 22, title: "A headline that bounces", text: "Uneven, playful letters set a relaxed mood." },
      { x: 10, y: 55, title: "Every dog looks inward", text: "The dogs around the edges face the centre, which points your eyes to the date and place." },
      { x: 50, y: 58, title: "Calm in the middle", text: "The details get plenty of empty space, so they stay easy to read despite all the puppies." }
    ]
  },
  {
    title: "Club Recruitment",
    kicker: "EmpowerCHANGE Western · Recruitment poster · 2025-26",
    image: "assets/posters/club-recruitment-zh.webp",
    ratio: "4 / 5",
    draft: "",
    translation: "“Club recruitment”: 解聆人 (EmpowerCHANGE) Western is hiring Admin, Events, Marketing and Listening Program executives. Contact on WeChat or Xiaohongshu; applications open year-round.",
    goal: "Recruit new executives for a peer-listening mental health club.",
    audience: "Chinese-speaking students at Western, reached on WeChat and Xiaohongshu.",
    result: "40+ applicants.",
    highlight: "40+ applicants",
    hotspots: [
      { x: 50, y: 26, title: "One big, warm word", text: "The headline is big and bright yellow, so it stands out in a busy feed." },
      { x: 50, y: 52, title: "A hug that makes a heart", text: "The club is about listening and support, and the picture shows that before you read anything." },
      { x: 28, y: 85, title: "Roles in English", text: "Job titles stay in English, the language members use for them on campus and on resumes." },
      { x: 72, y: 82, title: "Where the audience already is", text: "Contact points are WeChat and Xiaohongshu, the apps this audience uses." }
    ]
  },
  {
    title: "Now Hiring: Consultants",
    kicker: "Viridian Management Consulting · Instagram post · 2026",
    image: "assets/posters/viridian-hiring-1.webp",
    pages: [
      "assets/posters/viridian-hiring-1.webp",
      "assets/posters/viridian-hiring-2.webp",
      "assets/posters/viridian-hiring-3.webp"
    ],
    ratio: "4 / 5",
    draft: "",
    goal: "Drive applications for the 2026-27 consultant cohort.",
    audience: "Canadian undergraduates interested in consulting.",
    result: "Part of the recruitment campaign that brought in 150+ applicants.",
    highlight: "150 applicants",
    hotspots: [
      { page: 1, x: 36, y: 50, title: "Serif italic", text: "The italic headline makes a student club look more established." },
      { page: 1, x: 85, y: 92, title: "Swipe cue", text: "The dots show there are more slides to swipe through." },
      { page: 2, x: 8, y: 46, title: "Easy to skim", text: "Two short lists under bold italic headings, so each role is quick to read." },
      { page: 3, x: 50, y: 52, title: "One job per slide", text: "The last slide only asks you to act: a big “Apply now” and the deadline, nothing else." }
    ]
  }
];

const POSTS = [
  {
    tag: "World Mental Health Day",
    title: "Heard, not just spoken",
    long: "Today is World Mental Health Day. Why lived experience counts even when it doesn’t fit a textbook definition, and why being heard matters more than being invited to speak.",
    short: "Real support isn’t an awareness post. It’s funding, active listening, and attention that lasts past one day.",
    url: "https://medium.com/@slightlyburnt/heard-not-just-spoken-d53e521a1b76"
  },
  {
    tag: "Burnout",
    title: "You’re not lazy. You’re burnt out.",
    long: "You sleep eight hours. You wake up exhausted. What burnout actually is, how it builds while you keep telling yourself you’re fine, and why recovery means doing less.",
    short: "Burnout isn’t laziness. It’s exhaustion, cynicism and feeling ineffective, and rest alone won’t fix it.",
    url: "https://medium.com/@slightlyburnt/youre-not-lazy-you-re-burnt-out-473b2beb0050"
  },
  {
    tag: "Neuroscience",
    title: "Rejection doesn’t just hurt your feelings. It hurts your brain.",
    long: "Remember that feeling in your chest when you’re the last one picked for a team? Why rejection lights up the same parts of the brain as physical pain.",
    short: "Your brain treats rejection like pain. Read it as information about fit, not proof you failed.",
    url: "https://medium.com/@slightlyburnt/rejection-doesnt-just-hurt-your-feelings-it-hurts-your-brain-8920b331d2b8"
  }
];

/* ========================================================= */

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "text") node.textContent = value;
    else if (key === "class") node.className = value;
    else node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) if (child) node.append(child);
  return node;
}

function posterVisual(src, label) {
  if (src) return el("img", { src, alt: label, loading: "lazy" });
  return el("div", { class: "placeholder", text: label });
}

/* Work: the posters hang on a wall, one strip of tape each */
const wall = document.getElementById("wall");
const WALL_TAGS = [["50+", "people came"], ["30+", "people came"], ["40+", "applied"], ["150+", "applied"]];
POSTERS.forEach((poster, i) => {
  const [, type, year] = poster.kicker.split(" · ");
  const tag = WALL_TAGS[i] || [poster.highlight || year, ""];
  const r = [-2.5, 2, -1.5, 2.5][i % 4];
  const btn = el("button", { class: "wp", type: "button", "aria-haspopup": "dialog", style: `--r:${r}deg;--i:${i}` }, [
    el("span", { class: "tape c" + (i % 2 ? " k" : "") }),
    el("span", { class: "sheet" }, [el("img", { src: poster.image, alt: "", loading: "lazy" })]),
    el("span", { class: "tag" }, [el("b", { text: tag[0] }), document.createTextNode(" " + tag[1]), el("span", { class: "go", text: "How I designed it →" })])
  ]);
  btn.setAttribute("aria-label", `${poster.title}, ${type}, ${year}. ${poster.result} Open case study`);
  btn.addEventListener("click", () => openCase(i, btn));
  wall.append(btn);
});

/* Sections fade and settle in the first time they scroll into view */
(() => {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotionNow()) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.2 });
  els.forEach((e) => io.observe(e));
})();
function reduceMotionNow() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
/* Open or close a panel at its real height: measure before and after the change, then animate between them */
const EASE_OUT = "cubic-bezier(.16, 1, .3, 1)";
function morph(node, change, dur = 480) {
  if (reduceMotionNow() || !node.animate) { change(); return; }
  if (node._morph) node._morph.cancel();
  const props = ["height", "opacity", "paddingTop", "paddingBottom", "marginTop", "marginBottom"];
  const read = () => { const cs = getComputedStyle(node); const o = {}; props.forEach((p) => o[p] = p === "height" ? node.offsetHeight + "px" : cs[p]); return o; };
  const from = read();
  change();
  const to = read();
  const prevOverflow = node.style.overflow;
  node.style.overflow = "hidden";
  const anim = node._morph = node.animate([from, to], { duration: dur, easing: EASE_OUT });
  anim.onfinish = anim.oncancel = () => { node.style.overflow = prevOverflow; if (node._morph === anim) node._morph = null; };
}
function fadeSwap(node) {
  if (reduceMotionNow() || !node.animate) return;
  node.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: EASE_OUT });
}

/* "Also" links under the posters open the full portfolio at that section */
document.querySelectorAll("[data-more]").forEach((b) => b.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.add("full");
  const url = new URL(location.href); history.replaceState(null, "", url.pathname + "?full");
  const t = document.getElementById(b.dataset.more);
  requestAnimationFrame(() => window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - headerOffset(), behavior: reduceMotionNow() ? "auto" : "smooth" }));
  if (typeof updateInk === "function") updateInk();
}));

/* Case-study dialog */
const dialog = document.getElementById("case");
const stage = document.getElementById("poster-stage");
const finalLayer = document.getElementById("poster-final");
const draftLayer = document.getElementById("poster-draft");
const hotspotLayer = document.getElementById("hotspots");
const draftControl = document.getElementById("draft-control");
const draftRange = document.getElementById("draft-range");
const phoneMQ = window.matchMedia("(max-width: 820px)");
const isPhone = () => phoneMQ.matches;
const hotspotRow = document.getElementById("hotspot-row");
/* Clicking a numbered dot opens a small card on the poster, next to the dot.
   On phones the dots are hidden, so the card rises from the poster edge away from the circled spot. */
const dotCard = document.getElementById("dot-card");
let dotCardFor = null;
function hideDotCard() {
  if (dotCardFor === null) return;
  dotCardFor = null;
  dotCard.classList.remove("show");
  hotspotLayer.querySelectorAll(".hotspot").forEach(d => d.setAttribute("aria-pressed", "false"));
  hotspotRow.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", "false"));
  clearTimeout(dotCard._t);
  dotCard._t = setTimeout(() => { if (dotCardFor === null) dotCard.hidden = true; }, 260);
}
function showDotCard(h, n, dot) {
  if (dotCardFor === n) { hideDotCard(); return; }
  clearTimeout(dotCard._t);
  const wasOpen = dotCardFor !== null;
  dotCardFor = n;
  hotspotLayer.querySelectorAll(".hotspot").forEach(d => d.setAttribute("aria-pressed", String(d === dot)));
  hotspotRow.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === String(n))));
  dotCard.querySelector(".dot-card-n").textContent = String(n + 1);
  dotCard.querySelector("strong").textContent = h.title;
  dotCard.querySelector("p").textContent = h.text;
  dotCard.classList.toggle("phone", isPhone());
  dotCard.hidden = false;
  if (wasOpen) dotCard.classList.remove("show");
  dotCard.style.left = dotCard.style.top = dotCard.style.right = dotCard.style.bottom = "";
  const W = stage.clientWidth, H = stage.clientHeight;
  const dx = h.x / 100 * W, dy = h.y / 100 * H;
  if (isPhone()) {
    const atTop = h.y > 50;
    dotCard.dataset.from = atTop ? "top" : "bottom";
    dotCard.style.transformOrigin = atTop ? "50% 0" : "50% 100%";
  } else {
    const gap = 30, pad = 12;
    const w = dotCard.offsetWidth, ch = dotCard.offsetHeight;
    const right = h.x < 50;
    let left = right ? dx + gap : dx - gap - w;
    left = Math.max(pad, Math.min(W - w - pad, left));
    let top = Math.max(pad, Math.min(H - ch - pad, dy - 24));
    dotCard.dataset.from = right ? "left" : "right";
    dotCard.style.left = left + "px";
    dotCard.style.top = top + "px";
    dotCard.style.transformOrigin = `${(dx - left).toFixed(0)}px ${(dy - top).toFixed(0)}px`;
  }
  void dotCard.offsetWidth;
  requestAnimationFrame(() => dotCard.classList.add("show"));
}
dotCard.querySelector(".dot-card-x").addEventListener("click", hideDotCard);
stage.addEventListener("click", (e) => {
  if (!e.target.closest(".hotspot") && !e.target.closest(".dot-card")) hideDotCard();
});
phoneMQ.addEventListener("change", hideDotCard);

function openCase(i, fromPoster) {
  if (fromPoster) lastOpenedPoster = fromPoster;
  const p = POSTERS[i];
  trackEvent("Poster opened", { poster: p.title });
  const [kOrg, kType, kYear] = p.kicker.split(" · ");
  document.getElementById("case-kicker").textContent = `${kType} for ${kOrg}, ${kYear}`;
  document.getElementById("case-title").textContent = p.title;

  const facts = document.getElementById("case-facts");
  facts.replaceChildren();
  const rows = [["Goal", p.goal], ["Audience", p.audience], ["Result", p.result]];
  if (p.translation) rows.unshift(["What it says", p.translation]);
  rows.forEach(([k, v]) => {
    facts.append(el("div", {}, [el("dt", { text: k }), el("dd", { text: v })]));
  });

  stage.style.aspectRatio = p.ratio || "3 / 4";
  currentPoster = p;
  casePage = 1;
  finalLayer.dataset.poster = "";
  (p.pages || []).forEach(src => { const pre = new Image(); pre.src = src; });
  pageNav.hidden = !(p.pages && p.pages.length > 1);
  showCasePage();
  draftLayer.replaceChildren(p.draft ? posterVisual(p.draft, p.title + ", first draft") : "");
  draftControl.hidden = !p.draft;
  draftRange.value = 100;
  updateDraft();

  hideDotCard();

  if (fromPoster && !reduceMotion.matches && dialog.animate) flipOpen(fromPoster);
  else dialog.showModal();
}

let lastOpenedPoster = null;
/* once a flip has opened the case study, its normal fade-in must not replay */
dialog.addEventListener("close", () => dialog.classList.remove("flip-done"));
/* Clicking a poster: the poster lifts off the wall, grows towards the middle of the screen
   and turns over like a card. Its back is the case study. Closing turns it back and returns it to the wall. */
const FLIP_EASE = "cubic-bezier(.2, .7, .2, 1)";
let flipFrom = null;
function flipCard(sheet) {
  const r = sheet.getBoundingClientRect();
  const card = el("div", { class: "flip-card" }, [el("img", { src: sheet.querySelector("img").src, alt: "" })]);
  document.body.append(card);
  return { card, r };
}
/* the card grows to a big poster in the middle of the screen, keeping the poster's shape */
function targetRect(r) {
  const h = Math.min(innerHeight - 64, 720), w = Math.min(innerWidth - 48, h * (r.width / r.height));
  const hh = w * (r.height / r.width);
  return { left: (innerWidth - w) / 2, top: (innerHeight - hh) / 2, width: w, height: hh };
}
/* wait (briefly) until an image is decoded, so nothing paints white first */
function ready(img, max = 350) {
  if (!img || !img.decode) return Promise.resolve();
  return Promise.race([img.decode().catch(() => {}), new Promise((res) => setTimeout(res, max))]);
}
async function flipOpen(btn) {
  const sheet = btn.querySelector(".sheet");
  const { card, r } = flipCard(sheet);
  card.style.visibility = "hidden";
  await Promise.all([ready(card.querySelector("img")), ready(finalLayer.querySelector("img"))]);
  card.style.visibility = "";
  const t = targetRect(r);
  Object.assign(card.style, { left: t.left + "px", top: t.top + "px", width: t.width + "px", height: t.height + "px" });
  const dx = r.left + r.width / 2 - (t.left + t.width / 2), dy = r.top + r.height / 2 - (t.top + t.height / 2);
  const s0 = r.width / t.width;
  wall.classList.add("flipping-now");
  btn.classList.add("lifted");
  flipFrom = { btn, dx, dy, s0 };
  /* 1. only the small poster card moves and turns (cheap: one image on its own layer) */
  const a = card.animate([
    { transform: `perspective(1400px) translate(${dx}px, ${dy}px) scale(${s0}) rotateY(0deg)` },
    { transform: "perspective(1400px) translate(0px, 0px) scale(1) rotateY(-90deg)" }
  ], { duration: 420, easing: "cubic-bezier(.45, 0, .7, .45)", fill: "forwards" });
  a.onfinish = () => {
    /* 2. the case study opens and unfolds from its centre line with a flat (2D) scale, which stays smooth even on slow machines */
    dialog.classList.add("flipping");
    dialog.showModal();
    requestAnimationFrame(() => {
      card.remove();
      dialog.animate([{ transform: "scaleX(0.02)" }, { transform: "scaleX(1)" }],
        { duration: 340, easing: "cubic-bezier(.25, .7, .3, 1)" }).onfinish = () => { dialog.classList.add("flip-done"); dialog.classList.remove("flipping"); wall.classList.remove("flipping-now"); };
    });
  };
}
function flipClose() {
  const f = flipFrom; flipFrom = null;
  dialog.classList.add("closing-flip");
  wall.classList.add("flipping-now");
  const out = dialog.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0.02)" }],
    { duration: 240, easing: "cubic-bezier(.55, 0, .8, .4)", fill: "forwards" });
  /* make the returning card now, while the case study folds away, so its image is ready in time */
  const { card, r } = flipCard(f.btn.querySelector(".sheet"));
  card.style.visibility = "hidden";
  ready(card.querySelector("img"));
  out.onfinish = () => {
    card.style.visibility = "";
    const t = targetRect(r);
    Object.assign(card.style, { left: t.left + "px", top: t.top + "px", width: t.width + "px", height: t.height + "px", transform: "perspective(1400px) rotateY(-90deg)" });
    const back = card.animate([
      { transform: "perspective(1400px) translate(0px, 0px) scale(1) rotateY(-90deg)" },
      { transform: `perspective(1400px) translate(${f.dx}px, ${f.dy}px) scale(${f.s0}) rotateY(0deg)` }
    ], { duration: 440, easing: "cubic-bezier(.25, .6, .3, 1)", fill: "forwards" });
    requestAnimationFrame(() => { dialog.close(); out.cancel(); dialog.classList.remove("closing-flip"); });
    back.onfinish = () => { f.btn.classList.remove("lifted"); card.remove(); wall.classList.remove("flipping-now"); };
  };
}

let currentPoster = null;
let casePage = 1;
const pageNav = document.getElementById("page-nav");
function showCasePage() {
  const p = currentPoster;
  const pages = p.pages || [p.image];
  const src = pages[casePage - 1];
  const label = pages.length > 1 ? `${p.title}, page ${casePage} of ${pages.length}` : p.title;
  const samePoster = finalLayer.dataset.poster === p.title && finalLayer.querySelector("img");
  finalLayer.dataset.poster = p.title;
  if (!samePoster || !src) {
    finalLayer.replaceChildren(posterVisual(src, label));
  } else {
    // Cross-fade: the new page fades in on top of the old one, so there's never a blank frame.
    const img = el("img", { src, alt: label, class: "entering" });
    finalLayer.append(img);
    const reveal = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => img.classList.remove("entering")));
      setTimeout(() => { [...finalLayer.children].forEach(c => { if (c !== img) c.remove(); }); }, 420);
    };
    if (img.complete) reveal(); else img.addEventListener("load", reveal, { once: true });
  }
  document.getElementById("page-count").textContent = `${casePage} / ${pages.length}`;
  hotspotLayer.replaceChildren();
  hotspotRow.replaceChildren();
  p.hotspots.filter(h => (h.page || 1) === casePage).forEach((h) => {
    const n = p.hotspots.indexOf(h);
    const dot = el("button", {
      class: "hotspot", type: "button", "aria-pressed": "false",
      "aria-label": `Design note ${n + 1}: ${h.title}`, text: String(n + 1)
    });
    dot.style.left = h.x + "%";
    dot.style.top = h.y + "%";
    dot.addEventListener("click", () => showDotCard(h, n, dot));
    hotspotLayer.append(dot);
    const chip = el("button", { type: "button", "aria-pressed": "false", "aria-label": `Design note ${n + 1}: ${h.title}`, text: String(n + 1) });
    chip.dataset.n = String(n);
    chip.addEventListener("click", () => dot.click());
    hotspotRow.append(chip);
  });
  hideDotCard();
}
function turnPage(step) {
  const total = (currentPoster.pages || [currentPoster.image]).length;
  casePage = ((casePage - 1 + step + total) % total) + 1;
  showCasePage();
}
document.getElementById("page-prev").addEventListener("click", () => turnPage(-1));
document.getElementById("page-next").addEventListener("click", () => turnPage(1));

function updateDraft() {
  // slider at 0 = full draft, 100 = full final
  const shown = 100 - Number(draftRange.value);
  draftLayer.style.clipPath = `inset(0 ${100 - shown}% 0 0)`;
}

draftRange.addEventListener("input", updateDraft);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function closeCase() {
  if (!dialog.open || dialog.classList.contains("closing") || dialog.classList.contains("closing-flip")) return;
  if (reduceMotion.matches) { dialog.close(); if (flipFrom) { flipFrom.btn.classList.remove("lifted"); flipFrom = null; } return; }
  if (flipFrom && document.body.contains(flipFrom.btn)) { flipClose(); return; }
  dialog.classList.add("closing");
  dialog.addEventListener("animationend", () => {
    dialog.classList.remove("closing");
    dialog.close();
  }, { once: true });
}
dialog.addEventListener("click", (e) => {
  if (e.target === dialog || e.target.hasAttribute("data-close")) closeCase();
});
dialog.addEventListener("cancel", (e) => { e.preventDefault(); if (dotCardFor !== null) { hideDotCard(); return; } closeCase(); });

/* Logo: click to wink */
document.querySelectorAll(".brand").forEach((brand) => {
  brand.addEventListener("click", () => {
    brand.classList.add("winking");
    clearTimeout(brand._wink);
    brand._wink = setTimeout(() => brand.classList.remove("winking"), 1200);
  });
});

/* How my logo was made */
const STORY = [
  {
    title: "Brainstorm",
    short: "Brainstorm",
    copy: "I tried cat elements on my name: ears on the k, whiskers around it, a paw over the i, a tail on the y, and ears on the “o” in Gao.",
    layout: "sketch",
    images: [["assets/story/brainstorm.webp", "Brainstorm page: a list of cat elements (ears, whiskers, tail, paw), KG and 高 monograms, a k with cat ears and whiskers, and kitty gao written with ears on the o, a paw over the i and a tail on the y"]]
  },
  {
    title: "Sketch the chosen idea",
    short: "Sketch",
    copy: "Next, a detailed sketch of the chosen design on a grid: what if the “o” in Gao became a cat?",
    layout: "sketch",
    images: [["assets/story/sketch.webp", "Outlined sketch of the kitty gao wordmark on grid paper, with blue cat ears and a curled tail added to the o"]]
  },
  {
    title: "Explore the options",
    short: "Explore",
    copy: "I explored pointed ears, soft ears, a winking face and a single-line cat, and judged all of them both at full size and as a tiny browser-tab icon.",
    layout: "grid4",
    images: [
      ["assets/story/explore-pointy.svg?v=2", "Variation with pointed blue ears"],
      ["assets/story/explore-soft.svg?v=2", "Variation with soft rounded ears"],
      ["assets/story/explore-face.svg?v=2", "Variation with a winking face"],
      ["assets/story/explore-line.svg", "Single-line cat variation with a tail"]
    ]
  },
  {
    title: "Spot the problem",
    short: "Spot the problem",
    copy: "Tall, pointed ears on a small round letter looked like devil horns, not a cat. Wider, shorter ears and a curled tail made it read as a cat.",
    layout: "single",
    images: [["assets/story/explore-pointy.svg?v=2", "The pointed-ear version that looked like devil horns"]]
  },
  {
    title: "Make it one shape",
    short: "One shape",
    copy: "I rebuilt the cat on the “o” separately, so its thick-and-thin strokes match the other letters.",
    layout: "sketch",
    images: [["assets/story/illustrator.webp", "Illustrator mid-edit at 600%: the cat o selected with the Direct Selection tool, anchor points and one curve handle showing, guides at the baseline and x-height, and layers for tail, cat-o and kitty ga"]]
  },
  {
    title: "The final mark",
    short: "Final mark",
    copy: "The finished logo, plus the cat on its own as an icon. Hover over the logo at the top of the page. It moves.",
    layout: "pair",
    images: [["assets/logo.svg", "Final kitty gao wordmark"], ["assets/icon.svg", "Cat icon"]]
  }
];

const storyStage = document.getElementById("story-stage");
const storySteps = document.getElementById("story-steps");
/* Stepper: a row of progress bars with step names. Bars fill up to the current step. */
const stepBtns = [];
const frames = STORY.map((step, i) => {
  const frame = el("div", { class: `story-frame ${step.layout}`, "aria-hidden": "true" },
    step.images.map(([src, alt]) => el("img", { src, alt, loading: "lazy" })));
  storyStage.append(frame);
  const btn = el("button", { type: "button", role: "tab", id: `story-tab-${i + 1}`, "aria-controls": "story-stage" });
  btn.innerHTML = `<span class="st-bar" aria-hidden="true"><i></i></span><span class="st-num">Step ${i + 1}</span><span class="st-title">${step.short}</span>`;
  btn.addEventListener("click", () => showStep(i));
  btn.addEventListener("keydown", (e) => {
    const go = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: STORY.length - 1 }[e.key];
    if (go === undefined) return;
    e.preventDefault();
    const n = (go + STORY.length) % STORY.length;
    showStep(n);
    stepBtns[n].focus();
  });
  stepBtns.push(btn);
  storySteps.append(el("li", { role: "presentation" }, btn));
  return frame;
});
let storyAt = 0;
function showStep(i) {
  storyAt = i;
  frames.forEach((f, n) => {
    f.classList.toggle("active", n === i);
    f.classList.toggle("before", n < i);
    f.setAttribute("aria-hidden", String(n !== i));
  });
  stepBtns.forEach((b, n) => {
    b.dataset.state = n < i ? "completed" : n === i ? "active" : "inactive";
    b.setAttribute("aria-selected", String(n === i));
    b.tabIndex = n === i ? 0 : -1;
  });
  storyStage.setAttribute("aria-labelledby", `story-tab-${i + 1}`);
  const tEl = document.getElementById("story-title-step"), cEl = document.getElementById("story-copy");
  if (tEl.textContent !== STORY[i].title) { tEl.textContent = STORY[i].title; cEl.textContent = STORY[i].copy; fadeSwap(tEl); fadeSwap(cEl); }
}
showStep(0);

/* The six steps stay tucked away until someone asks for them */
const storyPull = document.getElementById("story-pull");
const storyDrawer = document.getElementById("story-drawer");
const storyPreview = document.getElementById("story-preview");
storyPull.addEventListener("click", () => {
  const open = !storyDrawer.classList.contains("open");
  if (open) showStep(0);
  morph(storyPreview, () => storyPreview.classList.toggle("tucked", open), 420);
  morph(storyDrawer, () => storyDrawer.classList.toggle("open", open), 560);
  storyPull.setAttribute("aria-expanded", String(open));
  storyDrawer.setAttribute("aria-hidden", String(!open));
  storyDrawer.inert = !open;
  storyPull.querySelector("span").textContent = open ? "Hide the steps" : "See how I got there";
});

/* A/B test */
const AB_VERDICTS = {
  A: "You picked A.",
  B: "You picked B."
};
document.querySelectorAll(".ab-option").forEach((opt) => {
  opt.addEventListener("click", () => {
    document.querySelectorAll(".ab-option").forEach(o => o.setAttribute("aria-pressed", String(o === opt)));
    document.getElementById("ab-verdict").textContent = AB_VERDICTS[opt.dataset.choice];
    document.getElementById("ab-result").hidden = false;
    document.getElementById("ab-prompt").hidden = true;
  });
});

/* Writing-into-design carousel, with a 中文 / EN toggle */
const track = document.getElementById("carousel-track");
const CAROUSEL = {
  zh: [1, 2, 3, 4, 5, 6, 7].map(i => ({
    src: `assets/carousel/mh-pros-${i}.webp`,
    alt: `Slide ${i} of 7 of a Mandarin post comparing mental health professionals in Ontario`,
    pair: i
  })),
  en: [1, 2, 3, 4, 5, 6, 7].map(i => ({
    src: `assets/carousel/mh-pros-en-${i}.webp?v=2`,
    alt: `Slide ${i} of 7 of the English adaptation: Ontario's 4 mental health professionals explained`,
    pair: i
  }))
};
let lang = "zh";
let slide = 0;
function buildCarousel() {
  track.style.transition = "none";
  track.replaceChildren(...CAROUSEL[lang].map((s, i) =>
    el("img", { src: s.src, alt: s.alt, loading: i === 0 ? "eager" : "lazy", lang: lang === "zh" ? "zh" : "en" })));
  void track.offsetWidth;
  track.style.transition = "";
}
function goSlide(n) {
  const total = CAROUSEL[lang].length;
  slide = (n + total) % total;
  track.style.transform = `translateX(-${slide * 100}%)`;
  document.getElementById("car-count").textContent = `${slide + 1} / ${total}`;
  const single = total < 2;
  document.getElementById("car-prev").disabled = single;
  document.getElementById("car-next").disabled = single;
}
function setLang(next) {
  if (next === lang) return;
  const pair = CAROUSEL[lang][slide].pair;
  lang = next;
  buildCarousel();
  const match = CAROUSEL[lang].findIndex(s => s.pair === pair);
  track.style.transition = "none";
  goSlide(match >= 0 ? match : 0);
  void track.offsetWidth;
  track.style.transition = "";
  document.querySelectorAll(".lang-btn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  const title = document.getElementById("feature-title");
  title.textContent = lang === "zh" ? "一文读懂安省四大心理健康专家区别" : "Explained: Ontario’s 4 Mental Health Professionals";
  title.setAttribute("lang", lang === "zh" ? "zh" : "en");
  document.getElementById("carousel").classList.add("swapping");
  setTimeout(() => document.getElementById("carousel").classList.remove("swapping"), 350);
}
buildCarousel();
goSlide(0);
document.getElementById("car-prev").addEventListener("click", () => goSlide(slide - 1));
document.getElementById("car-next").addEventListener("click", () => goSlide(slide + 1));
document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
let touchX = null;
track.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
track.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) goSlide(slide + (dx < 0 ? 1 : -1));
  touchX = null;
});

/* Scroll progress cat */
const scrollFill = document.getElementById("scroll-fill");
const scrollCat = document.getElementById("scroll-cat");
let lastScrollY = window.scrollY;
let walkTimer;
/* The progress line is a hand-drawn pencil stroke: a slightly wobbly path that draws itself as you read */
const pencilSvg = document.getElementById("pencil"), pencilGuide = document.getElementById("pencil-guide");
let pencilLen = 0;
function drawPencilPath() {
  const W = document.documentElement.clientWidth, H = 8;
  pencilSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  let d = `M 0 ${H / 2}`, y = H / 2;
  for (let x = 18; x <= W + 18; x += 18) { y = Math.min(H - 2, Math.max(2, y + (rnd() - 0.5) * 1.1)); d += ` L ${x} ${y.toFixed(2)}`; }
  scrollFill.setAttribute("d", d); pencilGuide.setAttribute("d", d);
  pencilLen = scrollFill.getTotalLength();
  scrollFill.style.strokeDasharray = pencilLen;
}
drawPencilPath();
window.addEventListener("resize", drawPencilPath);
function updateScrollCat() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  scrollFill.style.strokeDashoffset = pencilLen * (1 - p);
  scrollCat.style.left = `calc(${p * 100}% - ${p * scrollCat.offsetWidth}px)`;
  scrollCat.classList.toggle("back", window.scrollY < lastScrollY); lastScrollY = window.scrollY;
  scrollCat.classList.add("walking");
  clearTimeout(walkTimer);
  walkTimer = setTimeout(() => scrollCat.classList.remove("walking"), 180);
}
window.addEventListener("scroll", updateScrollCat, { passive: true });
window.addEventListener("resize", updateScrollCat);
updateScrollCat();

/* Sketchbook drawer: drag the pieces around, click one to see it up close */
const SKETCHES = [
  { thumb: "assets/art/apple-thumb.webp", full: "assets/art/apple.webp", caption: "Apple, coloured pencil", alt: "Coloured pencil drawing of a red and yellow apple with its stem and a soft shadow" },
  { thumb: "assets/art/pear-thumb.webp", full: "assets/art/pear.webp", caption: "Pear and shadow, coloured pencil", alt: "Coloured pencil drawing of a green pear seen from above, casting a long blue shadow" },
  { thumb: "assets/art/studio-art-thumb.webp", full: "assets/art/studio-art.webp", caption: "Studio Art 1601, ink and wash", alt: "Ink and wash still life of draped fabric, a masked figure, a bouquet, a maple leaf and a Studio Art 1601 sketchbook" },
  { thumb: "assets/art/portrait-thumb.webp", full: "assets/art/portrait.webp", caption: "Portrait, digital", alt: "Digital charcoal-style portrait of a person in a face mask looking to the side" }
];
const board = document.getElementById("sketch-board");
const pull = document.getElementById("drawer-pull");
const sketchbook = document.getElementById("sketchbook");
const SPOTS = [[4, 8, -6], [28, 2, 4], [52, 12, -3], [75, 4, 6]];
let topZ = 10;

const artView = document.getElementById("art-view");
const artImg = document.getElementById("art-view-img");
const artCap = document.getElementById("art-view-cap");
let artAt = 0;
function showArt(i) {
  artAt = (i + SKETCHES.length) % SKETCHES.length;
  const s = SKETCHES[artAt];
  artImg.src = s.full;
  artImg.alt = s.alt;
  artCap.textContent = `${s.caption} (${artAt + 1} of ${SKETCHES.length})`;
}
function openArt(i) {
  showArt(i);
  if (!artView.open) artView.showModal();
}
document.getElementById("art-prev").addEventListener("click", () => showArt(artAt - 1));
document.getElementById("art-next").addEventListener("click", () => showArt(artAt + 1));
function closeArt() {
  if (!artView.open || artView._closing) return;
  if (reduceMotionNow()) { artView.close(); return; }
  artView._closing = true;
  const a = artView.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: "ease-in" });
  a.onfinish = () => { artView._closing = false; artView.close(); };
}
document.getElementById("art-close").addEventListener("click", closeArt);
artView.addEventListener("click", (e) => { if (e.target === artView) closeArt(); });
artView.addEventListener("cancel", (e) => { e.preventDefault(); closeArt(); });
artView.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showArt(artAt - 1);
  if (e.key === "ArrowRight") showArt(artAt + 1);
});

SKETCHES.forEach((s, i) => {
  const [x, y, r] = SPOTS[i % SPOTS.length];
  const card = el("figure", { class: "polaroid", tabindex: "0", role: "button", "aria-label": `${s.caption}. Open larger` }, [
    el("img", { src: s.thumb, alt: "", draggable: "false", loading: "lazy" }),
    el("figcaption", { text: s.caption })
  ]);
  card.style.left = x + "%";
  card.style.top = y + "%";
  card.style.setProperty("--r", r + "deg");
  card.style.setProperty("--d", i * 70 + "ms");
  let start = null;
  let moved = 0;
  card.addEventListener("click", () => { if (isPhone()) openArt(i); });
  card.addEventListener("pointerdown", (e) => {
    if (isPhone()) return;
    card.setPointerCapture(e.pointerId);
    card.style.zIndex = ++topZ;
    card.classList.add("lifted");
    moved = 0;
    start = { x: e.clientX, y: e.clientY, left: card.offsetLeft, top: card.offsetTop };
  });
  card.addEventListener("pointermove", (e) => {
    if (!start) return;
    moved = Math.max(moved, Math.hypot(e.clientX - start.x, e.clientY - start.y));
    const maxX = board.clientWidth - card.offsetWidth;
    const maxY = board.clientHeight - card.offsetHeight;
    card.style.left = Math.min(maxX, Math.max(0, start.left + e.clientX - start.x)) + "px";
    card.style.top = Math.min(maxY, Math.max(0, start.top + e.clientY - start.y)) + "px";
  });
  const drop = (open) => {
    if (start && open && moved < 6) openArt(i);
    start = null;
    card.classList.remove("lifted");
  };
  card.addEventListener("pointerup", () => drop(true));
  card.addEventListener("pointercancel", () => drop(false));
  card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArt(i); } });
  board.append(card);
});
pull.addEventListener("click", () => {
  const open = !sketchbook.classList.contains("open");
  morph(sketchbook, () => sketchbook.classList.toggle("open", open), 520);
  pull.setAttribute("aria-expanded", String(open));
  sketchbook.setAttribute("aria-hidden", String(!open));
  pull.querySelector("span").textContent = open ? "Close my sketchbook" : "Open my sketchbook";
});

/* Experience folder: on phones each role shows its number and title, details on tap */
document.querySelectorAll(".fitem").forEach((item) => {
  const h = item.querySelector("h3");
  const more = el("button", { type: "button", class: "fmore", "aria-expanded": "false", text: "Details" });
  more.addEventListener("click", () => {
    const open = !item.classList.contains("open");
    morph(item, () => item.classList.toggle("open", open), 380);
    more.setAttribute("aria-expanded", String(open));
    more.textContent = open ? "Hide details" : "Details";
  });
  h.after(more);
});

/* Writing samples */
const writing = document.getElementById("writing-grid");
POSTS.forEach((post, i) => {
  const body = el("p", { class: "post-body", text: post.long });
  let brief = false;
  const toggle = el("button", { class: "link-btn", type: "button", "aria-pressed": "false", text: "30-second version" });
  toggle.addEventListener("click", () => {
    brief = !brief;
    morph(body, () => { body.textContent = brief ? post.short : post.long; }, 420);
    fadeSwap(body);
    toggle.textContent = brief ? "Full intro" : "30-second version";
    toggle.setAttribute("aria-pressed", String(brief));
  });
  const card = el("article", { class: "post", style: `--r:${[-1.5, 1.2, -0.8][i % 3]}deg` }, [
    el("span", { class: "tape c" + (i % 2 ? " k" : "") }),
    el("h3", { text: post.title }),
    el("p", { class: "post-meta", text: post.tag }),
    body,
    el("p", { class: "post-brief", text: post.short }),
    el("div", { class: "post-actions" }, [
      toggle,
      el("a", { href: post.url, target: "_blank", rel: "noopener", text: "Read it on Medium ↗", "data-track": "Blog post opened", "data-where": post.title })
    ])
  ]);
  writing.append(card);
});

/* Heading underlines draw with the scroll: the line grows as the heading
   rises from the bottom of the screen toward the middle */
const inkLines = [...document.querySelectorAll(".ink-line")];
/* Pencil scribbles: a wobbly graphite stroke built from the word's size.
   Underlines go across and flick back; cross-outs zigzag over the word. */
const SVGNS = "http://www.w3.org/2000/svg";
function rnd(seed) { let x = seed * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
function smooth(pts) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
function scribble(node, kind, seed) {
  let svg = node.querySelector(":scope > .scribble");
  if (!svg) {
    svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("class", "scribble");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(SVGNS, "path");
    path.setAttribute("filter", "url(#graphite-soft)");
    svg.append(path);
    node.append(svg);
  }
  const W = node.offsetWidth, H = node.offsetHeight, fs = parseFloat(getComputedStyle(node).fontSize);
  if (!W || !H) return;
  const r = rnd(seed), j = (a) => (r() - 0.5) * 2 * a;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  let pts;
  if (kind === "under") {
    const y = H * 0.98, n = 6;
    pts = [];
    for (let i = 0; i <= n; i++) pts.push([-0.04 * W + (1.08 * W * i) / n, y - (i / n) * fs * 0.04 + j(fs * 0.025)]);
    pts.push([W * 0.7, y + fs * 0.07 + j(fs * 0.02)], [W * 0.22, y + fs * 0.1 + j(fs * 0.02)]);
  } else {
    /* scribbled out: tight back-and-forth passes over the middle of the word */
    const m = H * 0.55, a = fs * 0.3;
    pts = [[-0.03 * W, m - a * 0.5], [1.02 * W, m - a * 0.9 + j(a * 0.2)], [0.02 * W, m + a * 0.1 + j(a * 0.2)],
      [0.99 * W, m - a * 0.1 + j(a * 0.2)], [0.04 * W, m + a * 0.8 + j(a * 0.2)], [0.96 * W, m + a * 0.5]];
  }
  const path = svg.firstChild;
  path.setAttribute("filter", kind === "under" ? "url(#graphite-soft)" : "url(#graphite)");
  path.setAttribute("d", smooth(pts));
  path.setAttribute("stroke-width", (fs * (kind === "under" ? 0.08 : 0.085)).toFixed(2));
  const len = path.getTotalLength();
  node._len = len;
  path.style.strokeDasharray = len;
  if (kind === "under") path.style.strokeDashoffset = len * (1 - (node._p || 0));
  else path.style.strokeDashoffset = len;
}
const crossOuts = [...document.querySelectorAll(".wq-labels s")];
function drawScribbles() {
  inkLines.forEach((n, i) => scribble(n, "under", i + 3));
  crossOuts.forEach((n, i) => scribble(n, "cross", i + 11));
  updateInk();
}
function updateInk() {
  const vh = window.innerHeight;
  inkLines.forEach((line) => {
    const top = line.getBoundingClientRect().top;
    const p = reduceMotion.matches ? 1 : Math.min(1, Math.max(0, (vh * 0.92 - top) / (vh * 0.5)));
    line._p = p;
    const path = line.querySelector(".scribble path");
    if (path && line._len) path.style.strokeDashoffset = (line._len * (1 - p)).toFixed(1);
  });
}
drawScribbles();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawScribbles);
let scribT = 0;
window.addEventListener("resize", () => { clearTimeout(scribT); scribT = setTimeout(drawScribbles, 150); });
window.addEventListener("scroll", updateInk, { passive: true });
window.addEventListener("resize", updateInk);
updateInk();

/* Logo story: the page scrolls normally. Scrolling while the pointer is over the
   picture steps through the process instead; at the first or last step the
   scroll passes back to the page so nobody gets stuck. */
const storySection = document.getElementById("logo-story");
let wheelAcc = 0;
let wheelLock = 0;
storyStage.addEventListener("wheel", (e) => {
  const at = storyAt;
  const dir = Math.sign(e.deltaY);
  if (!dir || (dir > 0 && at >= STORY.length - 1) || (dir < 0 && at <= 0)) { wheelAcc = 0; return; }
  e.preventDefault();
  if (Date.now() < wheelLock) return;
  wheelAcc += e.deltaY;
  if (Math.abs(wheelAcc) < 40) return;
  wheelAcc = 0;
  wheelLock = Date.now() + 380;
  showStep(at + dir);
}, { passive: false });
storyStage.addEventListener("mouseleave", () => { wheelAcc = 0; });
/* Phones: swipe the picture left or right to change step */
let swipeX = null, swipeY = null;
storyStage.addEventListener("touchstart", (e) => { swipeX = e.touches[0].clientX; swipeY = e.touches[0].clientY; }, { passive: true });
storyStage.addEventListener("touchend", (e) => {
  if (swipeX === null) return;
  const dx = e.changedTouches[0].clientX - swipeX, dy = e.changedTouches[0].clientY - swipeY;
  swipeX = null;
  if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
  const next = storyAt + (dx < 0 ? 1 : -1);
  if (next >= 0 && next < STORY.length) showStep(next);
}, { passive: true });

/* In-page links skip over the pinned logo story: if the trip would pass through it,
   fade out, jump straight there, and fade back in instead of scrolling every step */
const mainEl = document.getElementById("main");
function headerOffset() {
  const h = document.querySelector(".site-header");
  return h.offsetHeight;
}
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href").slice(1);
    const target = id === "top" ? document.body : document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const from = window.scrollY;
    const to = id === "top" ? 0 : Math.max(0, target.getBoundingClientRect().top + from - headerOffset());
    const sTop = storySection.getBoundingClientRect().top + from;
    const sBottom = sTop + storySection.offsetHeight;
    const lo = Math.min(from, to), hi = Math.max(from, to);
    const crossesStory = storySection.classList.contains("scrolly") && target !== storySection && lo < sBottom && hi > sTop;
    history.pushState(null, "", id === "top" ? location.pathname : `#${id}`);
    if (crossesStory && !reduceMotion.matches) {
      mainEl.classList.add("jumping");
      setTimeout(() => {
        window.scrollTo({ top: to, behavior: "instant" });
        requestAnimationFrame(() => mainEl.classList.remove("jumping"));
      }, 160);
    } else {
      window.scrollTo({ top: to, behavior: crossesStory || reduceMotion.matches ? "instant" : "smooth" });
    }
    if (id === "main") target.focus?.();
  });
});

/* The pill menu slides in once you're past the landing page */
(() => {
  const h = document.querySelector(".site-header");
  const hero = document.getElementById("top");
  const tick = () => {
    const shown = h.classList.toggle("show", hero.getBoundingClientRect().bottom < h.offsetHeight + 40 || h.classList.contains("menu-open"));
    /* While the top bar is tucked away, keep its links out of the Tab order */
    if (!window.matchMedia("(max-width: 820px)").matches) h.inert = !shown; else h.inert = false;
  };
  window.addEventListener("scroll", tick, { passive: true });
  window.addEventListener("resize", tick);
  tick();
})();

/* Highlight the menu item for the section you're reading */
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const navSections = navLinks.map((a) => document.getElementById(a.getAttribute("href").slice(1)));
function updateNav() {
  const line = headerOffset() + window.innerHeight * 0.3;
  let current = -1;
  navSections.forEach((sec, i) => { if (sec && sec.getBoundingClientRect().top <= line) current = i; });
  navLinks.forEach((a, i) => { if (i === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  moveNavMark(current);
}
/* One highlighter mark slides between the menu items. The edge it's heading toward moves first
   and the other edge catches up, so it stretches and swipes like a marker rather than sliding as a block. */
const navList = document.querySelector(".nav");
const navMark = document.createElement("li");
navMark.className = "nav-mark";
navMark.setAttribute("aria-hidden", "true");
navList.prepend(navMark);
let markAt = -2;
function moveNavMark(i, force) {
  if (i === markAt && !force) return;
  const was = markAt;
  markAt = i;
  if (i < 0) { navMark.classList.remove("on"); return; }
  const base = navList.getBoundingClientRect(), r = navLinks[i].getBoundingClientRect();
  const left = r.left - base.left - 7, right = base.right - r.right - 7;
  const goingRight = i > was;
  navMark.style.transitionDelay = goingRight ? "0s, .12s, 0s, 0s" : ".12s, 0s, 0s, 0s";
  if (!navMark.classList.contains("on") || force) navMark.style.transition = "none";
  navMark.style.top = (r.top - base.top + r.height * 0.46).toFixed(1) + "px";
  navMark.style.height = (r.height * 0.54).toFixed(1) + "px";
  navMark.style.right = right.toFixed(1) + "px";
  navMark.style.left = left.toFixed(1) + "px";
  if (navMark.style.transition === "none") { void navMark.offsetWidth; navMark.style.transition = ""; }
  navMark.classList.add("on");
}
window.addEventListener("scroll", updateNav, { passive: true });
window.addEventListener("resize", () => { updateNav(); moveNavMark(markAt, true); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveNavMark(markAt, true));
updateNav();

const showFull = document.getElementById("show-full");
if (showFull) showFull.addEventListener("click", () => {
  document.body.classList.add("full");
  const extras = document.querySelectorAll('[data-flag="full"]:not(#more *)');
  extras.forEach((el) => el.classList.add("just-shown"));
  const url = new URL(location.href); url.searchParams.set("full", ""); 
  history.replaceState(null, "", url.pathname + "?full" + url.hash);
  const first = document.getElementById("abtest");
  window.scrollTo({ top: first.getBoundingClientRect().top + window.scrollY - headerOffset(), behavior: reduceMotion.matches ? "auto" : "smooth" });
  if (typeof updateInk === "function") updateInk();
});

const showShort = document.getElementById("show-short");
if (showShort) showShort.addEventListener("click", () => {
  // Keep the bottom section where it is on screen while the extras disappear above it.
  const more = document.getElementById("more");
  const before = more.getBoundingClientRect().top;
  document.body.classList.remove("full");
  document.querySelectorAll(".just-shown").forEach((el) => el.classList.remove("just-shown"));
  const url = new URL(location.href); url.searchParams.delete("full");
  history.replaceState(null, "", url.pathname + url.search + url.hash);
  const html = document.documentElement, prev = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, more.getBoundingClientRect().top + window.scrollY - before);
  html.style.scrollBehavior = prev;
  if (typeof updateInk === "function") updateInk();
  if (typeof updateNav === "function") updateNav();
  document.getElementById("show-full").focus({ preventScroll: true });
});

/* Experience roles that link to their case study */
document.querySelectorAll(".role-link").forEach((btn) => {
  btn.addEventListener("click", () => openCase(Number(btn.dataset.case)));
});

/* Phones: the menu folds into one button */
const navToggle = document.getElementById("nav-toggle");
const siteHeader = document.querySelector(".site-header");
function setMenu(open) {
  siteHeader.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.querySelector("span").textContent = open ? "Close" : "Menu";
  navToggle.querySelector("svg").innerHTML = open
    ? '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    : '<path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
  if (open) siteHeader.classList.remove("tuck");
}
let lastY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (!isPhone() || siteHeader.classList.contains("menu-open")) { lastY = y; return; }
  if (y > lastY + 8) siteHeader.classList.add("tuck");
  else if (y < lastY - 8) siteHeader.classList.remove("tuck");
  if (Math.abs(y - lastY) > 8) lastY = y;
}, { passive: true });
navToggle.addEventListener("click", () => setMenu(!siteHeader.classList.contains("menu-open")));
document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", (e) => { if (siteHeader.classList.contains("menu-open") && !siteHeader.contains(e.target)) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && siteHeader.classList.contains("menu-open")) { setMenu(false); navToggle.focus(); } });

/* The progress cat only shows while you scroll, so it never sits on top of what you're reading */
let catIdle;
window.addEventListener("scroll", () => {
  scrollCat.classList.add("awake");
  clearTimeout(catIdle);
  catIdle = setTimeout(() => scrollCat.classList.remove("awake"), 900);
}, { passive: true });

/* Over-scrolling past the end shows the footer's colour; past the top, the page's cream */
(() => {
  const root = document.documentElement;
  const sync = () => root.classList.toggle("near-end", window.scrollY > (root.scrollHeight - window.innerHeight) / 2);
  window.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  sync();
})();

/* Once the footer is on screen, the progress line blends into it instead of glowing blue */
(() => {
  const bar = document.querySelector(".scroll-cat");
  const footer = document.querySelector(".site-footer");
  if (!bar || !footer || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(([e]) => bar.classList.toggle("over-footer", e.isIntersecting), { threshold: 0 }).observe(footer);
})();

/* Proof numbers count up the first time they scroll into view */
(() => {
  const nums = [...document.querySelectorAll(".fstat b")];
  if (!nums.length || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const parse = (s) => { const m = s.match(/^(\D*)([\d.]+)(.*)$/); return m ? { pre: m[1], n: parseFloat(m[2]), post: m[3] } : null; };
  const run = (elm) => {
    const p = parse(elm.dataset.final);
    if (!p) return;
    const t0 = performance.now(), dur = 1200;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      elm.textContent = p.pre + Math.round(p.n * e) + p.post;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { io.unobserve(en.target); run(en.target); } });
  }, { threshold: 0.5 });
  nums.forEach((elm) => {
    elm.dataset.final = elm.textContent;
    elm.style.minWidth = elm.getBoundingClientRect().width + "px";
    const r = elm.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return; // already on screen: leave it alone
    const p = parse(elm.textContent);
    if (p) elm.textContent = p.pre + "0" + p.post;
    io.observe(elm);
  });
})();

/* What visitors actually click, sent to Vercel Web Analytics as custom events
   (Vercel dashboard → Analytics → Events). No personal data, just which thing. */
function trackEvent(name, data) {
  try { if (window.va) window.va("event", { name, data }); } catch {}
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a, button");
  if (!a) return;
  const where = a.closest(".doodles") ? "Landing doodles" : a.closest(".site-header") ? "Top menu" : a.closest(".site-footer") ? "Footer" : a.closest("#experience") ? "Experience" : a.closest("#talk") ? "Let’s talk" : "Page";
  if (a.dataset.track) return trackEvent(a.dataset.track, { where: a.dataset.where || where });
  const href = a.getAttribute("href") || "";
  if (href.endsWith(".pdf")) return trackEvent("Resume opened", { where });
  if (href.startsWith("mailto:")) return trackEvent("Email clicked", { where });
  if (href.includes("linkedin.com")) return trackEvent("LinkedIn clicked", { where });
  if (a.classList.contains("doodle")) return trackEvent("Doodle clicked", { doodle: a.textContent.trim() });
  if (a.closest(".nav") && href.startsWith("#")) return trackEvent("Menu clicked", { section: a.textContent.trim() });
  if (a.id === "show-full" || (a.dataset.more && a.tagName === "BUTTON")) return trackEvent("Full portfolio opened", { from: a.dataset.more || "button" });
  if (a.classList.contains("ab-option")) return trackEvent("A/B test answered", { picked: a.dataset.choice });
  if (a.id === "story-pull") return trackEvent("Logo story opened", {});
});

/* Email links: also copy the address, since some computers have no mail app set up */
document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
  a.addEventListener("click", () => {
    const address = a.getAttribute("href").replace(/^mailto:/, "").split("?")[0];
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(address).then(() => {
      let note = document.querySelector(".copied-note");
      if (!note) { note = document.createElement("span"); note.className = "copied-note"; note.setAttribute("role", "status"); document.body.append(note); }
      note.textContent = "Email copied!";
      const r = a.getBoundingClientRect();
      note.style.left = `${Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - 130)}px`;
      note.style.top = `${r.top + window.scrollY - 40}px`;
      note.classList.add("show");
      clearTimeout(note._t);
      note._t = setTimeout(() => note.classList.remove("show"), 1800);
    }).catch(() => {});
  });
});

/* "Hide the explainer": back to the shorter page */
const hideExtra = document.getElementById("hide-extra");
if (hideExtra) hideExtra.addEventListener("click", () => {
  const w = document.getElementById("writing");
  document.body.classList.remove("full");
  const url = new URL(location.href); url.searchParams.delete("full");
  history.replaceState(null, "", url.pathname + url.search + url.hash);
  w.scrollIntoView({ block: "start" });
});

/* The letter line: cross out the old labels one by one, then show the line */
(() => {
  const box = document.getElementById("letter-line");
  if (!box) return;
  const marks = [...box.querySelectorAll(".wq-labels s")];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    marks.forEach((m) => m.classList.add("on"));
    return;
  }
  box.classList.add("anim");
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    marks.forEach((m, i) => setTimeout(() => m.classList.add("on"), 100 + i * 280));
    setTimeout(() => box.classList.add("done"), 100 + marks.length * 280 + 60);
  }, { rootMargin: "-38% 0px -38% 0px", threshold: 0 });
  io.observe(box);
})();

/* Research case study */
(() => {
  const d = document.getElementById("research"), open = document.getElementById("r-open");
  if (!d || !open) return;
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* The card slides out of the folder like a sheet of paper, and tucks back in when closed */
  const fromFolder = () => {
    const b = open.closest(".fitem").getBoundingClientRect(), r = d.getBoundingClientRect();
    const dx = b.left + b.width / 2 - (r.left + r.width / 2), dy = b.top + b.height / 2 - (r.top + r.height / 2);
    const p = "perspective(1400px) ";
    return [
      { transform: p + `translate(${dx}px, ${dy}px) scale(.14) rotate(-9deg) rotateX(55deg)`, opacity: 0 },
      { transform: p + `translate(${dx}px, ${dy - 40}px) scale(.16) rotate(-11deg) rotateX(35deg)`, opacity: 1, offset: .18 },
      { transform: p + `translate(${dx * .55}px, ${dy * .55 - 140}px) scale(.34) rotate(-14deg) rotateX(12deg)`, opacity: 1, offset: .45 },
      { transform: p + "translate(0, -14px) scale(1.02) rotate(1.8deg) rotateX(0deg)", opacity: 1, offset: .8 },
      { transform: p + "translate(0, 0) scale(1) rotate(0deg) rotateX(0deg)", opacity: 1 }
    ];
  };
  const inner = d.querySelector(".r-wrap");
  open.addEventListener("click", () => {
    d.showModal();
    if (!still()) {
      d.classList.add("unfolding");
      d.animate(fromFolder(), { duration: 1000, easing: "cubic-bezier(.3,.7,.25,1)" }).onfinish = () => d.classList.remove("unfolding");
      inner.animate([{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], { duration: 1000, easing: "ease-out" });
    }
    if (typeof trackEvent === "function") trackEvent("Research case opened");
  });
  const shut = () => {
    if (still() || d._closing) { d.close(); return; }
    d._closing = true;
    setTimeout(() => { if (d._closing) { d._closing = false; d.classList.remove("unfolding"); d.close(); } }, 900);
    d.classList.add("unfolding");
    inner.animate([{ opacity: 1 }, { opacity: 0, offset: .3 }, { opacity: 0 }], { duration: 650 });
    const back = fromFolder().reverse().map((k) => ("offset" in k ? { ...k, offset: 1 - k.offset } : k));
    const a = d.animate(back, { duration: 650, easing: "cubic-bezier(.55,0,.75,.3)" });
    a.onfinish = () => { d._closing = false; d.classList.remove("unfolding"); d.close(); };
  };
  d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) shut(); });
  d.addEventListener("cancel", (e) => { e.preventDefault(); shut(); });
})();

/* Phones: folder notes as a swipeable deck of cards */
(() => {
  const front = document.querySelector(".f-front");
  if (!front) return;
  const mq = matchMedia("(max-width: 820px)");
  const cards = [...front.querySelectorAll(".fitem")];
  const n = cards.length;
  const FAN = [[0, 0, 0], [8, 10, 3.5], [-8, 18, -3], [2, 26, 1.5]];
  let top = 0, nav, dots, ro, on = false;
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function place(spread = 0) {
    cards.forEach((c, i) => {
      const depth = (i - top + n) % n;
      c.dataset.depth = depth;
      if (c.classList.contains("dragging")) return;
      const [x, y, r] = FAN[Math.min(depth, 3)];
      const k = depth ? 1 + spread : 1;
      c.style.setProperty("--dx", x * k + "px"); c.style.setProperty("--dy", y + "px"); c.style.setProperty("--rot", r * k + "deg");
      c.setAttribute("aria-hidden", depth ? "true" : "false");
      c.inert = depth !== 0;
    });
    dots && [...dots.children].forEach((d, i) => d.classList.toggle("on", i === top));
    fit();
  }
  function fit() { front.style.setProperty("--deck-h", cards[top].offsetHeight + 34 + 28 + 30 + "px"); }
  function go(dir) {
    const c = cards[top];
    if (reduce()) { top = (top + dir + n) % n; place(); return; }
    c.classList.add("dragging");
    c.style.transition = "transform .32s cubic-bezier(.4,0,1,1), opacity .32s";
    c.style.setProperty("--dx", (dir > 0 ? -1 : 1) * 130 + "%"); c.style.setProperty("--rot", (dir > 0 ? -14 : 14) + "deg");
    c.style.opacity = "0";
    setTimeout(() => {
      c.classList.remove("dragging"); c.style.transition = "none"; c.style.opacity = "";
      top = (top + dir + n) % n; place();
      requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = ""; }));
    }, 300);
  }
  let sx = 0, sy = 0, dx = 0, dragging = false, axis = null, card = null;
  function down(e) {
    card = e.currentTarget; if (card.dataset.depth !== "0" || e.target.closest("button, a")) return;
    sx = e.clientX; sy = e.clientY; dx = 0; axis = null; dragging = true;
  }
  function move(e) {
    if (!dragging) return;
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (!axis) { if (Math.abs(mx) < 8 && Math.abs(my) < 8) return; axis = Math.abs(mx) > Math.abs(my) ? "x" : "y"; if (axis === "x") { card.setPointerCapture(e.pointerId); card.classList.add("dragging"); } }
    if (axis !== "x") return;
    dx = mx;
    card.style.setProperty("--dx", dx + "px"); card.style.setProperty("--rot", dx * 0.06 + "deg");
    place(Math.min(1.4, Math.abs(dx) / 120));          // the cards behind fan out as you drag
  }
  function up() {
    if (!dragging) return; dragging = false;
    if (axis !== "x") return;
    card.classList.remove("dragging");
    if (Math.abs(dx) > 70) go(dx < 0 ? 1 : -1); else place();
  }
  function enable() {
    if (on) return; on = true;
    front.classList.add("deck");
    cards.forEach((c) => { c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up); });
    nav = document.createElement("div"); nav.className = "deck-nav";
    nav.innerHTML = `<button type="button" aria-label="Previous note">←</button><span class="dots" aria-hidden="true">${cards.map(() => "<i></i>").join("")}</span><button type="button" aria-label="Next note">→</button>`;
    dots = nav.querySelector(".dots");
    nav.firstChild.onclick = () => go(-1); nav.lastChild.onclick = () => go(1);
    front.after(nav);
    ro = new ResizeObserver(fit); cards.forEach((c) => ro.observe(c));
    place();
  }
  function disable() {
    if (!on) return; on = false;
    front.classList.remove("deck"); nav.remove(); ro.disconnect();
    cards.forEach((c) => { c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up);
      ["--dx", "--dy", "--rot"].forEach((p) => c.style.removeProperty(p)); c.removeAttribute("data-depth"); c.removeAttribute("aria-hidden"); c.inert = false; });
    front.style.removeProperty("--deck-h");
  }
  const sync = () => (mq.matches ? enable() : disable());
  mq.addEventListener("change", sync); sync();
})();

/* Posters on a string. Laptops: level at both sides, one big U in the middle, each poster on a wooden clip.
   Phones and tablets: the posters stack under the dip in the string; swipe sideways (or use the arrows) to flip through them. */
(() => {
  const wall = document.getElementById("wall");
  if (!wall) return;
  const NS = "http://www.w3.org/2000/svg";
  const mq = matchMedia("(max-width: 980px)");
  const cards = [...wall.querySelectorAll(".wp")];
  const peek = wall.querySelector(".peek");
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "poster-string"); svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(NS, "path"); svg.append(path); wall.prepend(svg);
  const clips = [];
  let lineAt = null;
  const clip = (x, y) => { const c = document.createElement("span"); c.className = "poster-clip"; c.style.left = x - 7 + "px"; c.style.top = y - 16 + "px"; wall.append(c); clips.push(c); };
  const clearClips = () => { clips.splice(0).forEach((c) => c.remove()); };
  const sizeSvg = (W, H) => { svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.width = W + "px"; svg.style.height = H + "px"; };

  /* ---- laptop: one string across all four ---- */
  function drawString() {
    clearClips();
    const W = wall.clientWidth;
    cards.forEach((c) => c.style.translate = "");
    const pts = cards.map((c) => { const s = c.querySelector(".sheet"); return [c.offsetLeft + s.offsetLeft + s.offsetWidth / 2, c.offsetTop + s.offsetTop]; });
    /* one smooth sag from edge to edge, like a real string: highest at the ends, lowest in the middle */
    const top = Math.min(...pts.map((p) => p[1])) - 46, drop = 46, mid = W / 2, half = W / 2 + 60;
    const yAt = (x) => top + drop * (1 - Math.pow((x - mid) / half, 2));
    lineAt = yAt;
    let d = `M -60 ${yAt(-60).toFixed(1)}`;
    for (let x = -50; x <= W + 60; x += 10) d += ` L ${x.toFixed(1)} ${yAt(x).toFixed(1)}`;
    path.setAttribute("d", d); sizeSvg(W, top + drop + 40);
    cards.forEach((c, i) => { const [x, y] = pts[i]; c.style.translate = `0 ${yAt(x) + 14 - y}px`; clip(x, yAt(x) + 14); c._clip = clips[clips.length - 1]; });
    if (peek) { const pr = peek.getBoundingClientRect(); const px = W - pr.width * 0.5 - W * 0.01; peek.style.top = yAt(px) - pr.height + 4 + "px"; peek.style.right = "1%"; }
  }

  /* Hovering a poster: it swings from its clip like paper on a real line, and the clip rocks with it.
     The poster never lifts off the string, so the clip and poster always stay together. */
  /* A soft sway: one small swing out, a smaller one back, then it settles. */
  const SWING = [0, 1, -0.38, 0.12, 0];
  const SWING_AT = [0, 0.3, 0.62, 0.84, 1];
  cards.forEach((c) => {
    c.addEventListener("pointerenter", (e) => {
      if (mode !== "string" || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (c._sway && c._sway.playState === "running") return;      // let a sway finish before starting another
      const r = c.getBoundingClientRect();
      const dir = e.clientX < r.left + r.width / 2 ? 1 : -1;        // pushed from the left, it swings right
      const amp = 1.5 * dir;
      const frames = SWING.map((k, i) => ({ rotate: `${(k * amp).toFixed(2)}deg`, offset: SWING_AT[i], easing: "ease-in-out" }));
      const opts = { duration: 1900 };
      c._sway = c.animate(frames, opts);
      c._clip && c._clip.animate(frames.map((f) => ({ ...f, rotate: `${(parseFloat(f.rotate) * 1.15).toFixed(2)}deg` })), opts);
    });
  });

  /* ---- phones: a stack under the dip ---- */
  let at = 0, nav, dots;
  const FAN = [[0, 0, 0], [16, 6, 4], [-16, 10, -4], [6, 14, 2]];
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function drawDeckString() {
    clearClips();
    const W = wall.clientWidth, top = 26, drop = 34, mid = W / 2, half = W / 2 + 40;
    const yAt = (x) => top + drop * (1 - Math.pow((x - mid) / half, 2));
    lineAt = yAt;
    let d = `M -40 ${yAt(-40).toFixed(1)}`;
    for (let x = -30; x <= W + 40; x += 8) d += ` L ${x.toFixed(1)} ${yAt(x).toFixed(1)}`;
    path.setAttribute("d", d); sizeSvg(W, top + drop + 20);
    wall.style.setProperty("--hang-top", top + drop + 14 + "px");
    clip(mid, top + drop + 14);
    if (peek) { const pr = peek.getBoundingClientRect(); const px = W * 0.92 - pr.width / 2; peek.style.top = yAt(px) - pr.height + 4 + "px"; peek.style.right = "8%"; }
  }
  function place(spread = 0) {
    cards.forEach((c, i) => {
      const depth = (i - at + cards.length) % cards.length;
      c.dataset.depth = depth;
      if (c.classList.contains("dragging")) return;
      const [x, y, r] = FAN[Math.min(depth, 3)];
      const k = depth ? 1 + spread : 1;
      c.style.setProperty("--dx", x * k + "px"); c.style.setProperty("--dy", y + "px"); c.style.setProperty("--rot", r * k + "deg");
      c.tabIndex = depth ? -1 : 0; c.setAttribute("aria-hidden", depth ? "true" : "false");
    });
    dots && [...dots.children].forEach((d, i) => d.classList.toggle("on", i === at));
    fit();
    if (!spread && typeof perch === "function" && loafer) setTimeout(perch, 460);
  }
  function fit() { const h = parseFloat(getComputedStyle(wall).getPropertyValue("--hang-top")) || 90; wall.style.setProperty("--deck-h", cards[at].offsetHeight + h + 30 + "px"); }
  function go(dir) {
    const c = cards[at];
    if (reduce()) { at = (at + dir + cards.length) % cards.length; place(); return; }
    c.classList.add("dragging");
    c.style.transition = "translate .3s cubic-bezier(.4,0,1,1), rotate .3s, opacity .3s";
    c.style.setProperty("--dx", (dir > 0 ? -1 : 1) * 140 + "%"); c.style.setProperty("--rot", (dir > 0 ? -16 : 16) + "deg"); c.style.opacity = "0";
    setTimeout(() => {
      c.classList.remove("dragging"); c.style.transition = "none"; c.style.opacity = "";
      at = (at + dir + cards.length) % cards.length; place();
      requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = ""; }));
    }, 280);
  }
  let sx = 0, sy = 0, dx = 0, axis = null, down = null, moved = false;
  cards.forEach((c) => c.querySelectorAll("img").forEach((im) => { im.draggable = false; }));
  const onDown = (e) => { const c = e.currentTarget; if (c.dataset.depth !== "0") return; down = c; sx = e.clientX; sy = e.clientY; dx = 0; axis = null; moved = false; };
  const onMove = (e) => {
    if (!down) return;
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (!axis) { if (Math.abs(mx) < 8 && Math.abs(my) < 8) return; axis = Math.abs(mx) > Math.abs(my) ? "x" : "y"; if (axis === "x") { down.setPointerCapture(e.pointerId); down.classList.add("dragging"); moved = true; } }
    if (axis !== "x") return;
    dx = mx; down.style.setProperty("--dx", dx + "px"); down.style.setProperty("--rot", dx * 0.05 + "deg");
    place(Math.min(1.4, Math.abs(dx) / 120));
  };
  const onUp = () => { if (!down) return; const c = down; down = null; if (axis !== "x") return; c.classList.remove("dragging"); if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1); else place(); };
  const eatClick = (e) => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } };

  let mode = null;
  function setMode() {
    const m = mq.matches ? "deck" : "string";
    if (m !== mode) {
      mode = m;
      if (m === "deck") {
        wall.classList.remove("strung"); wall.classList.add("hang-deck");
        cards.forEach((c) => { c.style.translate = ""; c.addEventListener("pointerdown", onDown); c.addEventListener("pointermove", onMove); c.addEventListener("pointerup", onUp); c.addEventListener("pointercancel", onUp); c.addEventListener("click", eatClick, true); });
        nav = el("div", { class: "poster-nav" });
        nav.innerHTML = `<button type="button" aria-label="Previous poster">←</button><span class="dots" aria-hidden="true">${cards.map(() => "<i></i>").join("")}</span><button type="button" aria-label="Next poster">→</button>`;
        dots = nav.querySelector(".dots"); nav.firstChild.onclick = () => go(-1); nav.lastChild.onclick = () => go(1);
        wall.after(nav);
      } else {
        wall.classList.remove("hang-deck"); wall.classList.add("strung");
        cards.forEach((c) => { c.removeEventListener("pointerdown", onDown); c.removeEventListener("pointermove", onMove); c.removeEventListener("pointerup", onUp); c.removeEventListener("pointercancel", onUp); c.removeEventListener("click", eatClick, true);
          ["--dx", "--dy", "--rot"].forEach((p) => c.style.removeProperty(p)); c.removeAttribute("data-depth"); c.removeAttribute("aria-hidden"); c.tabIndex = 0; });
        wall.style.removeProperty("--deck-h");
        nav && nav.remove(); nav = dots = null;
      }
    }
    if (mode === "deck") { drawDeckString(); place(); } else drawString();
    perch();
  }
  /* The cat, curled up on the right-hand poster */
  const loafer = document.createElementNS(NS, "svg");
  loafer.setAttribute("class", "loafer"); loafer.setAttribute("viewBox", "0 0 140 180"); loafer.setAttribute("aria-hidden", "true");
  loafer.innerHTML = '<use href="#cat-loaf"/>';
  wall.append(loafer);
  let perchedOn = null;
  /* the cat stays curled up on the string near the right end. It belongs to the string, not to a poster,
     so it stays put when posters are hovered, swiped or opened */
  function perch() {
    if (!lineAt) return;
    const W = wall.clientWidth, cs = getComputedStyle(loafer);
    const w = parseFloat(cs.width) || 92, h = parseFloat(cs.height) || 118;
    const x = mode === "deck" ? W * 0.86 : W - w * 0.55 - W * 0.015;   // where its body sits
    peek && peek.classList.add("away");
    loafer.classList.add("on");
    loafer.style.left = x - w / 2 + "px";
    loafer.style.top = lineAt(x) + 3 - h * (110 / 180) + "px";
  }

  setMode();
  mq.addEventListener("change", setMode);
  addEventListener("resize", () => requestAnimationFrame(setMode));
  addEventListener("load", setMode);
  cards.forEach((c) => c.querySelector("img").addEventListener("load", setMode, { once: true }));
})();
