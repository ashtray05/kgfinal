/* Kits & Giggles — party effects: confetti, sparkle trail, balloons, tilt, magnetic buttons */
(function () {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const COLORS = ['#EA3788', '#FFCEF0', '#00C4CC', '#FFD4AF', '#1E5175', '#FFD93D', '#B28DFF'];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- canvas particle engine (confetti + sparkles) ---------- */
  let canvas, ctx, dpr = 1, parts = [], running = false, last = 0;
  function setup() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.className = 'fx-canvas'; canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas); ctx = canvas.getContext('2d');
    const fit = () => { dpr = Math.min(2, window.devicePixelRatio || 1); canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; };
    fit(); addEventListener('resize', fit);
  }
  function star(r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, d = i % 2 ? r * .35 : r; ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d); }
    ctx.closePath(); ctx.fill();
  }
  function frame(t) {
    const dt = Math.min(2.2, (t - last) / 16.67 || 1); last = t;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 40);
    for (const p of parts) {
      p.vy += p.g * dt; p.vx *= Math.pow(p.drag, dt); p.vy *= Math.pow(p.drag, dt);
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.life -= dt; p.tw += .18 * dt;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.fade)); ctx.fillStyle = p.c;
      if (p.kind === 'star') star(p.size);
      else if (p.kind === 'dot') { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, 6.3); ctx.fill(); }
      else { ctx.scale(1, Math.abs(Math.cos(p.tw))); ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .66); }
      ctx.restore();
    }
    if (parts.length) requestAnimationFrame(frame); else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function add(list) {
    setup(); parts.push(...list);
    if (parts.length > 700) parts.splice(0, parts.length - 700);
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }
  function confetti(x, y, n = 60, spread = 1) {
    const list = [];
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), v = rand(3, 11) * spread;
      list.push({ kind: pick(['rect', 'rect', 'dot', 'star']), x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - rand(3, 7), g: .24, drag: .985,
        rot: rand(0, 6), vr: rand(-.3, .3), tw: rand(0, 6), size: rand(6, 12), c: pick(COLORS), life: rand(70, 130), fade: 35 });
    }
    add(list);
  }
  function sparkle(x, y) {
    add([{ kind: 'star', x: x + rand(-6, 6), y: y + rand(-6, 6), vx: rand(-.6, .6), vy: rand(-.4, .8), g: .05, drag: .97, rot: rand(0, 3), vr: rand(-.1, .1),
      tw: 0, size: rand(4, 9), c: pick(COLORS), life: rand(28, 46), fade: 28 }]);
  }

  /* ---------- scroll progress ribbon + parallax ---------- */
  function scrollFx() {
    const bar = document.createElement('div'); bar.className = 'fx-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    const orns = document.querySelector('.party-ornaments'); let tick = false;
    const run = () => {
      tick = false; const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--fx-p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      if (orns && y < innerHeight * 1.5) orns.style.setProperty('--fx-scroll', y);
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }

  /* ---------- rising, poppable balloons in hero sections ---------- */
  // real balloon artwork: custom-kit builder balloons + catalogue specials (--w scales each type to look right)
  const B = 'images/builder/', P = 'images/addons/builder-preview/';
  const POOLS = {
    latex: { w: [64, 92], files: ['latex-hot-pink', 'latex-pastel-turquoise', 'latex-pastel-pink', 'latex-pastel-purple', 'latex-pastel-yellow', 'latex-pastel-blue', 'latex-pastel-orange', 'latex-red', 'latex-orange', 'latex-white'].map(f => B + f + '.png') },
    metallic: { w: [64, 92], files: ['metallic-gold', 'metallic-purple', 'metallic-rose-gold', 'metallic-pink', 'metallic-blue', 'metallic-champagne', 'metallic-silver', 'metallic-green'].map(f => B + f + '.png') },
    foil: { w: [72, 100], files: ['foil-pink', 'foil-gold-star', 'foil-blue', 'foil-purple', 'foil-magenta', 'foil-rose-gold', 'foil-silver', 'foil-red'].map(f => B + f + '.png') },
    number: { w: [46, 60], files: ['number-gold', 'number-rose-gold', 'number-silver'].map(f => B + f + '.png') },
    chicken: { w: [60, 84], files: ['images/addons/special-party-chicken.png'] },
    special: { w: [50, 78], files: ['champagne-bottle', 'disco-ball-large', 'baby-alien', 'ribbon-balloon-pink'].map(f => P + f + '.png') }
  };
  const TYPE_MIX = ['latex', 'foil', 'metallic', 'special', 'latex', 'number', 'chicken', 'foil', 'metallic', 'special', 'chicken', 'latex'];
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  const used = new Set();
  function balloonImage(type) {
    const pool = POOLS[type], fresh = pool.files.filter(f => !used.has(f)), src = pick(fresh.length ? fresh : pool.files);
    used.add(src); if (used.size > 14) used.clear();
    return { src, w: rand(pool.w[0], pool.w[1]) };
  }
  function fill(layer, count, h) {
    const types = Array.from({ length: count }, (_, i) => shuffle(TYPE_MIX.slice())[i % TYPE_MIX.length]);
    for (let i = 0; i < count; i++) {
      const b = document.createElement('span'), art = balloonImage(types[i]); b.className = 'fx-balloon';
      const x = rand(2 + (i * 90) / count, 2 + ((i + 1) * 90) / count);
      b.style.cssText = `--x:${x}%;--s:${art.w.toFixed(0)}px;--d:${rand(14, 24).toFixed(1)}s;--dl:${(-rand(0, 20)).toFixed(1)}s;--h:${h}px`;
      b.innerHTML = `<img src="${art.src}" alt="" decoding="async" draggable="false">`; layer.appendChild(b);
    }
    return layer;
  }
  function balloons() {
    if (document.body.dataset.page !== 'home') return;
    // one viewport-sized layer so balloons float continuously bottom-to-top as you scroll (no per-section cut-offs)
    const layer = document.createElement('div'); layer.className = 'fx-balloons fx-fixed'; layer.setAttribute('aria-hidden', 'true');
    fill(layer, 16, innerHeight);
    document.body.classList.add('fx-page'); document.body.insertBefore(layer, document.body.firstChild);
    addEventListener('resize', () => layer.querySelectorAll('.fx-balloon').forEach(b => b.style.setProperty('--h', innerHeight + 'px')));
  }

  // balloons sit behind the page copy, so popping is a hit-test on empty space
  const INTERACTIVE = 'a, button, input, select, textarea, label, summary, img, [role="button"]';
  function balloonAt(e) {
    if (e.target.closest && e.target.closest(INTERACTIVE)) return null;
    const sec = document.querySelector('.fx-fixed'); if (!sec) return null;
    for (const b of sec.querySelectorAll('.fx-balloon:not(.is-popped)')) {
      const r = b.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) return b;
    }
    return null;
  }

  /* ---------- delegated pointer effects ---------- */
  function pointerFx() {
    let lastSpark = 0;
    if (hover) addEventListener('pointermove', e => {
      const now = performance.now();
      if (e.pointerType !== 'mouse' || now - lastSpark < 45) return;
      lastSpark = now; sparkle(e.clientX, e.clientY);
    }, { passive: true });

    // 3D tilt + glare + magnetic buttons
    let tilted = null, magnet = null;
    const SEL = '.pcard, .addon-card';
    const reset = el => { el.classList.remove('fx-tilting'); el.style.transform = ''; };
    if (hover) {
      addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest && e.target.closest(SEL);
        if (tilted && tilted !== card) { reset(tilted); tilted = null; }
        if (card) {
          let g = card.querySelector(':scope > .fx-glare');
          if (!g) { g = document.createElement('span'); g.className = 'fx-glare'; g.setAttribute('aria-hidden', 'true'); card.appendChild(g); }
          const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          card.classList.add('fx-tilting');
          card.style.transform = `perspective(900px) rotateX(${((.5 - py) * 9).toFixed(2)}deg) rotateY(${((px - .5) * 9).toFixed(2)}deg) translateY(-6px)`;
          card.style.setProperty('--gx', px * 100 + '%'); card.style.setProperty('--gy', py * 100 + '%'); tilted = card;
        }
        const btn = e.target.closest && e.target.closest('.btn');
        if (magnet && magnet !== btn) { magnet.style.translate = ''; magnet = null; }
        if (btn) {
          const r = btn.getBoundingClientRect();
          btn.style.translate = `${((e.clientX - r.left - r.width / 2) * .16).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .22).toFixed(1)}px`; magnet = btn;
        }
      }, { passive: true });
      document.addEventListener('pointerleave', () => { if (tilted) reset(tilted); if (magnet) magnet.style.translate = ''; tilted = magnet = null; });
    }

    let lastHit = 0;
    if (hover) addEventListener('pointermove', e => {
      const now = performance.now(); if (now - lastHit < 60) return; lastHit = now;
      document.body.classList.toggle('fx-over-balloon', !!balloonAt(e));
    }, { passive: true });

    // click moments
    document.addEventListener('click', e => {
      const t = e.target, b = balloonAt(e);
      if (b) {
        const r = b.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height * .35, 36, .8);
        b.classList.add('is-popped'); document.body.classList.remove('fx-over-balloon'); setTimeout(() => b.classList.remove('is-popped'), 5000);
      }
      if (t.closest('.hero-logo, .brand img')) confetti(e.clientX, e.clientY, 50);
      const opt = t.closest('.chip, .layout-choice, .balloon-options > *');
      if (opt) {
        opt.classList.remove('fx-picked'); void opt.offsetWidth; opt.classList.add('fx-picked');
        for (let i = 0; i < 6; i++) sparkle(e.clientX, e.clientY);
      }
    });
  }

  /* ---------- cart: confetti burst when an item is added ---------- */
  function cartFx() {
    const badge = document.getElementById('cartCount'), btn = document.getElementById('cartBtn');
    if (!badge || !btn) return;
    new MutationObserver(() => {
      if (!badge.classList.contains('show')) return;
      const r = btn.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2, 46, .9);
      btn.classList.remove('fx-jiggle'); void btn.offsetWidth; btn.classList.add('fx-jiggle');
    }).observe(badge, { attributes: true, attributeFilter: ['class'] });
  }

  window.KG_FX = { confetti, sparkle };
  const init = () => { scrollFx(); balloons(); pointerFx(); };
  document.addEventListener('DOMContentLoaded', init);
  // header (cart button) is rendered by app.js on DOMContentLoaded; wait for it
  document.addEventListener('kg:ready', cartFx);
})();
