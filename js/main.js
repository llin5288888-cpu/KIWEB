/* =========================================================================
   Die KI-Revolution — Interaktion, Animationen & Diagramme
   ========================================================================= */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = "http://www.w3.org/2000/svg";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

  /* ------------------------------------------------ Theme toggle ------- */
  const root = document.documentElement;
  const themeBtn = $("#themeBtn");
  const saved = localStorage.getItem("ki-theme");
  if (saved) root.setAttribute("data-theme", saved);
  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ki-theme", next);
  });

  /* ------------------------------------------------ Scroll progress ---- */
  const nav = $("#nav"), progress = $("#progress");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (scrollY / h) * 100 + "%";
    nav.classList.toggle("scrolled", scrollY > 24);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------ Reveal on scroll --- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ------------------------------------------------ Fire-once helper --- */
  const once = (el, cb, opts = { threshold: 0.4 }) => {
    const o = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { cb(); o.disconnect(); } });
    }, opts);
    o.observe(el);
  };

  /* ------------------------------------------------ Animated counters -- */
  $$(".num[data-count]").forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    once(el, () => {
      if (reduce) { el.textContent = target + suffix; return; }
      const dur = 1400, t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * e) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  });

  /* ------------------------------------------------ Timeline fill ------ */
  const tlFill = $("#tlFill"), timeline = $("#timeline");
  if (timeline) once(timeline, () => {
    const vertical = matchMedia("(max-width: 720px)").matches;
    requestAnimationFrame(() => { tlFill.style[vertical ? "height" : "width"] = "100%"; });
  });

  /* ------------------------------------------------ 3R radial ---------- */
  const radialVal = $("#radialVal"), radialNum = $("#radialNum");
  if (radialVal) {
    const r = 74, C = 2 * Math.PI * r, pct = 90;
    radialVal.style.strokeDasharray = C;
    radialVal.style.strokeDashoffset = C;
    once($("#radial3R"), () => {
      requestAnimationFrame(() => { radialVal.style.strokeDashoffset = C * (1 - pct / 100); });
      if (reduce) { radialNum.textContent = pct + "%"; return; }
      const t0 = performance.now(), dur = 1600;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        radialNum.textContent = Math.round(pct * e) + "%";
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ------------------------------------------------ Tooltip ------------ */
  const tip = $("#tip");
  const showTip = (html, x, y) => { tip.innerHTML = html; tip.style.left = x + "px"; tip.style.top = y + "px"; tip.style.opacity = "1"; };
  const hideTip = () => { tip.style.opacity = "0"; };

  const el = (name, attrs = {}, parent) => {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  /* ------------------------------------------------ Horizontal bar chart */
  // data: [{cat, val, unit, color, note}]
  function barChart(mount, data, { max, fmt = (v) => v }) {
    if (!mount) return;
    const W = 560, rowH = 66, padL = 12, padR = 24, padT = 8;
    const H = padT + data.length * rowH + 8;
    const barX = padL, barW = W - padL - padR;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, mount);

    data.forEach((d, i) => {
      const y = padT + i * rowH;
      // category label
      const cat = el("text", { x: barX, y: y + 14, class: "bar-cat" }, svg);
      cat.textContent = d.cat;
      // track
      el("rect", { x: barX, y: y + 24, width: barW, height: 18, rx: 9, fill: "var(--surface-2)" }, svg);
      // value bar (animated)
      const w = (d.val / max) * barW;
      const bar = el("rect", { x: barX, y: y + 24, width: 0, height: 18, rx: 9, fill: d.color }, svg);
      bar.style.filter = "drop-shadow(0 0 8px " + d.glow + ")";
      // value label
      const vlab = el("text", { x: barX + 4, y: y + 58, class: "bar-val", "font-size": 15, opacity: 0 }, svg);
      vlab.textContent = fmt(d.val) + (d.unit || "");
      // interaction
      const hit = el("rect", { x: barX, y: y + 20, width: barW, height: 26, fill: "transparent" }, svg);
      hit.style.cursor = "pointer";
      hit.addEventListener("mousemove", (ev) => showTip(`<strong>${d.cat}</strong> — ${fmt(d.val)}${d.unit || ""}${d.note ? "<br>" + d.note : ""}`, ev.clientX, ev.clientY));
      hit.addEventListener("mouseleave", hideTip);
      // animate
      once(mount, () => {
        if (reduce) { bar.setAttribute("width", w); vlab.setAttribute("opacity", 1); return; }
        bar.animate([{ width: 0 }, { width: w }], { duration: 1100, delay: i * 140, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" });
        setTimeout(() => { bar.setAttribute("width", w); vlab.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "forwards" }); vlab.setAttribute("opacity", 1); }, i * 140 + 700);
      });
    });
  }

  barChart($("#chartDrug"), [
    { cat: "Klassische Entwicklung", val: 54, unit: " Monate", color: "var(--series-old)", glow: "rgba(91,107,134,.5)", note: "≈ 4,5 Jahre bis zum Kandidaten" },
    { cat: "Mit KI (Insilico Medicine)", val: 18, unit: " Monate", color: "var(--series-ai)", glow: "var(--accent-glow)", note: "≈ 1,5 Jahre — real gemessen" },
  ], { max: 54 });

  /* ------------------------------------------------ Log comparison chart */
  function logBars(mount, data) {
    if (!mount) return;
    const W = 560, H = 190, padL = 12, padR = 20, padT = 10, padB = 34;
    const barW = W - padL - padR;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, mount);
    const logMax = Math.log10(data[0].val);
    const logMin = 4; // 10^4 baseline for scale
    data.forEach((d, i) => {
      const y = padT + i * 72;
      const frac = (Math.log10(d.val) - logMin) / (logMax - logMin);
      const w = Math.max(0.06, frac) * barW;
      const cat = el("text", { x: padL, y: y + 14, class: "bar-cat" }, svg);
      cat.textContent = d.cat;
      el("rect", { x: padL, y: y + 24, width: barW, height: 20, rx: 10, fill: "var(--surface-2)" }, svg);
      const bar = el("rect", { x: padL, y: y + 24, width: 0, height: 20, rx: 10, fill: d.color }, svg);
      bar.style.filter = "drop-shadow(0 0 9px " + d.glow + ")";
      const vlab = el("text", { x: padL + 6, y: y + 39, "font-size": 13, fill: "#02121a", "font-family": "var(--font-mono)", "font-weight": 600, opacity: 0 }, svg);
      vlab.textContent = d.label;
      const hit = el("rect", { x: padL, y: y + 22, width: barW, height: 26, fill: "transparent" }, svg);
      hit.style.cursor = "pointer";
      hit.addEventListener("mousemove", (ev) => showTip(`<strong>${d.cat}</strong><br>${d.tip}`, ev.clientX, ev.clientY));
      hit.addEventListener("mouseleave", hideTip);
      once(mount, () => {
        if (reduce) { bar.setAttribute("width", w); vlab.setAttribute("opacity", 1); return; }
        bar.animate([{ width: 0 }, { width: w }], { duration: 1300, delay: i * 200, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" });
        setTimeout(() => { bar.setAttribute("width", w); vlab.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "forwards" }); vlab.setAttribute("opacity", 1); }, i * 200 + 800);
      });
    });
    // axis note
    const ax = el("text", { x: padL, y: H - 8, class: "axis-lbl" }, svg);
    ax.textContent = "logarithmische Skala — jeder Schritt = ×10";
  }

  logBars($("#chartFold"), [
    { cat: "AlphaFold-Vorhersagen (2022)", val: 200000000, label: "≈ 200.000.000", color: "var(--series-ai)", glow: "var(--accent-glow)", tip: "≈ 200 Mio. Strukturen — nahezu alle bekannten Proteine" },
    { cat: "Experimentell bestimmt (PDB, seit 1971)", val: 200000, label: "≈ 200.000", color: "var(--series-old)", glow: "rgba(91,107,134,.5)", tip: "über 50 Jahre Laborarbeit" },
  ]);

  /* ------------------------------------------------ Hero neural net ---- */
  const net = $("#heroNet");
  if (net && !reduce) {
    const W = 1200, H = 800;
    net.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const N = window.innerWidth < 700 ? 26 : 46;
    const nodes = Array.from({ length: N }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      r: 1.4 + Math.random() * 2.2,
    }));
    const gLines = el("g", { stroke: "var(--accent)", "stroke-width": 0.6 }, net);
    const gNodes = el("g", { fill: "var(--accent)" }, net);
    const lineEls = [];
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++)
        lineEls.push({ a: i, b: j, el: el("line", { opacity: 0 }, gLines) });
    const nodeEls = nodes.map((n) => el("circle", { r: n.r, fill: "var(--accent)", opacity: 0.85 }, gNodes));
    const LINK = 190;
    let raf;
    const tick = () => {
      for (let i = 0; i < N; i++) {
        const n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        nodeEls[i].setAttribute("cx", n.x);
        nodeEls[i].setAttribute("cy", n.y);
      }
      for (const L of lineEls) {
        const a = nodes[L.a], b = nodes[L.b];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          L.el.setAttribute("x1", a.x); L.el.setAttribute("y1", a.y);
          L.el.setAttribute("x2", b.x); L.el.setAttribute("y2", b.y);
          L.el.setAttribute("opacity", (1 - d / LINK) * 0.5);
        } else L.el.setAttribute("opacity", 0);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    // pause when hero off-screen
    new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { if (!raf) tick(); } else { cancelAnimationFrame(raf); raf = null; } });
    }).observe(net);
  }

  /* ------------------------------------------------ Active nav link ---- */
  const secs = $$("main section, header.hero");
  const links = new Map($$(".nav-links a").map((a) => [a.getAttribute("href").slice(1), a]));
  new IntersectionObserver((es) => {
    es.forEach((e) => {
      const l = links.get(e.target.id);
      if (l && e.isIntersecting) {
        links.forEach((a) => a.style.color = "");
        l.style.color = "var(--accent)";
      }
    });
  }, { threshold: 0.5 }).observe && secs.forEach((s) => {
    new IntersectionObserver((es) => es.forEach((e) => {
      const l = links.get(e.target.id);
      if (l && e.isIntersecting) { links.forEach((a) => a.style.color = ""); l.style.color = "var(--accent)"; }
    }), { threshold: 0.5 }).observe(s);
  });
})();
