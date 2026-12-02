// Kliqzer Tech — site motion.
// Effects are vanilla ports of Motion Primitives (TextEffect "fade-in-blur", Spotlight, Magnetic),
// tuned with Emil Kowalski's rules: transform/opacity/filter only, strong ease-out, non-uniform stagger,
// one orchestrated entrance, user-triggered motion elsewhere, and reduced-motion respected.

// Set this once the outreach Gmail exists; an email button appears in the contact panel.
const CONTACT_EMAIL = '';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

/* ---------- small things ---------- */
document.getElementById('yr').textContent = new Date().getFullYear();

const head = document.querySelector('.site-head');
addEventListener('scroll', () => head.classList.toggle('scrolled', scrollY > 8), { passive: true });

if (CONTACT_EMAIL) {
  const box = document.getElementById('contact-actions');
  const a = document.createElement('a');
  a.className = 'btn btn-line';
  a.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Free homepage mockup')}`;
  a.textContent = `Email ${CONTACT_EMAIL}`;
  box.append(a);
}

/* ---------- hero: one orchestrated entrance ---------- */
const h1 = document.getElementById('hero-title');
const later = [...document.querySelectorAll('.hero .later')];
const demo = document.getElementById('demo');

// TextEffect (per="word", preset="fade-in-blur"): wrap words, keep spaces as text nodes for screen readers.
const words = h1.textContent.trim().split(/\s+/);
h1.textContent = '';
words.forEach((w, i) => {
  const s = document.createElement('span');
  s.className = 'w';
  s.textContent = w;
  h1.append(s);
  if (i < words.length - 1) h1.append(' ');
});
const wordEls = [...h1.querySelectorAll('.w')];

function runBuild() {
  demo.classList.remove('built', 'booked');
  void demo.offsetWidth; // restart transitions
  if (reduce) { demo.classList.add('built', 'booked'); return; }
  setTimeout(() => demo.classList.add('built'), 120);
  setTimeout(() => demo.classList.add('booked'), 1150);
}

if (reduce) {
  demo.classList.add('built', 'booked');
} else {
  // Non-uniform stagger: steps shrink as the line goes on, so it reads as a wave, not a metronome.
  let t = 60;
  wordEls.forEach((el, i) => {
    el.animate(
      [
        { opacity: 0, transform: 'translateY(18px)', filter: 'blur(10px)' },
        { opacity: 1, transform: 'none', filter: 'blur(0px)' },
      ],
      { duration: 640, delay: t, easing: EASE_OUT, fill: 'both' }
    );
    t += 92 * Math.pow(0.9, i);
  });
  // Support elements: shorter travel, together-ish, no blur.
  later.forEach((el, i) => {
    el.animate(
      [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 520, delay: 420 + i * 70, easing: EASE_OUT, fill: 'both' }
    );
  });
  setTimeout(runBuild, 520);
}
document.getElementById('replay').addEventListener('click', runBuild);

/* ---------- living faceted background (from the logo's low-poly letters) ---------- */
const mesh = document.getElementById('mesh');
const hero = document.querySelector('.hero');
const NS = 'http://www.w3.org/2000/svg';
const PALETTE = ['#EEEBF3', '#E8E3EF', '#E1DAEA', '#D9D0E4', '#CFC4DD', '#C4B6D5', '#ECE8F2'];
let pts = [], tris = [], polys = [], W = 0, H = 0, cols = 0, rows = 0;

function rand(seed) { // deterministic, so the pattern doesn't change on resize
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function buildMesh() {
  W = hero.clientWidth; H = hero.clientHeight;
  mesh.setAttribute('viewBox', `0 0 ${W} ${H}`);
  mesh.innerHTML = '';
  const cell = W < 700 ? 90 : 120;
  cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1;
  pts = [];
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const k = r * 97 + c * 13;
      const edge = r === 0 || c === 0 || r === rows || c === cols;
      pts.push({
        bx: c * cell + (edge ? 0 : (rand(k) - 0.5) * cell * 0.7),
        by: r * cell + (edge ? 0 : (rand(k + 5) - 0.5) * cell * 0.7),
        ph: rand(k + 9) * Math.PI * 2,
        sp: 0.18 + rand(k + 3) * 0.22,
        amp: edge ? 0 : 5 + rand(k + 7) * 7,
      });
    }
  }
  tris = []; polys = [];
  const idx = (r, c) => r * (cols + 1) + c;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = idx(r, c), b = idx(r, c + 1), d = idx(r + 1, c), e = idx(r + 1, c + 1);
      const flip = rand(r * 31 + c * 7) > 0.5;
      const pair = flip ? [[a, b, e], [a, e, d]] : [[a, b, d], [b, e, d]];
      pair.forEach((t, j) => {
        const p = document.createElementNS(NS, 'polygon');
        const shade = rand(r * 53 + c * 17 + j * 3);
        // Deeper facets cluster toward the top-right, echoing the logo's arrow.
        const bias = (c / cols) * 0.55 + (1 - r / rows) * 0.25;
        const i = Math.min(PALETTE.length - 1, Math.floor((shade * 0.6 + bias) * PALETTE.length * 0.85));
        p.setAttribute('fill', PALETTE[i]);
        p.setAttribute('stroke', PALETTE[i]);
        p.setAttribute('stroke-width', '0.6');
        mesh.append(p);
        tris.push(t); polys.push(p);
      });
    }
  }
  draw(0);
}

function draw(time) {
  const s = time / 1000;
  const pos = pts.map(p => [
    p.bx + Math.sin(s * p.sp + p.ph) * p.amp,
    p.by + Math.cos(s * p.sp * 0.8 + p.ph) * p.amp,
  ]);
  for (let i = 0; i < tris.length; i++) {
    const [a, b, c] = tris[i];
    polys[i].setAttribute('points',
      `${pos[a][0].toFixed(1)},${pos[a][1].toFixed(1)} ${pos[b][0].toFixed(1)},${pos[b][1].toFixed(1)} ${pos[c][0].toFixed(1)},${pos[c][1].toFixed(1)}`);
  }
}

buildMesh();
let rz;
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(buildMesh, 150); });

if (!reduce) {
  let visible = true, last = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
  const loop = (t) => {
    if (visible && t - last > 33) { draw(t); last = t; } // ~30fps is plenty for slow drift
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- springs for pointer-following effects ---------- */
function spring({ stiffness = 170, damping = 26, mass = 1 } = {}, onUpdate) {
  let x = 0, v = 0, target = 0, raf = 0, prev = 0;
  const step = (t) => {
    const dt = Math.min(0.032, (t - prev) / 1000 || 0.016); prev = t;
    const f = -stiffness * (x - target) - damping * v;
    v += (f / mass) * dt; x += v * dt;
    onUpdate(x);
    if (Math.abs(v) > 0.01 || Math.abs(x - target) > 0.01) raf = requestAnimationFrame(step);
    else { x = target; v = 0; onUpdate(x); raf = 0; }
  };
  return {
    set(val) { target = val; if (!raf) { prev = performance.now(); raf = requestAnimationFrame(step); } },
    jump(val) { x = target = val; v = 0; onUpdate(x); },
  };
}

/* Spotlight (Motion Primitives): a soft glow that follows the cursor inside the contact panel. */
const panel = document.getElementById('contact-panel');
const spot = panel.querySelector('.spot');
if (finePointer && !reduce) {
  const R = 210; let sx = 0, sy = 0;
  const apply = () => { spot.style.transform = `translate3d(${sx - R}px, ${sy - R}px, 0)`; };
  const X = spring({ stiffness: 120, damping: 22 }, v => { sx = v; apply(); });
  const Y = spring({ stiffness: 120, damping: 22 }, v => { sy = v; apply(); });
  let entered = false;
  panel.addEventListener('pointermove', (e) => {
    const r = panel.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (!entered) { X.jump(x); Y.jump(y); entered = true; } else { X.set(x); Y.set(y); }
    panel.classList.add('lit');
  });
  panel.addEventListener('pointerleave', () => { panel.classList.remove('lit'); entered = false; });
}

/* Magnetic (Motion Primitives): the main button leans toward the cursor, using its spring values. */
if (finePointer && !reduce) {
  document.querySelectorAll('.magnetic').forEach((el) => {
    const range = 110, intensity = 0.35;
    let mx = 0, my = 0;
    const apply = () => { el.style.transform = `translate3d(${mx}px, ${my}px, 0)`; };
    const cfg = { stiffness: 26.7 * 6, damping: 4.1 * 4, mass: 0.2 * 4 };
    const X = spring(cfg, v => { mx = v; apply(); });
    const Y = spring(cfg, v => { my = v; apply(); });
    addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      // Measure from the resting position, not the already-shifted one, to avoid feedback.
      const dx = e.clientX - (r.left - mx + r.width / 2), dy = e.clientY - (r.top - my + r.height / 2);
      const dist = Math.hypot(dx, dy);
      if (dist < range) {
        const k = 1 - dist / range;
        X.set(dx * intensity * k); Y.set(dy * intensity * k);
      } else { X.set(0); Y.set(0); }
    }, { passive: true });
  });
}
