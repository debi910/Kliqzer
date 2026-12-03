// Kliqzer Tech — site motion.
// Vanilla ports of Motion Primitives ideas (TextEffect, InView, InfiniteSlider, Tilt, Spotlight, Magnetic,
// AnimatedNumber), tuned with Emil Kowalski's rules: transform/opacity/filter only, strong ease-out,
// non-uniform stagger, user-triggered motion where possible, everything paused offscreen, reduced motion respected.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- basics ---------- */
$('#yr').textContent = new Date().getFullYear();
const head = $('.site-head');
addEventListener('scroll', () => head.classList.toggle('scrolled', scrollY > 8), { passive: true });

// Contact form (FormSubmit): come back to this page and show a thank-you line.
const next = $('#form-next');
if (next) next.value = location.href.split(/[?#]/)[0] + '?sent=1#contact';
// Contact form endpoint: the Kliqzer Apps Script web app. Empty = old FormSubmit route.
const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycby_S-UObigk1dutFptLLc1llnh4As-xVbkifhqg7mJ1aQe00Lge0pysKpTa8wliIHU8/exec';
const leadForm = $('#lead-form');
if (leadForm) leadForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = leadForm.querySelector('button[type=submit]');
  const msg = (id, cls, html) => {
    let el = $('#' + id);
    if (!el) { el = document.createElement('p'); el.id = id; el.className = cls; el.hidden = true; el.innerHTML = html; leadForm.appendChild(el); }
    return el;
  };
  const ok = msg('sent', 'sent', "Thanks, your enquiry is in. We'll reply within one business day.");
  const err = msg('send-err', 'sent sent-err', 'The form couldn\'t send just now. <a id="send-mail" href="mailto:kliqzeroutreach@gmail.com">Email your enquiry instead</a>; we\'ve filled it in for you.');
  const mail = err.querySelector('a');
  ok.hidden = true; err.hidden = true;
  const data = Object.fromEntries(new FormData(leadForm));
  if (data._honey) return;
  btn.disabled = true; const label = btn.textContent; btn.textContent = 'Sending…';
  try {
    const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 9000);
    data.page = location.pathname;
    const res = FORM_ENDPOINT
      ? await fetch(FORM_ENDPOINT, { method: 'POST', signal: ctrl.signal, body: JSON.stringify(data) }) // text/plain: no preflight
      : await fetch('https://formsubmit.co/ajax/kliqzeroutreach@gmail.com', {
          method: 'POST', signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
    clearTimeout(t);
    const json = await res.json().catch(() => ({}));
    if (!res.ok || String(json.success) === 'false' || json.ok === false) throw new Error(json.message || res.status);
    leadForm.reset(); ok.hidden = false; ok.scrollIntoView({block:'nearest',behavior:'smooth'});
  } catch (_) {
    const body = `Name: ${data.name}\nEmail: ${data.email}\nBusiness: ${data.business || '-'}\n\n${data.message}`;
    mail.href = 'mailto:kliqzeroutreach@gmail.com?subject=' + encodeURIComponent('Project enquiry from ' + data.name) + '&body=' + encodeURIComponent(body);
    err.hidden = false; err.scrollIntoView({block:'nearest',behavior:'smooth'});
  } finally { btn.disabled = false; btn.textContent = label; }
});
if (new URLSearchParams(location.search).get('sent') === '1') {
  const s = $('#sent'); if (s) s.hidden = false;
}

/* ---------- hero entrance (TextEffect, per word, fade-in-blur) ---------- */
const h1 = $('#hero-title');
const words = h1.textContent.trim().split(/\s+/);
h1.textContent = '';
words.forEach((w, i) => {
  const s = document.createElement('span');
  s.className = 'w'; s.textContent = w; h1.append(s);
  if (i < words.length - 1) h1.append(' ');
});
if (!reduce) {
  let t = 120;
  $$('.w', h1).forEach((el, i) => {
    el.animate(
      [{ opacity: 0, transform: 'translateY(18px)', filter: 'blur(10px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }],
      { duration: 640, delay: t, easing: EASE_OUT, fill: 'both' }
    );
    t += 80 * Math.pow(0.9, i);
  });
  $$('.hero .later').forEach((el, i) => {
    const d = el.classList.contains('kicker') ? 0 : 480 + i * 70;
    el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 520, delay: d, easing: EASE_OUT, fill: 'both' });
  });
}

/* ---------- hero demo: three sites that build themselves in turn ---------- */
const scenes = $$('.scene');
const tabs = $$('.tabs button');
const urlEl = $('#url');
const stage = $('#stage');
const SCENE_MS = 5600;
let current = -1, timers = [], progress = null, paused = false, heroVisible = true;

function clearTimers() { timers.forEach(clearTimeout); timers = []; }

function show(i, { auto = true } = {}) {
  clearTimers();
  if (progress) { progress.cancel(); progress = null; }
  scenes.forEach((s, k) => {
    if (k !== i) s.classList.remove('on', 'built', 'booked');
  });
  tabs.forEach((t, k) => {
    t.setAttribute('aria-selected', String(k === i));
    t.querySelector('i').style.transform = 'scaleX(0)';
  });
  const sc = scenes[i];
  if (current !== i) {
    urlEl.classList.add('swap');
    timers.push(setTimeout(() => { urlEl.textContent = sc.dataset.url; urlEl.classList.remove('swap'); }, 180));
  }
  current = i;
  sc.classList.remove('built', 'booked');
  void sc.offsetWidth;
  sc.classList.add('on');
  if (reduce) { sc.classList.add('built', 'booked'); urlEl.textContent = sc.dataset.url; urlEl.classList.remove('swap'); return; }
  timers.push(setTimeout(() => sc.classList.add('built'), 140));
  timers.push(setTimeout(() => sc.classList.add('booked'), 1300));
  if (!auto) return;
  // The tab's underline is the clock: when it fills, move to the next site.
  progress = tabs[i].querySelector('i').animate(
    [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
    { duration: SCENE_MS, easing: 'linear', fill: 'forwards' }
  );
  if (paused || !heroVisible || document.hidden) progress.pause();
  progress.onfinish = () => show((i + 1) % scenes.length);
}

function syncPlay() {
  if (!progress) return;
  (paused || !heroVisible || document.hidden) ? progress.pause() : progress.play();
}

tabs.forEach((t, k) => t.addEventListener('click', () => show(k, { auto: !reduce })));
if (finePointer) {
  stage.addEventListener('pointerenter', () => { paused = true; syncPlay(); });
  stage.addEventListener('pointerleave', () => { paused = false; syncPlay(); });
}
document.addEventListener('visibilitychange', syncPlay);
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; syncPlay(); }).observe(stage);
setTimeout(() => show(0, { auto: !reduce }), reduce ? 0 : 520);

/* ---------- living faceted background ---------- */
const mesh = $('#mesh');
const hero = $('.hero');
const NS = 'http://www.w3.org/2000/svg';
const PALETTE = ['#EEEBF3', '#E8E3EF', '#E1DAEA', '#D9D0E4', '#CFC4DD', '#C4B6D5', '#ECE8F2'];
let pts = [], tris = [], polys = [];
const rand = (seed) => { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); };

function buildMesh() {
  const W = hero.clientWidth, H = hero.clientHeight;
  mesh.setAttribute('viewBox', `0 0 ${W} ${H}`);
  mesh.innerHTML = '';
  const cell = W < 700 ? 90 : 120;
  const cols = Math.ceil(W / cell) + 1, rows = Math.ceil(H / cell) + 1;
  pts = [];
  for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
    const k = r * 97 + c * 13, edge = r === 0 || c === 0 || r === rows || c === cols;
    pts.push({
      bx: c * cell + (edge ? 0 : (rand(k) - 0.5) * cell * 0.7),
      by: r * cell + (edge ? 0 : (rand(k + 5) - 0.5) * cell * 0.7),
      ph: rand(k + 9) * Math.PI * 2, sp: 0.18 + rand(k + 3) * 0.22, amp: edge ? 0 : 5 + rand(k + 7) * 8,
    });
  }
  tris = []; polys = [];
  const idx = (r, c) => r * (cols + 1) + c;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const a = idx(r, c), b = idx(r, c + 1), d = idx(r + 1, c), e = idx(r + 1, c + 1);
    const pair = rand(r * 31 + c * 7) > 0.5 ? [[a, b, e], [a, e, d]] : [[a, b, d], [b, e, d]];
    pair.forEach((t, j) => {
      const p = document.createElementNS(NS, 'polygon');
      const bias = (c / cols) * 0.55 + (1 - r / rows) * 0.25;
      const i = Math.min(PALETTE.length - 1, Math.floor((rand(r * 53 + c * 17 + j * 3) * 0.6 + bias) * PALETTE.length * 0.85));
      p.setAttribute('fill', PALETTE[i]); p.setAttribute('stroke', PALETTE[i]); p.setAttribute('stroke-width', '0.6');
      mesh.append(p); tris.push(t); polys.push(p);
    });
  }
  draw(0);
}
function draw(time) {
  const s = time / 1000;
  const pos = pts.map(p => [p.bx + Math.sin(s * p.sp + p.ph) * p.amp, p.by + Math.cos(s * p.sp * 0.8 + p.ph) * p.amp]);
  for (let i = 0; i < tris.length; i++) {
    const [a, b, c] = tris[i];
    polys[i].setAttribute('points', `${pos[a][0].toFixed(1)},${pos[a][1].toFixed(1)} ${pos[b][0].toFixed(1)},${pos[b][1].toFixed(1)} ${pos[c][0].toFixed(1)},${pos[c][1].toFixed(1)}`);
  }
}
buildMesh();
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(buildMesh, 150); });
if (!reduce) {
  let visible = true, last = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
  const loop = (t) => { if (visible && !document.hidden && t - last > 33) { draw(t); last = t; } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}

/* ---------- InView: service illustrations only animate while on screen ---------- */
if (!reduce) {
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('play', e.isIntersecting)), { threshold: 0.25 });
  $$('.svc').forEach(el => io.observe(el));
}

/* ---------- AnimatedNumber: count up once when the strip appears ---------- */
const nums = $$('[data-count]');
const fmt = (n, el) => (el.hasAttribute('data-plain') ? String(n) : n.toLocaleString('en')) + (el.dataset.suffix || '');
if (!reduce) {
  nums.forEach(el => { el.textContent = fmt(el.hasAttribute('data-plain') ? Number(el.dataset.count) - 15 : 0, el); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, to = Number(el.dataset.count), from = el.hasAttribute('data-plain') ? to - 15 : 0;
    const start = performance.now(), dur = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(Math.round(from + (to - from) * eased), el);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  nums.forEach(el => io.observe(el));
}

/* ---------- process line fills when it scrolls into view ---------- */
const steps = $('#steps');
if (reduce) steps.classList.add('go');
else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { steps.classList.add('go'); o.disconnect(); } }, { threshold: 0.5 }).observe(steps);

/* ---------- springs for pointer-following effects ---------- */
function spring({ stiffness = 170, damping = 26, mass = 1 } = {}, onUpdate) {
  let x = 0, v = 0, target = 0, raf = 0, prev = 0;
  const step = (t) => {
    const dt = Math.min(0.032, (t - prev) / 1000 || 0.016); prev = t;
    v += ((-stiffness * (x - target) - damping * v) / mass) * dt; x += v * dt;
    onUpdate(x);
    if (Math.abs(v) > 0.01 || Math.abs(x - target) > 0.01) raf = requestAnimationFrame(step);
    else { x = target; v = 0; onUpdate(x); raf = 0; }
  };
  return {
    set(val) { target = val; if (!raf) { prev = performance.now(); raf = requestAnimationFrame(step); } },
    jump(val) { x = target = val; v = 0; onUpdate(x); },
  };
}

if (finePointer && !reduce) {
  /* Tilt (Motion Primitives): work screenshots lean toward the cursor. */
  $$('.tilt').forEach(el => {
    let rx = 0, ry = 0;
    const apply = () => { el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`; };
    const X = spring({ stiffness: 160, damping: 20 }, v => { rx = v; apply(); });
    const Y = spring({ stiffness: 160, damping: 20 }, v => { ry = v; apply(); });
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      X.set(-py * 6); Y.set(px * 8);
    });
    el.addEventListener('pointerleave', () => { X.set(0); Y.set(0); });
  });

  /* Spotlight (Motion Primitives): soft glow follows the cursor in the contact panel. */
  const panel = $('#contact-panel'), spot = panel.querySelector('.spot');
  const R = 210; let sx = 0, sy = 0, entered = false;
  const applyS = () => { spot.style.transform = `translate3d(${sx - R}px, ${sy - R}px, 0)`; };
  const SX = spring({ stiffness: 120, damping: 22 }, v => { sx = v; applyS(); });
  const SY = spring({ stiffness: 120, damping: 22 }, v => { sy = v; applyS(); });
  panel.addEventListener('pointermove', e => {
    const r = panel.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (!entered) { SX.jump(x); SY.jump(y); entered = true; } else { SX.set(x); SY.set(y); }
    panel.classList.add('lit');
  });
  panel.addEventListener('pointerleave', () => { panel.classList.remove('lit'); entered = false; });

  /* Magnetic (Motion Primitives): the send button leans toward the cursor. */
  $$('.magnetic').forEach(el => {
    const range = 110, intensity = 0.35; let mx = 0, my = 0;
    const apply = () => { el.style.transform = `translate3d(${mx}px, ${my}px, 0)`; };
    const cfg = { stiffness: 160, damping: 16, mass: 0.8 };
    const X = spring(cfg, v => { mx = v; apply(); }), Y = spring(cfg, v => { my = v; apply(); });
    addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left - mx + r.width / 2), dy = e.clientY - (r.top - my + r.height / 2);
      const dist = Math.hypot(dx, dy);
      if (dist < range) { const k = 1 - dist / range; X.set(dx * intensity * k); Y.set(dy * intensity * k); }
      else { X.set(0); Y.set(0); }
    }, { passive: true });
  });
}
