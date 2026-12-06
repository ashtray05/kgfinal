/* ============================================================
   BUILD YOUR OWN KIT — options, rules, live SVG preview, price
   ============================================================ */
document.addEventListener('kg:ready', () => {
  const { $, $$, esc, money, toast, cart, choicesMarkup, defaultChoices, selectChoice, addonDisplayName, addonThumb } = window.KG;
  const B = window.KG_DATA.builder, CFG = window.KG_CONFIG.builder, ADDONS = window.KG_DATA.addons.filter(a => a.builder).map(a => a.choices && a.choices.some(g => g.multi) ? Object.assign({}, a, { choices: undefined }) : a); // multi-pick add-ons (balloon bundle) use the dedicated colour picker below
  const BUNDLE = B.bundleSize, MAX_BUNDLES = B.totalBundles;
  const BALLOON_BUNDLE = ADDONS.find(addon => addon.id === 'balloon-bundle');
  const NUMBER_SCALE = .8;
  const DIGIT_BOUNDS = {
    'n-silver': [[62, 158], [4, 216], [44, 176], [40, 180], [53, 167], [40, 180], [38, 182], [39, 181], [33, 187], [41, 179]],
    'n-gold': [[62, 158], [4, 216], [42, 178], [39, 181], [53, 167], [38, 182], [39, 181], [37, 183], [34, 186], [39, 181]],
    'n-rosegold': [[61, 159], [4, 216], [42, 178], [38, 182], [51, 169], [40, 180], [36, 184], [37, 183], [31, 189], [38, 182]],
    'n-black': [[62, 158], [4, 216], [41, 179], [41, 179], [52, 168], [38, 182], [40, 180], [38, 182], [33, 187], [39, 181]]
  };

  const defaultLayout = B.layouts[0].id;
  const emptyState = () => ({ metallic: {}, latex: {}, foil: {}, hbd: null, numColor: null, numCount: 2, num1: null, num2: null, background: null, extraBg: {}, layout: defaultLayout, fairy: {}, addons: {}, addonChoices: {}, bundleColors: {} });
  const requestedEditKey = new URLSearchParams(location.search).get('edit');
  const milestoneAge = new URLSearchParams(location.search).get('milestone');
  const requestedMilestone = ['16', '18', '20', '21', '24', '28'].includes(milestoneAge) ? milestoneAge : null;
  const editingItem = requestedEditKey && cart.items.find(item => item.key === requestedEditKey && item.id === 'custom');
  const editingKey = editingItem && editingItem.builderState ? requestedEditKey : null;
  if (requestedEditKey && !editingItem) toast('This custom kit is no longer in your cart.');
  else if (editingItem && !editingItem.builderState) toast('This saved kit cannot be restored; a new kit will be added instead.');
  const state = editingKey ? JSON.parse(JSON.stringify(editingItem.builderState)) : emptyState();
  if (requestedMilestone && !editingKey) {
    state.numColor = B.numbers.colors[0].id;
    state.numCount = 2;
    state.num1 = requestedMilestone[0];
    state.num2 = requestedMilestone[1];
  }
  const normalizeCounts = group => Object.fromEntries(Object.entries(group || {}).filter(([, value]) => value).map(([id, value]) => [id, value === true ? 1 : Number(value)]));
  state.metallic = normalizeCounts(state.metallic);
  state.latex = normalizeCounts(state.latex);
  state.foil = normalizeCounts(state.foil);
  state.extraBg = normalizeCounts(state.extraBg);
  state.fairy = state.fairy || {};
  state.bundleColors = state.bundleColors || {};
  const savedAddons = state.addons || {};
  if (savedAddons['hbd-headband']) savedAddons.tiara = true;
  const selectedFreeGroup = ADDONS.find(a => a.freeGroup && savedAddons[a.id])?.freeGroup;
  state.addons = Object.fromEntries(ADDONS.filter(a => savedAddons[a.id] && (!a.freeGroup || a.freeGroup === selectedFreeGroup)).map(a => [a.id, true]));
  // each chosen add-on that offers options keeps one valid pick per group (older saved kits fall back to the first option)
  const savedChoices = state.addonChoices || {};
  state.addonChoices = Object.fromEntries(ADDONS.filter(a => a.choices && state.addons[a.id]).map(a => [a.id,
    Object.fromEntries(a.choices.map(g => [g.id, g.options.some(o => o.id === (savedChoices[a.id] || {})[g.id]) ? savedChoices[a.id][g.id] : g.options[0].id]))]));
  const addonName = a => a.choices && state.addonChoices[a.id] ? addonDisplayName(a, state.addonChoices[a.id]) : a.name;
  state.fairy = Object.fromEntries(B.fairy.filter(o => state.fairy[o.id]).map(o => [o.id, Math.min(1, Number(state.fairy[o.id]))]));
  state.background = state.background || null;
  if (!state.background) state.extraBg = {};
  state.layout = B.layouts.some(layout => layout.id === state.layout) ? state.layout : defaultLayout;
  if (state.numCount == null) state.numCount = state.numColor ? (state.num2 ? 2 : 1) : 2;
  const count = o => Object.values(o).reduce((total, value) => total + Number(value || 0), 0);
  const bundles = () => count(state.metallic) + count(state.latex);
  const fairyTotal = () => Object.values(state.fairy).reduce((a, b) => a + b, 0);
  const find = (arr, id) => arr.find(x => x.id === id);

  /* ---------- colour helpers ---------- */
  function mix(hex, t, toBlack) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const tr = toBlack ? 0 : 255;
    r = Math.round(r + (tr - r) * t); g = Math.round(g + (tr - g) * t); b = Math.round(b + (tr - b) * t);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- balloon slots (stable positions) ---------- */
  const layouts = {
    grounded: {
      seed: 42,
      rows: [{ y: 202, n: 7, x0: 116, x1: 284, r: 21 }, { y: 230, n: 9, x0: 98, x1: 302, r: 23 }, { y: 257, n: 9, x0: 86, x1: 314, r: 24 }],
      banner: { x: 80, y: 22, width: 240, height: 90 },
      foil: { single: [200, 140], pair: [[150, 144], [250, 132]], triple: [[125, 144], [200, 132], [275, 144]] },
      number: { single: [161, 123, 78, 148], pair: [128, 198, 130, 74, 144] },
      bundleRows: [{ y: 177, n: 7, x0: 128, x1: 272, r: 17 }, { y: 199, n: 8, x0: 104, x1: 296, r: 18 }],
      specialAddonSlots: [[350, 140], [50, 140], [350, 224], [50, 224], [112, 145], [288, 145]]
    },
    'top-arch': {
      seed: 73,
      rows: [{ y: 47, n: 7, x0: 118, x1: 282, r: 17 }, { y: 67, n: 9, x0: 92, x1: 308, r: 17 }, { y: 87, n: 9, x0: 74, x1: 326, r: 17 }],
      banner: { x: 80, y: 108, width: 240, height: 90 },
      foil: { single: [125, 220], pair: [[120, 220], [280, 220]], triple: [[92, 220], [151, 220], [290, 220]] },
      number: { single: [163, 176, 74, 100], pair: [143, 201, 190, 58, 84] },
      bundleRows: [{ y: 40, n: 7, x0: 118, x1: 282, r: 15 }, { y: 63, n: 8, x0: 96, x1: 304, r: 15 }],
      specialAddonSlots: [[350, 145], [50, 145], [350, 242], [50, 242], [110, 223], [290, 223]]
    },
    'side-cascade': {
      seed: 97,
      clusters: [[10, 78], [390, 78], [10, 160], [390, 160]],
      rows: [{ y: 240, n: 6, x0: 40, x1: 360, r: 18 }, { y: 260, n: 7, x0: 20, x1: 380, r: 19 }],
      banner: { x: 80, y: 22, width: 240, height: 90 },
      foil: { single: [200, 140], pair: [[150, 144], [250, 132]], triple: [[125, 144], [200, 132], [275, 144]] },
      number: { single: [161, 123, 78, 148], pair: [128, 198, 130, 74, 144] },
      bundleRows: [{ y: 237, n: 7, x0: 40, x1: 360, r: 16 }, { y: 260, n: 8, x0: 20, x1: 380, r: 16 }],
      specialAddonSlots: [[350, 65], [350, 155], [350, 245], [50, 250], [110, 250], [175, 250]]
    }
  };
  const makeSlots = (rows, seed) => {
    const slots = [], random = rng(seed);
    rows.forEach((row, ri) => {
      for (let i = 0; i < row.n; i++) {
        slots.push({ x: row.x0 + (row.x1 - row.x0) * i / (row.n - 1) + (random() - .5) * 8, y: row.y + (random() - .5) * 6, r: row.r + (random() - .5) * 3, row: ri });
      }
    });
    return slots;
  };
  const balloonOrder = Array.from({ length: 25 }, (_, k) => (k * 7) % 25);

  /* ---------- SVG preview ---------- */
  function preview() {
    const defs = {}; let out = '', fairyLights = '';
    const layout = layouts[state.layout] || layouts.grounded;
    const sideLayout = state.layout === 'side-cascade';
    // With a foil background (x 40–360) the side clusters, floor rows and right-hand specials are pulled in so nothing floats outside it
    const sideTuck = sideLayout && state.background ? 26 : 0;
    const tuckRows = rows => sideTuck ? rows.map(r => ({ ...r, x0: r.x0 + sideTuck, x1: r.x1 - sideTuck })) : rows;
    const slots = layout.clusters
      ? layout.clusters.map(([x, y]) => [x < 200 ? x + sideTuck : x - sideTuck, y]).flatMap(([x, y]) => [{ x, y: y - 10, r: 14 }, { x: x - 13, y: y + 9, r: 14 }, { x: x + 13, y: y + 9, r: 14 }]).concat(makeSlots(tuckRows(layout.rows), layout.seed))
      : makeSlots(layout.rows, layout.seed);
    const grad = color => {
      const id = 'g' + color.slice(1);
      if (!defs[id]) defs[id] = `<radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${mix(color, .55)}"/><stop offset=".55" stop-color="${color}"/><stop offset="1" stop-color="${mix(color, .25, true)}"/></radialGradient>`;
      return id;
    };
    const lgrad = color => {
      const id = 'l' + color.slice(1);
      if (!defs[id]) defs[id] = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(color, .55)}"/><stop offset=".5" stop-color="${color}"/><stop offset="1" stop-color="${mix(color, .3, true)}"/></linearGradient>`;
      return id;
    };
    const renderBalloon = (balloon, x, y, radius) => {
      if (balloon.image) return `<image href="${esc(balloon.image)}" x="${(x - radius * 1.3).toFixed(1)}" y="${(y - radius * 1.3).toFixed(1)}" width="${(radius * 2.6).toFixed(1)}" height="${(radius * 2.6).toFixed(1)}" preserveAspectRatio="xMidYMid meet"/>`;
      return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${radius.toFixed(1)}" ry="${(radius * 1.08).toFixed(1)}" fill="url(#${grad(balloon.color)})" stroke="${mix(balloon.color, .5, true)}" stroke-opacity=".4"/>`;
    };

    // wall + floor
    out += sideLayout ? `<rect x="-50" y="-40" width="500" height="400" fill="url(#wall)"/>` : `<rect width="400" height="320" fill="url(#wall)"/>`;
    out += `<g opacity=".5">${Array.from({ length: 18 }, (_, i) => `<circle cx="${(i * 53) % 400}" cy="${(i * 37) % 200 + 20}" r="1.6" fill="#fff"/>`).join('')}</g>`;

    // Crop each image's transparent margins before stretching it to the common backdrop.
    if (state.background) {
      const background = find(B.background.colors, state.background);
      out += `<rect x="44" y="25" width="312" height="250" rx="8" fill="#4A1D4F" opacity=".14"/>`;
      out += `<rect x="40" y="20" width="320" height="250" fill="${background.color}"/>`;
      if (background.image) {
        out += `<svg x="40" y="20" width="320" height="250" viewBox="${background.previewBounds.join(' ')}" preserveAspectRatio="none" overflow="hidden"><image href="${esc(background.image)}" x="0" y="0" width="400" height="400"/></svg>`;
      }
      out += `<rect x="38" y="14" width="324" height="9" rx="4.5" fill="${mix(background.color, .3, true)}" opacity=".9"/><rect x="41" y="15" width="318" height="2" rx="1" fill="#fff" opacity=".52"/>`;
    }

    // fairy lights
    const fl = Object.keys(state.fairy).filter(k => state.fairy[k] > 0);
    if (fl.length) {
      const bulbColors = fl.flatMap(id => find(B.fairy, id).colors);
      const lightStart = state.background ? 40 : 10, lightEnd = state.background ? 360 : 390;
      const lightY = state.background ? 25 : 16, lightAmplitude = state.background ? 7 : 12;
      const wireY = x => lightY + lightAmplitude * Math.sin(Math.PI * (x - lightStart) / (lightEnd - lightStart));
      defs.bulbGlow = `<filter id="bulbGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
      let pts = ''; for (let x = lightStart; x <= lightEnd; x += 4) pts += `${x},${wireY(x).toFixed(1)} `;
      fairyLights += `<polyline points="${pts}" fill="none" stroke="#674B5C" stroke-width="1.2" stroke-opacity=".9"/>`;
      let bulbIndex = 0;
      for (let x = lightStart + 12; x < lightEnd; x += 25) {
        const y = wireY(x), bulbY = y + 6, color = bulbColors[bulbIndex++ % bulbColors.length];
        fairyLights += `<line x1="${x}" y1="${y}" x2="${x}" y2="${bulbY - 2}" stroke="#674B5C" stroke-width="1"/>`;
        fairyLights += `<circle cx="${x}" cy="${bulbY}" r="9" fill="${color}" opacity=".18"/><circle cx="${x}" cy="${bulbY}" r="5.5" fill="${color}" opacity=".7" filter="url(#bulbGlow)"/>`;
        fairyLights += `<circle cx="${x}" cy="${bulbY}" r="3.3" fill="${color}" stroke="#fff" stroke-opacity=".9" stroke-width=".8"/><circle cx="${x - 1}" cy="${bulbY - 1.2}" r="1.1" fill="#fff" opacity=".9"/>`;
      }
    }

    // floor
    out += sideLayout ? `<rect x="-50" y="270" width="500" height="90" fill="#F6C6E0"/><rect x="-50" y="270" width="500" height="3" fill="#EDA9CF"/>` : `<rect y="270" width="400" height="50" fill="#F6C6E0"/><rect y="270" width="400" height="3" fill="#EDA9CF"/>`;

    // foil balloons
    const foils = Object.entries(state.foil).flatMap(([id, quantity]) => Array(quantity).fill(find(B.foil, id)));
    let foilBalloons = '';
    foils.forEach((f, i) => {
      const anchor = foils.length === 1 ? layout.foil.single : foils.length === 2 ? layout.foil.pair[i] : layout.foil.triple[i];
      const [cx, cy] = anchor, s = 28, gid = grad(f.color);
      foilBalloons += `<line x1="${cx}" y1="${cy + s * .75}" x2="${cx + (i ? -12 : 10)}" y2="${state.layout === 'top-arch' ? 270 : 205}" stroke="#8a8a8a" stroke-width="1"/>`;
      if (f.image) {
        const imageWidth = s * 2 * (f.imageScaleX || 1);
        foilBalloons += `<image href="${esc(f.image)}" x="${cx - imageWidth / 2}" y="${cy - s}" width="${imageWidth}" height="${s * 2}" preserveAspectRatio="none"/>`;
      } else if (f.shape === 'star') {
        const pts = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? s * .52 : s * 1.2; return (cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1); }).join(' ');
        foilBalloons += `<polygon points="${pts}" fill="url(#${gid})" stroke="${mix(f.color, .4, true)}" stroke-width="1.5" stroke-linejoin="round"/>`;
      } else {
        foilBalloons += `<path transform="translate(${cx} ${cy}) scale(${s / 20})" d="M0 -6 C-18 -26 -34 -2 0 22 C34 -2 18 -26 0 -6 Z" fill="url(#${gid})" stroke="${mix(f.color, .4, true)}" stroke-width="1.6"/>`;
      }
      if (!f.image) foilBalloons += `<ellipse cx="${cx - 9}" cy="${cy - 8}" rx="4" ry="7" fill="#fff" opacity=".55" transform="rotate(-30 ${cx - 9} ${cy - 8})"/>`;
    });
    if (state.layout === 'grounded') out += foilBalloons;

    // balloon cluster
    const list = [];
    Object.entries(state.metallic).forEach(([id, quantity]) => { const o = find(B.metallic, id); for (let i = 0; i < quantity * BUNDLE; i++) list.push(o); });
    Object.entries(state.latex).forEach(([id, quantity]) => { const o = find(B.latex, id); for (let i = 0; i < quantity * BUNDLE; i++) list.push(o); });
    // interleave colours so the cluster looks mixed
    const byColor = {}; list.forEach(o => (byColor[o.id] = byColor[o.id] || []).push(o));
    const mixed = []; const keys = Object.keys(byColor);
    while (mixed.length < list.length) keys.forEach(k => { if (byColor[k].length) mixed.push(byColor[k].pop()); });

    let balloons = '';
    if (!mixed.length) {
      balloonOrder.slice(0, 9).map(k => slots[k]).sort((a, b) => a.y - b.y).forEach(s => balloons += `<ellipse cx="${s.x}" cy="${s.y}" rx="${s.r}" ry="${s.r * 1.08}" fill="#fff" fill-opacity=".5" stroke="#E58BBE" stroke-width="2" stroke-dasharray="5 4"/>`);
      balloons += `<text x="200" y="236" text-anchor="middle" font-family="Manrope, Arial" font-weight="800" font-size="13" fill="#C9187A">Pick your balloons ↓</text>`;
    } else {
      mixed.slice(0, balloonOrder.length).map((balloon, k) => Object.assign({ balloon }, slots[balloonOrder[k]])).sort((a, b) => a.y - b.y).forEach(s => {
        balloons += renderBalloon(s.balloon, s.x, s.y, s.r);
      });
    }
    const addonBalloonCount = state.addons[BALLOON_BUNDLE.id] ? BALLOON_BUNDLE.balloonCount : 0;
    if (addonBalloonCount) {
      const defaultPalette = ['l-hot-pink', 'l-pastel-turquoise', 'l-pastel-pink', 'l-pastel-blue', 'l-pastel-yellow'].map(id => find(B.latex, id));
      const bundlePalette = Object.keys(state.bundleColors).map(id => find(B.latex, id) || find(B.metallic, id)).filter(Boolean);
      const bundleSlots = makeSlots(tuckRows(layout.bundleRows), layout.seed + 11).slice(0, addonBalloonCount);
      bundleSlots.forEach((slot, index) => {
        const balloon = bundlePalette.length
          ? bundlePalette[index % bundlePalette.length]
          : mixed.length
            ? mixed[Math.floor(index * mixed.length / addonBalloonCount)]
            : defaultPalette[index % defaultPalette.length];
        out += renderBalloon(balloon, slot.x, slot.y, slot.r * 1.1);
      });
    }
    out += balloons;
    if (state.layout !== 'grounded') out += foilBalloons;
    out += fairyLights;

    const specialAddons = ADDONS.filter(addon => addon.group === 'special-foil' && state.addons[addon.id]);
    specialAddons.forEach((addon, index) => {
      const [slotX, cy] = layout.specialAddonSlots[index];
      const cx = slotX > 300 ? slotX - sideTuck : slotX;
      (addon.previewAssets || []).forEach(asset => {
        const x = cx + (asset.offsetX || 0) - asset.width / 2;
        const y = cy + (asset.offsetY || 0) - asset.height / 2;
        out += `<image href="${esc(asset.image)}" x="${x}" y="${y}" width="${asset.width}" height="${asset.height}" preserveAspectRatio="xMidYMid meet"/>`;
      });
    });

    // Keep the banner above the garland so the lettering stays legible in every arrangement.
    if (state.hbd) {
      const banner = find(B.hbd, state.hbd), placement = layout.banner;
      out += `<image href="${esc(banner.image)}" x="${placement.x}" y="${placement.y}" width="${placement.width}" height="${placement.height}" preserveAspectRatio="xMidYMid meet"/>`;
    }

    // Number balloons sit in front of the rest of the setup.
    if (state.numColor) {
      const numberColor = find(B.numbers.colors, state.numColor), c = numberColor.color;
      const getDigitBounds = digit => {
        const index = Number(digit), [y, height] = DIGIT_BOUNDS[numberColor.id][index];
        return { x: index === 1 ? 15 : 4, y, width: index === 1 ? (numberColor.id === 'n-silver' ? 98 : 97) : 120, height };
      };
      const digitWidth = (digit, height) => digit == null
        ? height * .52
        : getDigitBounds(digit).width * height / getDigitBounds(digit).height;
      const renderNumber = (digit, centerX, y, height) => {
        const width = digitWidth(digit, height);
        if (digit == null) return `<text x="${centerX}" y="${y + height}" text-anchor="middle" font-family="Outfit, 'Arial Rounded MT Bold', Arial, sans-serif" font-weight="700" font-size="${height * .62}" fill="${c}" opacity=".32" stroke="${mix(c, .45, true)}" stroke-width="2" stroke-dasharray="6 5">?</text>`;
        const bounds = getDigitBounds(digit);
        return `<svg x="${centerX - width / 2}" y="${y}" width="${width}" height="${height}" viewBox="${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}" preserveAspectRatio="none"><image href="${esc(`${numberColor.digitImagePrefix}${digit}.png`)}" x="0" y="0" width="128" height="224" preserveAspectRatio="none"/></svg>`;
      };
      const number = layout.number;
      if (state.numCount === 1) {
        const [x, y, width, height] = number.single;
        const displayHeight = height * NUMBER_SCALE;
        out += renderNumber(state.num1, x + width / 2, y + height - displayHeight, displayHeight);
      } else {
        const [x1, x2, y, boxWidth, height] = number.pair;
        const groupCenter = (x1 + x2 + boxWidth) / 2;
        const displayHeight = height * NUMBER_SCALE, displayY = y + height - displayHeight;
        const firstWidth = digitWidth(state.num1, displayHeight), secondWidth = digitWidth(state.num2, displayHeight), gap = 8 * NUMBER_SCALE;
        out += renderNumber(state.num1, groupCenter - (firstWidth + gap + secondWidth) / 2 + firstWidth / 2, displayY, displayHeight);
        out += renderNumber(state.num2, groupCenter + (firstWidth + gap + secondWidth) / 2 - secondWidth / 2, displayY, displayHeight);
      }
    }

    const defsStr = Object.values(defs).join('');
    return `<svg viewBox="${sideLayout ? '-50 -40 500 400' : '0 0 400 320'}" role="img" aria-label="Live preview of your custom party kit" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEAF4"/><stop offset="1" stop-color="#F9D4E8"/></linearGradient>
        ${defsStr}
      </defs>${out}</svg>`;
  }

  /* ---------- price + validation ---------- */
  function price() {
    let p = CFG.basePrice;
    if (state.numColor) p += state.numCount === 1 ? B.numbers.singlePrice : B.numbers.pairPrice;
    if (state.background) p += B.background.price;
    p += count(state.extraBg) * B.background.extraPrice;
    p += fairyTotal() * B.fairyPrice;
    Object.keys(state.addons).forEach(id => { p += find(ADDONS, id).price; });
    return p;
  }
  function check() {
    const n = bundles();
    if (CFG.requireFullBalloons ? n !== MAX_BUNDLES : n < 1) return { ok: false, msg: CFG.requireFullBalloons ? `Pick ${MAX_BUNDLES - n} more balloon bundle${MAX_BUNDLES - n > 1 ? 's' : ''} (${n}/${MAX_BUNDLES})` : 'Pick at least 1 balloon bundle', step: 'step-balloons' };
    if (state.numColor && (!state.num1 || (state.numCount === 2 && !state.num2))) return { ok: false, msg: state.numCount === 1 ? 'Choose a number digit' : 'Choose both number digits', step: 'step-numbers' };
    return { ok: true };
  }

  /* ---------- UI ---------- */
  const chip = (grp, o, pressed, extra) => `<button type="button" class="chip" data-grp="${grp}" data-id="${o.id}" aria-pressed="${pressed}">${o.image ? `<img class="choice-image" src="${esc(o.image)}" alt="" width="48" height="36" loading="lazy" decoding="async">` : grp === 'background' ? `<span class="curtain-swatch" aria-hidden="true" style="background-image:repeating-linear-gradient(90deg,${mix(o.color, .3)} 0 2px,${o.color} 3px 5px,${mix(o.color, .3, true)} 6px 7px),linear-gradient(135deg,${mix(o.color, .42)},${o.color},${mix(o.color, .32, true)})"></span>` : `<span class="dot" style="background:${o.color || (o.colors && o.colors[0]) || '#ddd'}"></span>`}${esc(o.name)}${extra || ''}</button>`;
  const arrangementOption = option => `<button type="button" class="layout-choice" data-grp="layout" data-id="${option.id}" aria-pressed="${state.layout === option.id}">
    <img src="${esc(option.image)}" alt="" width="250" height="118" loading="lazy" decoding="async">
    <span class="layout-copy"><strong>${esc(option.name)}</strong><small>${esc(option.detail)}</small></span></button>`;
  const quantityOption = (group, option) => `<div class="balloon-option">
    ${option.image ? `<img class="balloon-option-image" src="${esc(option.image)}" alt="" width="54" height="54" ${option.imageScaleX ? `style="transform:scaleX(${option.imageScaleX})"` : ''} loading="lazy" decoding="async">` : `<span class="dot" style="background:${option.color}" aria-hidden="true"></span>`}<span class="balloon-option-name">${esc(option.name)}</span>
    <div class="qty"><button type="button" data-option-group="${group}" data-option-id="${option.id}" data-option-delta="-1" aria-label="Fewer ${esc(option.name)}" disabled>−</button>
      <output data-option-quantity="${group}:${option.id}">0</output>
      <button type="button" data-option-group="${group}" data-option-id="${option.id}" data-option-delta="1" aria-label="More ${esc(option.name)}">+</button></div></div>`;
  const step = (id, n, title, help, body, pill) => `<section class="bstep" id="${id}"><header><span class="n">${n}</span><h2>${title}</h2>${pill ? `<span class="pill-count" id="${id}-pill"></span>` : ''}</header><p class="help">${help}</p>${body}</section>`;

  function build() {
    const addonRow = a => `<label class="opt-row"><input type="checkbox" data-addon="${a.id}">${addonThumb(a) || (a.builderImage || a.image ? `<img class="addon-thumb" src="${esc(a.builderImage || a.image)}" alt="" width="48" height="48" loading="lazy" decoding="async">` : `<span class="addon-thumb addon-emoji" aria-hidden="true">${a.emoji}</span>`)}<span class="nm">${a.bestseller ? '<b class="addon-best">Bestseller</b>' : ''}${esc(a.name)}<small>${esc(a.note || '')}</small></span><span class="pr">${a.wasPrice ? `<del>${money(a.wasPrice)}</del> ` : ''}${a.price ? '+' + money(a.price) : 'Free'}</span></label>`;
    const addonRowWithChoices = a => `<div class="opt-wrap">${addonRow(a)}${a.choices ? `<div class="opt-choices" data-addon-choices="${a.id}" hidden>${choicesMarkup(a)}</div>` : ''}</div>`;
    const visibleAddons = ADDONS.slice(0, 4).map(addonRowWithChoices).join('');
    const hiddenAddons = ADDONS.slice(4).map(addonRowWithChoices).join('');
    const steps = [
      step('step-balloons', 1, 'Balloons', `Each colour comes in a bundle of ${BUNDLE}. Choose ${MAX_BUNDLES} bundles total across normal and metallic balloons; repeat colours as needed.`,
        `<div class="group-title">Normal balloons</div><div class="balloon-options" id="g-latex">${B.latex.map(o => quantityOption('latex', o)).join('')}</div>
         <div class="group-title">Metallic balloons</div><div class="balloon-options" id="g-metallic">${B.metallic.map(o => quantityOption('metallic', o)).join('')}</div>`, true),
      step('step-foil', 2, 'Foil shape balloons', `Choose up to ${B.foilMax} foil balloons. You may repeat a colour or shape.`, `<div class="balloon-options" id="g-foil">${B.foil.map(o => quantityOption('foil', o)).join('')}</div>`, true),
      step('step-hbd', 3, '‘HAPPY BIRTHDAY’ foil balloon', 'Choose a colour for the letters (16 inch).',
        `<div class="chips">${B.hbd.map(o => chip('hbd', o, false)).join('')}<button type="button" class="chip" data-grp="hbd" data-id="" aria-pressed="true">No thanks</button></div>`),
      step('step-numbers', 4, 'Number balloons', `${requestedMilestone && !editingKey ? `Age ${requestedMilestone} is preselected. Choose a colour to display it, or change the digits below. ` : ''}${B.numbers.sizeLabel}. Optional: +${money(B.numbers.singlePrice)} for 1 number or +${money(B.numbers.pairPrice)} for 2.`,
        `<div class="chips">${B.numbers.colors.map(o => chip('numColor', o, false)).join('')}<button type="button" class="chip" data-grp="numColor" data-id="" aria-pressed="true">No thanks</button></div>
         <div id="digits" hidden><div class="group-title">How many numbers?</div><div class="chips"><button type="button" class="chip" data-grp="numCount" data-id="1" aria-pressed="false">1 number · ${money(B.numbers.singlePrice)}</button><button type="button" class="chip" data-grp="numCount" data-id="2" aria-pressed="true">2 numbers · ${money(B.numbers.pairPrice)}</button></div>
         <div class="group-title">First number</div><div class="chips">${B.numbers.digits.map(d => `<button type="button" class="chip digit" data-grp="num1" data-id="${d}" aria-pressed="false">${d}</button>`).join('')}</div>
         <div id="secondNumber"><div class="group-title">Second number</div><div class="chips">${B.numbers.digits.map(d => `<button type="button" class="chip digit" data-grp="num2" data-id="${d}" aria-pressed="false">${d}</button>`).join('')}</div></div></div>`),
      step('step-background', 5, 'Foil background', `${B.background.note} · Free, in one colour (optional). Choose one of seven foil colours. Need more? Add optional extra pieces below at ${money(B.background.extraPrice)} per pc.`,
        `<div class="chips">${B.background.colors.map(o => chip('background', o, false)).join('')}<button type="button" class="chip" data-grp="background" data-id="" aria-pressed="true">No thanks</button></div>
         <div class="group-title">Extra pieces (optional) · ${money(B.background.extraPrice)} each, any colour, up to ${B.background.extraMax}</div><div class="balloon-options" id="g-extraBg">${B.background.colors.map(o => quantityOption('extraBg', o)).join('')}</div>`, true),
      step('step-fairy', 6, 'Fairy lights', `2 m set (2 pcs) · Free. Choose warm white or multicolour (optional).`,
        B.fairy.map(o => `<div class="stepper-row"><span class="nm"><img class="stepper-thumb" src="${esc(o.image)}" alt="" width="72" height="52" loading="lazy" decoding="async"><span>${esc(o.name)} <small>(2 pcs)</small></span></span><div class="qty"><button type="button" data-fl="-1" data-id="${o.id}" aria-label="Fewer ${esc(o.name)}" disabled>−</button><output id="fq-${o.id}">0</output><button type="button" data-fl="1" data-id="${o.id}" aria-label="More ${esc(o.name)}">+</button></div></div>`).join(''), true),
      step('step-addons', 7, 'Add-ons', 'Selected extras appear with your kit preview. The 15-piece balloon bundle adds 15 balloons to the setup.',
        `<div class="builder-addon-list">${visibleAddons}</div><div class="builder-addon-list" data-builder-addon-more hidden>${hiddenAddons}</div><button class="btn btn-white addon-show-more" type="button" data-toggle-builder-addons aria-expanded="false">Browse all ${ADDONS.length} add-ons</button><div id="bundleColorOptions" hidden><div class="group-title">Choose up to 5 colours for the 15-piece bundle</div><div class="chips" id="bundleColorChips">${[...B.latex, ...B.metallic].map(o => `<button type="button" class="chip" data-grp="bundleColor" data-id="${o.id}" aria-pressed="false">${o.image ? `<img class="choice-image" src="${esc(o.image)}" alt="" width="48" height="36" loading="lazy" decoding="async">` : `<span class="dot" style="background:${o.color}"></span>`}${esc(o.name)}</button>`).join('')}</div></div>`),
      step('step-layout', 8, 'Preview arrangement', 'Choose an inspiration-led placement for the live preview. These layouts are illustrative only and do not change your kit or price.',
        `<div class="layout-options">${B.layouts.map(arrangementOption).join('')}</div>`)
    ];
    $('#steps').innerHTML = steps.join('');
  }

  function sync() {
    const nb = bundles();
    $$('[data-option-group]').forEach(button => {
      const group = button.dataset.optionGroup, id = button.dataset.optionId, selected = state[group][id] || 0;
      const total = group === 'foil' ? count(state.foil) : group === 'extraBg' ? count(state.extraBg) : nb;
      const cap = group === 'foil' ? B.foilMax : group === 'extraBg' ? B.background.extraMax : MAX_BUNDLES;
      const output = $(`[data-option-quantity="${group}:${id}"]`);
      output.textContent = selected;
      button.disabled = Number(button.dataset.optionDelta) < 0 ? selected === 0 : total >= cap || (group === 'extraBg' && !state.background);
      button.closest('.balloon-option').classList.toggle('selected', selected > 0);
    });
    $$('[data-grp]').forEach(b => {
      const g = b.dataset.grp, id = b.dataset.id; let on = false;
      if (g === 'hbd') on = (state.hbd || '') === id;
      else if (g === 'numColor') on = (state.numColor || '') === id;
      else if (g === 'numCount') on = String(state.numCount) === id;
      else if (g === 'num1' || g === 'num2') on = state[g] === id;
      else if (g === 'background') on = (state.background || '') === id;
      else if (g === 'layout') on = state.layout === id;
      else if (g === 'bundleColor') on = !!state.bundleColors[id];
      b.setAttribute('aria-pressed', on);
      if (g === 'bundleColor') b.disabled = !on && Object.keys(state.bundleColors).length >= 5;
    });
    $('#bundleColorOptions').hidden = !state.addons[BALLOON_BUNDLE.id];
    $('#digits').hidden = !state.numColor;
    $('#secondNumber').hidden = !state.numColor || state.numCount !== 2;

    const pill = $('#step-balloons-pill'); pill.textContent = `${nb}/${MAX_BUNDLES} bundles · ${nb * BUNDLE} pcs`; pill.classList.toggle('full', nb === MAX_BUNDLES);
    const fp = $('#step-foil-pill'); fp.textContent = `${count(state.foil)}/${B.foilMax}`;
    const bp = $('#step-background-pill'); bp.textContent = `${count(state.extraBg)}/${B.background.extraMax} extra`;
    const lp = $('#step-fairy-pill'); lp.textContent = `${fairyTotal()}/${B.fairyMax}`;
    B.fairy.forEach(o => {
      const selected = state.fairy[o.id] || 0;
      $('#fq-' + o.id).textContent = selected;
      $(`[data-fl="1"][data-id="${o.id}"]`).disabled = selected >= 1 || fairyTotal() >= B.fairyMax;
      $(`[data-fl="-1"][data-id="${o.id}"]`).disabled = !(state.fairy[o.id] > 0);
    });
    const selectedFreeGroup = ADDONS.find(a => a.freeGroup && state.addons[a.id])?.freeGroup;
    $$('input[data-addon]').forEach(input => {
      const addon = find(ADDONS, input.dataset.addon);
      input.checked = !!state.addons[addon.id];
      input.disabled = Boolean(addon.freeGroup && selectedFreeGroup === addon.freeGroup && !state.addons[addon.id]);
    });
    $$('[data-addon-choices]').forEach(box => {
      const addon = find(ADDONS, box.dataset.addonChoices), picked = state.addonChoices[addon.id];
      box.hidden = !picked;
      if (picked) $$('[data-ac-group]', box).forEach(grp => $$('[data-ac-option]', grp).forEach(b => b.setAttribute('aria-pressed', String(picked[grp.dataset.acGroup] === b.dataset.acOption))));
    });

    $('#previewBox').innerHTML = preview();

    // summary + extras
    const parts = [];
    const balloonCount = nb * BUNDLE + (state.addons[BALLOON_BUNDLE.id] ? BALLOON_BUNDLE.balloonCount : 0);
    if (balloonCount) parts.push(`${balloonCount} balloons`);
    if (count(state.foil)) parts.push(`${count(state.foil)} foil`);
    if (state.hbd) parts.push('HBD banner');
    if (state.numColor) parts.push(`number ${state.numCount === 1 ? state.num1 || '?' : `${state.num1 || '?'}${state.num2 || '?'}`}`);
    if (state.background) parts.push(`foil background (${find(B.background.colors, state.background).name})${count(state.extraBg) ? ` + ${count(state.extraBg)} extra` : ''}`);
    if (parts.length && state.layout !== defaultLayout) parts.push(`${find(B.layouts, state.layout).name} preview`);
    $('#sumLine').textContent = parts.length ? parts.join(' · ') : 'Start choosing to build your kit';
    const extras = [];
    if (count(state.extraBg)) extras.push(`✨ ${count(state.extraBg)} extra foil background${count(state.extraBg) > 1 ? 's' : ''} (+${money(count(state.extraBg) * B.background.extraPrice)})`);
    B.fairy.forEach(o => { if (state.fairy[o.id]) extras.push(`💡 ${state.fairy[o.id]}× ${o.name} lights`); });
    const addonCards = Object.keys(state.addons).map(id => find(ADDONS, id));
    $('#extrasRow').innerHTML = `${extras.map(e => `<span class="preview-extra-chip">${esc(e)}</span>`).join('')}${addonCards.length ? `<div class="preview-addon-grid" aria-label="Selected add-ons">${addonCards.map(addon => `<div class="preview-addon-card">${addon.builderImage || addon.image ? `<img src="${esc(addon.builderImage || addon.image)}" alt="" width="46" height="46" loading="lazy" decoding="async">` : `<span class="preview-addon-emoji" aria-hidden="true">${addon.emoji}</span>`}<span class="preview-addon-copy"><strong>${esc(addonName(addon))}</strong><small>${addon.balloonCount ? `+${addon.balloonCount} balloons${addon.price ? ` · +${money(addon.price)}` : ''}` : addon.freeGroup ? 'Free review gift' : addon.price ? '+' + money(addon.price) : 'Included'}</small></span></div>`).join('')}</div>` : ''}`;

    // bar
    const c = check();
    $('#barPrice').textContent = money(price());
    $('#barNote').textContent = c.ok ? 'Looking good! Ready to add to cart.' : c.msg;
    $('#addKit').disabled = !c.ok;
  }

  function onClick(e) {
    const choice = e.target.closest('[data-ac-option]');
    if (choice) {
      const box = choice.closest('[data-addon-choices]');
      if (box && state.addonChoices[box.dataset.addonChoices]) { state.addonChoices[box.dataset.addonChoices][choice.closest('[data-ac-group]').dataset.acGroup] = choice.dataset.acOption; selectChoice(choice); sync(); }
      return;
    }
    const optionButton = e.target.closest('[data-option-delta]');
    if (optionButton && !optionButton.disabled) {
      const group = optionButton.dataset.optionGroup, id = optionButton.dataset.optionId;
      const next = (state[group][id] || 0) + Number(optionButton.dataset.optionDelta);
      if (next > 0) state[group][id] = next; else delete state[group][id];
      sync(); return;
    }
    const showMore = e.target.closest('[data-toggle-builder-addons]');
    if (showMore) {
      const more = $('[data-builder-addon-more]', $('#steps'));
      const expanded = showMore.getAttribute('aria-expanded') === 'true';
      more.hidden = expanded;
      showMore.setAttribute('aria-expanded', String(!expanded));
      showMore.textContent = expanded ? `Browse all ${ADDONS.length} add-ons` : 'Show fewer add-ons';
      return;
    }
    const b = e.target.closest('[data-grp]');
    if (b && !b.disabled) {
      const g = b.dataset.grp, id = b.dataset.id;
      if (g === 'hbd') state.hbd = id || null;
      else if (g === 'numColor') { state.numColor = id || null; if (!id) { state.num1 = state.num2 = null; } }
      else if (g === 'numCount') { state.numCount = Number(id); if (state.numCount === 1) state.num2 = null; }
      else if (g === 'num1' || g === 'num2') state[g] = id;
      else if (g === 'background') { state.background = id || null; if (!id) state.extraBg = {}; }
      else if (g === 'layout') state.layout = id;
      else if (g === 'bundleColor') {
        if (state.bundleColors[id]) delete state.bundleColors[id];
        else if (Object.keys(state.bundleColors).length < 5) state.bundleColors[id] = true;
      }
      sync(); return;
    }
    const f = e.target.closest('[data-fl]');
    if (f && !f.disabled) {
      const id = f.dataset.id, d = Number(f.dataset.fl); const v = (state.fairy[id] || 0) + d;
      if (v <= 0) delete state.fairy[id]; else if (v <= 1 && fairyTotal() + d <= B.fairyMax) state.fairy[id] = v;
      sync();
    }
  }
  function onChange(e) {
    const a = e.target.closest('[data-addon]'); if (!a) return;
    const addon = find(ADDONS, a.dataset.addon);
    if (a.checked) { state.addons[addon.id] = true; if (addon.choices) state.addonChoices[addon.id] = defaultChoices(addon); }
    else { delete state.addons[addon.id]; delete state.addonChoices[addon.id]; }
    sync();
  }

  function addToCart() {
    const c = check();
    if (!c.ok) { $('#' + c.step).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const names = (grp, arr) => Object.entries(grp).map(([id, quantity]) => `${quantity}× ${find(arr, id).name}`);
    const meta = [];
    if (count(state.metallic)) meta.push(`Metallic (${count(state.metallic) * BUNDLE}pcs): ${names(state.metallic, B.metallic).join(', ')}`);
    if (count(state.latex)) meta.push(`Classic/pastel (${count(state.latex) * BUNDLE}pcs): ${names(state.latex, B.latex).join(', ')}`);
    if (count(state.foil)) meta.push('Foil: ' + names(state.foil, B.foil).join(', '));
    if (state.hbd) meta.push(`'Happy Birthday' banner: ${find(B.hbd, state.hbd).name}`);
    if (state.numColor) meta.push(`Number balloons (${find(B.numbers.colors, state.numColor).name}): ${state.numCount === 1 ? state.num1 : `${state.num1}${state.num2}`}`);
    if (state.background) meta.push(`Foil background (2 pcs): ${find(B.background.colors, state.background).name}`);
    if (count(state.extraBg)) meta.push(`Extra foil backgrounds (${money(B.background.extraPrice)}/pc): ${names(state.extraBg, B.background.colors).join(', ')}`);
    meta.push(`Preview arrangement: ${find(B.layouts, state.layout).name}`);
    const fl = B.fairy.filter(o => state.fairy[o.id]).map(o => `${o.name} (${state.fairy[o.id]} set)`);
    if (fl.length) meta.push('Fairy lights: ' + fl.join(', '));
    const ad = Object.keys(state.addons).filter(id => id !== BALLOON_BUNDLE.id)
      .map(id => addonName(find(ADDONS, id)));
    if (ad.length) meta.push('Extras: ' + ad.join(', '));
    if (state.addons[BALLOON_BUNDLE.id]) {
      const bundleNames = Object.keys(state.bundleColors).map(id => (find(B.latex, id) || find(B.metallic, id))?.name).filter(Boolean);
      meta.push(`${BALLOON_BUNDLE.balloonCount} additional balloons (15-piece Balloon Bundle${bundleNames.length ? `: ${bundleNames.join(', ')}` : ''})`);
    }
    const allColors = [
      ...Object.entries(state.metallic).flatMap(([id, quantity]) => Array(quantity).fill(find(B.metallic, id).color)),
      ...Object.entries(state.latex).flatMap(([id, quantity]) => Array(quantity).fill(find(B.latex, id).color))
    ];
    const freeGroups = [...new Set(Object.keys(state.addons).map(id => find(ADDONS, id).freeGroup).filter(Boolean))];
    const item = { key: editingKey || 'custom-' + Date.now(), id: 'custom', name: 'Custom Kit', price: price(), emoji: '✨', colors: [allColors[0] || '#EE3B8B', allColors[1] || '#00C2CC'], meta, freeGroups, builderState: JSON.parse(JSON.stringify(state)) };
    if (editingKey) {
      if (!cart.update(editingKey, item)) return;
    } else cart.add(item);
    cart.open();
  }

  function reset() {
    state.metallic = {}; state.latex = {}; state.foil = {}; state.hbd = null; state.numColor = null; state.numCount = 2; state.num1 = state.num2 = null; state.background = null; state.extraBg = {}; state.layout = defaultLayout; state.fairy = {}; state.addons = {}; state.addonChoices = {}; state.bundleColors = {};
    $$('[data-addon]').forEach(c => c.checked = false); sync();
  }

  build();
  const prog = $('#progress'), groups = { 'step-balloons': 'step-balloons', 'step-foil': 'step-foil', 'step-hbd': 'step-foil', 'step-numbers': 'step-foil', 'step-background': 'step-fairy', 'step-fairy': 'step-fairy', 'step-addons': 'step-fairy', 'step-layout': 'step-fairy' };
  prog.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) $('#' + b.dataset.go).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const g = groups[en.target.id]; $$('[data-go]', prog).forEach(x => x.classList.toggle('active', x.dataset.go === g)); } }), { rootMargin: '-35% 0px -55% 0px' });
    Object.keys(groups).forEach(id => io.observe($('#' + id)));
  }
  $('#steps').addEventListener('click', onClick);
  $('#steps').addEventListener('change', onChange);
  $('#addKit').addEventListener('click', addToCart);
  $('#resetKit').addEventListener('click', reset);
  sync();
  if (requestedMilestone && location.hash === '#step-numbers') {
    requestAnimationFrame(() => $('#step-numbers').scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
});
