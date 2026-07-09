/* ============================================================
   APP.JS — rendering logic. You rarely need to touch this.
   All content lives in data.js.
   ============================================================ */

/* ---------- text bindings ---------- */
document.getElementById("nav-name").textContent = SITE.name;
document.getElementById("footer-name").textContent =
  "© " + new Date().getFullYear() + " " + SITE.name;
document.getElementById("hero-role").textContent = SITE.role;
document.getElementById("hero-headline").textContent = SITE.heroHeadline;
document.getElementById("hero-sub").textContent = SITE.heroSub;
document.getElementById("hero-location").textContent = SITE.location;
document.title = SITE.name + " — " + SITE.role;

/* ---------- metrics ---------- */
const metricsGrid = document.getElementById("metrics-grid");
METRICS.forEach((m) => {
  const el = document.createElement("div");
  el.className = "metric";
  el.innerHTML =
    '<div class="metric-value"><span class="num" data-target="' + m.value +
    '" data-decimals="' + (m.decimals || 0) + '">0</span><span class="suffix">' +
    m.suffix + "</span></div>" +
    '<div class="metric-label">' + m.label + "</div>" +
    '<div class="metric-note">' + m.note + "</div>";
  metricsGrid.appendChild(el);
});

/* ---------- case studies ---------- */
const casesEl = document.getElementById("cases");
CASE_STUDIES.forEach((c) => {
  const el = document.createElement("article");
  el.className = "case reveal";
  el.innerHTML =
    '<div><div class="case-tag">' + c.tag + '</div>' +
    '<h3 class="case-title">' + c.title + "</h3></div>" +
    '<div class="case-body">' +
    row("Problem", c.problem) +
    row("Build", c.work) +
    row("Outcome", c.outcome, true) +
    "</div>";
  casesEl.appendChild(el);
});
function row(key, text, outcome) {
  return (
    '<div class="case-row' + (outcome ? " case-row--outcome" : "") + '">' +
    '<div class="case-key">' + key + '</div><p>' + text + "</p></div>"
  );
}

/* ---------- experience ---------- */
const timelineEl = document.getElementById("timeline");
EXPERIENCE.forEach((j) => {
  const el = document.createElement("div");
  el.className = "job reveal";
  el.innerHTML =
    '<div class="job-period">' + j.period + "</div>" +
    "<div>" +
    '<div class="job-role">' + j.role + "</div>" +
    '<div class="job-company">' + j.company + "</div>" +
    "<ul>" + j.points.map((p) => "<li>" + p + "</li>").join("") + "</ul>" +
    "</div>";
  timelineEl.appendChild(el);
});

/* ---------- capabilities ---------- */
const pillarsEl = document.getElementById("pillars");
CAPABILITIES.forEach((p) => {
  const el = document.createElement("div");
  el.className = "pillar reveal";
  el.innerHTML =
    "<h3>" + p.title + "</h3><ul>" +
    p.items.map((i) => "<li>" + i + "</li>").join("") + "</ul>";
  pillarsEl.appendChild(el);
});

/* ---------- contact ---------- */
document.getElementById("contact-actions").innerHTML =
  '<a class="btn btn-primary" href="mailto:' + SITE.email + '">' + SITE.email + "</a>" +
  '<a class="btn btn-ghost" href="' + SITE.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' +
  '<a class="btn btn-ghost" href="' + SITE.github + '" target="_blank" rel="noopener">GitHub</a>';

/* ---------- journey diagram (hero signature) ----------
   A stylised lifecycle canvas: entry → segment split → channels
   → conversion, drawn with hairlines. One accent dot travels
   the main path on loop. */
(function drawJourney() {
  const svg = document.getElementById("journey-svg");
  const NS = "http://www.w3.org/2000/svg";

  // main path: sign-up → KYC → deposit → retained (orthogonal, right side)
  const mainPath =
    "M 660 90 H 840 V 190 H 980 V 300 H 860 V 410 H 1080";
  const branch1 = "M 840 190 H 1120 V 90";      // email branch
  const branch2 = "M 980 300 H 1150 V 410";      // push branch

  const nodes = [
    { x: 660, y: 90,  label: "SIGN-UP",  accent: false },
    { x: 840, y: 190, label: "SEGMENT",  accent: false },
    { x: 980, y: 300, label: "KYC",      accent: true  },
    { x: 860, y: 410, label: "DEPOSIT",  accent: false },
    { x: 1080, y: 410, label: "RETAINED", accent: true },
    { x: 1120, y: 90,  label: "EMAIL",    accent: false },
    { x: 1150, y: 410, label: "PUSH",     accent: false },
  ];

  [mainPath, branch1, branch2].forEach((d) => {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    p.setAttribute("class", "j-line");
    svg.appendChild(p);
  });

  nodes.forEach((n) => {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", n.x);
    c.setAttribute("cy", n.y);
    c.setAttribute("r", 7);
    c.setAttribute("class", "j-node" + (n.accent ? " j-node--accent" : ""));
    svg.appendChild(c);

    const t = document.createElementNS(NS, "text");
    t.setAttribute("x", n.x + 14);
    t.setAttribute("y", n.y + 4);
    t.setAttribute("class", "j-label");
    t.textContent = n.label;
    svg.appendChild(t);
  });

  // travelling dot along the main path (references the path via <mpath>)
  const pathForDot = document.createElementNS(NS, "path");
  pathForDot.setAttribute("id", "j-main-path");
  pathForDot.setAttribute("d", mainPath);
  pathForDot.setAttribute("fill", "none");
  svg.appendChild(pathForDot);

  const dot = document.createElementNS(NS, "circle");
  dot.setAttribute("r", 4.5);
  dot.setAttribute("class", "j-dot");
  const anim = document.createElementNS(NS, "animateMotion");
  anim.setAttribute("dur", "9s");
  anim.setAttribute("repeatCount", "indefinite");
  const mpath = document.createElementNS(NS, "mpath");
  mpath.setAttribute("href", "#j-main-path");
  mpath.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#j-main-path");
  anim.appendChild(mpath);
  dot.appendChild(anim);
  svg.appendChild(dot);
})();

/* ---------- scroll reveal ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- metric counters ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      counterObserver.unobserve(e.target);
      const target = parseFloat(e.target.dataset.target);
      const decimals = parseInt(e.target.dataset.decimals, 10);
      if (reduceMotion) {
        e.target.textContent = target.toFixed(decimals);
        return;
      }
      const start = performance.now();
      const dur = 1200;
      (function tick(now) {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        e.target.textContent = (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
      })(start);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".num").forEach((el) => counterObserver.observe(el));
