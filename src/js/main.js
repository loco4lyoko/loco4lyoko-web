(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const col = getComputedStyle(root).getPropertyValue("--c").trim() || "#3df0ff";
  const rgb = (h) => { h = h.replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)).join(","); };
  const C = rgb(col.length === 7 ? col : "#3df0ff");

  /* ---------- Transición de cubos (virtualización) ---------- */
  const cv = $("#cubes"), cx = cv.getContext("2d");
  let W, H, S = 56, cells = [];
  function build() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    const cols = Math.ceil(W / S), rows = Math.ceil(H / S); cells = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const d = Math.hypot(x - cols / 2, y - rows / 2) / Math.hypot(cols / 2, rows / 2);
      cells.push({ x: x * S, y: y * S, d: d * 0.55 + Math.random() * 0.45 });
    }
  }
  function paint(a) {
    cx.clearRect(0, 0, W, H);
    for (const c of cells) {
      const p = a(c); if (p <= 0) continue;
      const s = S * (0.55 + 0.45 * p), o = (S - s) / 2;
      cx.fillStyle = `rgba(6,34,68,${0.97 * Math.min(1, p * 1.4)})`;
      cx.fillRect(c.x + o, c.y + o, s, s);
      cx.strokeStyle = `rgba(61,240,255,${0.35 + 0.5 * (1 - p)})`; cx.lineWidth = 1.5;
      cx.strokeRect(c.x + o + .5, c.y + o + .5, s - 1, s - 1);
      if (p < 1) { cx.fillStyle = `rgba(160,245,255,${0.5 * (1 - p)})`; cx.fillRect(c.x + o, c.y + o, s, s); }
    }
  }
  const clamp = (v) => Math.max(0, Math.min(1, v));
  function run(mode, dur, done) {
    if (reduce) { cx.clearRect(0, 0, W, H); done && done(); return; }
    const t0 = performance.now();
    (function f(now) {
      const t = (now - t0) / dur;
      paint((c) => { const p = clamp((t * 1.7 - c.d) / 0.7); return mode === "cover" ? p : 1 - p; });
      if (t < 1.75) requestAnimationFrame(f);
      else { if (mode === "reveal") cx.clearRect(0, 0, W, H); done && done(); }
    })(t0);
  }
  build(); addEventListener("resize", build);
  addEventListener("pageshow", (e) => { if (e.persisted) cx.clearRect(0, 0, W, H); });

  /* ---------- Intro ---------- */
  const veil = $("#veil"), intro = $("#intro"), log = $("#intro-log");
  const first = root.classList.contains("first") && !reduce;
  let started = false;
  function startPage() {
    if (started) return; started = true;
    initObservers();
  }
  function enter() {
    paint(() => 1); veil.remove();
    run("reveal", 1100); startPage();
  }
  if (!first) enter();
  else {
    veil.remove();
    const lines = [
      "> LOCO4LYOKO // SUPERCOMPUTADOR ACTIVO",
      "> CONEXIÓN CON LA COMUNIDAD ........ OK",
      "> TRANSFERENCIA",
      "> ESCANEO",
      "> VIRTUALIZACIÓN",
    ];
    let li = 0, ci = 0, dead = false, buf = "";
    function finish() {
      if (dead) return; dead = true;
      try { sessionStorage.setItem("lyoko-intro", "1"); } catch (e) {}
      run("cover", 650, () => { intro.style.display = "none"; root.classList.remove("first"); run("reveal", 1200); startPage(); });
    }
    (function type() {
      if (dead) return;
      if (li >= lines.length) return setTimeout(finish, 650);
      buf += lines[li][ci++]; log.textContent = buf;
      if (ci >= lines[li].length) { buf += "\n"; li++; ci = 0; setTimeout(type, 260); } else setTimeout(type, 20);
    })();
    $("#intro-skip").addEventListener("click", finish);
    addEventListener("keydown", finish, { once: true });
  }

  /* ---------- Muro de datos (fondo) ---------- */
  const wl = $("#wall"), wx = wl.getContext("2d"); let panels = [];
  function wbuild() {
    wl.width = innerWidth; wl.height = innerHeight; panels = [];
    const n = Math.round(innerWidth * innerHeight / 38000);
    for (let i = 0; i < n; i++) panels.push({ x: Math.random() * wl.width, y: Math.random() * wl.height, w: 50 + Math.random() * 90, h: 40 + Math.random() * 70, ph: Math.random() * 6.28, sp: .4 + Math.random() * 1.2, ln: 3 + (Math.random() * 4 | 0) });
  }
  wbuild(); addEventListener("resize", wbuild);
  function wdraw(t) {
    wx.clearRect(0, 0, wl.width, wl.height);
    for (const p of panels) {
      const a = Math.max(0, Math.sin(t / 1000 * p.sp + p.ph)) * .5 + .04;
      wx.strokeStyle = `rgba(${C},${a})`; wx.lineWidth = 1; wx.strokeRect(p.x, p.y, p.w, p.h);
      wx.fillStyle = `rgba(${C},${a * .25})`; wx.fillRect(p.x, p.y, p.w, p.h);
      for (let k = 0; k < p.ln; k++) { wx.fillStyle = `rgba(${C},${a * .8})`; wx.fillRect(p.x + 6, p.y + 8 + k * 9, (p.w - 12) * (.4 + ((k * 37 + p.ph * 10) % 6) / 10), 2); }
    }
    if (!reduce) requestAnimationFrame(wdraw);
  }
  requestAnimationFrame(wdraw);

  /* ---------- Cursor, parallax, progreso ---------- */
  const ret = $("#reticle"); let mx = 0, my = 0, rx = 0, ry = 0, px = 0, py = 0, tx = 0, ty = 0;
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    tx = e.clientX; ty = e.clientY; mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2;
    ret.classList.add("on"); ret.classList.toggle("hot", !!e.target.closest("a,button,.card"));
  });
  const deps = $$("[data-depth]");
  (function loop() {
    rx += (tx - rx) * .22; ry += (ty - ry) * .22; ret.style.transform = `translate(${rx}px,${ry}px)`;
    px += (mx - px) * .06; py += (my - py) * .06;
    if (!reduce) for (const el of deps) { const d = +el.dataset.depth; el.style.translate = `${px * d}px ${py * d * .6}px`; }
    requestAnimationFrame(loop);
  })();
  const bar = $(".progress i");
  const prog = () => { const h = document.documentElement; bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + "%"; };
  addEventListener("scroll", prog, { passive: true }); prog();

  /* ---------- Decodificación de texto ---------- */
  const glyphs = "01ABCDEF▓░#<>/\\$%";
  function decode(el) {
    const fin = el.dataset.final || (el.dataset.final = el.textContent); let f = 0;
    if (reduce) return;
    const id = setInterval(() => {
      const k = f / 2.2; let out = "";
      for (let i = 0; i < fin.length; i++) out += (fin[i] === " " || i < k) ? fin[i] : glyphs[Math.random() * glyphs.length | 0];
      el.textContent = out; if (++f > fin.length * 2.2 + 2) { clearInterval(id); el.textContent = fin; }
    }, 34);
  }

  /* ---------- Revelado al hacer scroll + inclinación ---------- */
  function initObservers() {
    const io = new IntersectionObserver((es) => {
      let n = 0;
      es.filter((e) => e.isIntersecting).forEach((e) => {
        const el = e.target; io.unobserve(el);
        if (el.dataset.decode !== undefined) decode(el);
        if (el.classList.contains("rv")) {
          el.style.transitionDelay = (n++ * 90) + "ms"; el.classList.add("in");
          setTimeout(() => (el.style.transitionDelay = ""), 1400);
        }
      });
    }, { threshold: .12 });
    $$("[data-decode],.rv").forEach((el) => io.observe(el));
  }
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg"); c.style.setProperty("--ry", (x * 9).toFixed(2) + "deg");
  });
  document.addEventListener("pointerout", (e) => { const c = e.target.closest && e.target.closest(".card"); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); } });

  /* ---------- Cambio de página con virtualización ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a"); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || a.target === "_blank" || a.hasAttribute("download") || "nofx" in a.dataset) return;
    if (u.pathname === location.pathname && u.hash) return;
    if (u.pathname === location.pathname && !u.hash) return;
    e.preventDefault(); run("cover", 650, () => (location.href = u.href));
  });
})();
