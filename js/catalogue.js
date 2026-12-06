/* Catalogue: tabs, kit cards, themed kit sheet with photo carousel, add-ons */
document.addEventListener('kg:ready', () => {
  const { $, $$, esc, money, imgBox, openModal, closeModal, cart, carousel, ICON, toast, choicesMarkup, readChoices, selectChoice, choiceLabel, toggleChoices, addonDisplayName, addonIcon, addonThumb, refreshThumb } = window.KG;
  const D = window.KG_DATA;

  const TABS = [['all', 'All'], ['standard', 'Standard'], ['premium', 'Premium'], ['custom', 'Custom'], ['addons', 'Add-ons']];
  let current = TABS.some(t => t[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'all';
  const POPULAR_THEMES = [
    { id: 'fancy-nancy', label: 'Fancy Nancy' },
    { id: 'monochrome', label: 'Monochrome' },
    { id: 'princess', label: 'She’s a Princess' }
  ];
  const priceTag = p => p === 0 ? 'Free' : '+' + money(p);
  const numberAddon = a => a.id === 'number-balloons';
  const addonPrice = (a, root) => numberAddon(a) && readChoices(a, root).count === '1' ? D.builder.numbers.singlePrice : a.price;
  const numberComplete = (a, root) => {
    if (!numberAddon(a)) return true;
    const pick = readChoices(a, root);
    return pick.colour != null && pick.number != null && (pick.count === '1' || pick.number2 != null);
  };
  const numberLabel = (a, root) => {
    const pick = readChoices(a, root), colour = a.choices[0].options.find(o => o.id === pick.colour).name;
    return `Colour: ${colour} · Number: ${pick.number}${pick.count === '2' ? pick.number2 : ''}`;
  };
  const syncNumberChoice = (a, root) => {
    if (!numberAddon(a)) return;
    $('[data-ac-group="number2"]', root).hidden = readChoices(a, root).count === '1';
  };
  const photoCount = k => (k.photos && k.photos.length ? k.photos.length : 1);
  const camera = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.500-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.500"/></svg>';

  function kitCard(k) {
    const photos = k.photos && k.photos.length ? k.photos : [{ src: k.image, caption: k.name }];
    const firstPhoto = Object.assign({}, k, { image: photos[0].src, name: `${k.name}: ${photos[0].caption}` });
    return `<article class="pcard" data-kit="${k.id}" data-photo-index="0" style="--ka:${k.accent || '#C9187A'}">
      <div class="pcard-media kit-card-gallery">
        <button class="pcard-photo-open" data-open aria-label="View ${esc(k.name)}">${imgBox(firstPhoto, 'tall')}</button>
        ${k.bestseller ? '<span class="bestseller-badge">Bestseller</span>' : ''}
        ${photos.length > 1 ? `<div class="kit-card-controls"><button class="kit-card-arrow prev" type="button" data-card-slide="-1" aria-label="Previous ${esc(k.name)} photo">‹</button><span class="photo-count">${camera}<span data-photo-count>1/${photoCount(k)}</span></span><button class="kit-card-arrow next" type="button" data-card-slide="1" aria-label="Next ${esc(k.name)} photo">›</button></div>` : ''}
      </div>
      <div class="pcard-body"><span class="tag ${k.tier}">${k.tier}</span><h3>${esc(k.name)}</h3><p>${esc(k.short)}</p>
        <div class="pcard-foot"><span class="price"><small>From</small> ${money(k.price)}</span><button class="btn btn-sm" data-open>View kit</button></div></div></article>`;
  }
  function customCard() {
    const k = D.customKit;
    return `<article class="pcard"><a class="pcard-media" href="build.html" style="display:block" aria-label="Design your custom kit">${imgBox(k, 'tall')}</a>
      <div class="pcard-body"><span class="tag exclusive">Exclusive</span><h3>${esc(k.name)}</h3><p>${esc(k.short)}</p>
        <div class="pcard-foot"><span class="price"><small>From</small> ${money(k.price)}</span><a class="btn btn-sm btn-teal" href="build.html">Design it</a></div></div></article>`;
  }
  function addonCard(a) {
    return `<article class="addon-card" data-addon="${a.id}">
      ${a.image ? `<img class="addon-image${a.group === 'special-foil' ? ' addon-image-special' : ''}" src="${esc(a.image)}" alt="${esc(a.name)}" width="110" height="100" loading="lazy" decoding="async">` : `<div class="em" aria-hidden="true">${a.emoji}</div>`}
      <div class="info">${a.bestseller ? '<span class="bestseller-badge">Bestseller</span>' : ''}<h3>${esc(a.name)}</h3><small>${esc(a.note || '')}</small>${a.choices ? `<div class="addon-choices">${choicesMarkup(a)}</div>` : ''}</div>
      <div class="addon-actions"><span class="price" data-addon-price>${a.wasPrice ? `<del>${money(a.wasPrice)}</del> ` : ''}${a.price === 0 ? 'Free' : money(a.price)}</span><button class="btn btn-sm btn-sun" data-add>Add</button></div></article>`;
  }
  function addonsMarkup() {
    const firstFoil = D.addons.findIndex(a => a.group === 'special-foil');
    const before = D.addons.slice(0, firstFoil);
    const foil = D.addons.filter(a => a.group === 'special-foil');
    const after = D.addons.slice(firstFoil + foil.length);
    return `<div class="addon-grid">${before.map(addonCard).join('')}</div>
      <h3 class="addon-subheading">Special Foil Balloons XL &amp; More</h3>
      <div class="addon-grid">${foil.concat(after).map(addonCard).join('')}</div>`;
  }

  function render() {
    let html = '';
    const byId = id => D.kits.find(k => k.id === id);
    if (current === 'all') {
      html += `<section class="cat-section" id="popular"><h2>Popular themes</h2><p class="sub">Our top three customer favourites, with the Custom Kit available separately.</p><div class="cat-grid">${POPULAR_THEMES.map(theme => kitCard(byId(theme.id))).join('')}${customCard()}</div></section>`;
      const more = D.kits.filter(k => !POPULAR_THEMES.some(theme => theme.id === k.id));
      html += `<section class="cat-section" id="more-themes"><h2>More themes</h2><div class="cat-grid">${more.map(kitCard).join('')}</div></section>`;
    }
    if (current === 'standard') html += `<section class="cat-section" id="standard"><h2>Standard Kits <small>From ${money(28)}</small></h2><p class="sub">Essential decorations and a coordinated balloon set, ready for your celebration.</p><div class="cat-grid">${D.kits.filter(k => k.tier === 'standard').map(kitCard).join('')}</div></section>`;
    if (current === 'premium') html += `<section class="cat-section" id="premium"><h2>Premium Kits <small>From ${money(32)}</small></h2><p class="sub">Elevated themes with expanded styling details.</p><div class="cat-grid">${[byId('fancy-nancy'), byId('y2k-baddie'), byId('princess'), byId('under-the-sea')].map(kitCard).join('')}</div></section>`;
    if (current === 'custom') html += `<section class="cat-section" id="custom"><h2>Custom Kit <small>From ${money(D.customKit.price)}</small></h2><p class="sub">Choose your colours, details and extras, then watch your setup come to life.</p><div class="cat-grid">${customCard()}<article class="pcard"><div class="pcard-media">${imgBox({ name: 'Custom Corporate / School Event + Set Up', emoji: '🏢', colors: ['#17C3CC', '#F0409A'] }, 'tall')}</div><div class="pcard-body"><span class="tag custom">Set-up from $150</span><h3>Custom Corporate / School Event + Set Up</h3><p>Limited availability. Tell us more and arrange a tailored setup and quotation via WhatsApp.</p><div class="pcard-foot"><span></span><a class="btn btn-sm btn-teal" href="${window.KG.waLink('Hi Kits & Giggles! I would like a quote for a Custom Corporate / School Event + Set Up.')}" target="_blank" rel="noopener">Tell us more, get a quote</a></div></div></article></div></section>`;
    if (current === 'addons') html += `<section class="cat-section" id="addons"><h2>Add-ons</h2><p class="sub">Little extras that make the party. You'll also be offered these when you pick a kit.</p>${addonsMarkup()}</section>`;
    $('#catalogue').innerHTML = html;
  }

  function renderTabs() {
    $('#tabs').innerHTML = TABS.map(t => `<button class="tab" role="tab" aria-selected="${t[0] === current}" data-tab="${t[0]}">${t[1]}</button>`).join('');
    const sel = $('.tab[aria-selected="true"]', $('#tabs')); if (sel && sel.scrollIntoView) sel.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    current = b.dataset.tab;
    history.replaceState(null, '', current === 'all' ? location.pathname : '#' + current);
    renderTabs(); render(); window.scrollTo({ top: $('#tabs').offsetTop - 70, behavior: 'smooth' });
  });

  $('#catalogue').addEventListener('click', e => {
    const slide = e.target.closest('[data-card-slide]');
    if (slide) {
      const card = slide.closest('[data-kit]');
      const k = D.kits.find(item => item.id === card.dataset.kit);
      const photos = k.photos && k.photos.length ? k.photos : [{ src: k.image, caption: k.name }];
      const index = (Number(card.dataset.photoIndex) + Number(slide.dataset.cardSlide) + photos.length) % photos.length;
      card.dataset.photoIndex = index;
      const image = $('.pcard-photo-open img', card);
      image.src = photos[index].src;
      image.alt = `${k.name}: ${photos[index].caption}`;
      $('[data-photo-count]', card).textContent = `${index + 1}/${photos.length}`;
      return;
    }
    const open = e.target.closest('[data-open]');
    if (open) { openKit(open.closest('[data-kit]').dataset.kit); return; }
    const fold = e.target.closest('[data-ac-toggle]');
    if (fold) { toggleChoices(fold); return; }
    const choice = e.target.closest('[data-ac-option]');
    if (choice) {
      selectChoice(choice);
      const card = choice.closest('[data-addon]'), a = D.addons.find(x => x.id === card.dataset.addon);
      syncNumberChoice(a, card);
      if (numberAddon(a)) $('[data-addon-price]', card).textContent = money(addonPrice(a, card));
      // collage photos give way to a clean picture of the chosen colour / number
      if (a.iconTemplate) { const img = $('.addon-image', card); img.src = addonIcon(a, readChoices(a, card)); img.classList.add('addon-image-icon'); }
      return;
    }
    const add = e.target.closest('[data-add]');
    if (add) {
      const card = add.closest('[data-addon]');
      const a = D.addons.find(x => x.id === card.dataset.addon);
      if (!numberComplete(a, card)) { toast('Choose a colour and all number digits.'); return; }
      const pick = numberAddon(a) ? numberLabel(a, card) : a.choices ? choiceLabel(a, readChoices(a, card), true) : '';
      cart.add({ id: 'addon-' + a.id, name: a.name, price: addonPrice(a, card), emoji: a.emoji, colors: ['#FBE3B8', '#F49AC1'], freeGroups: a.freeGroup ? [a.freeGroup] : [], meta: [a.note, pick].filter(Boolean) });
    }
  });

  /* ---------- theme carousel slides ---------- */
  function slides(k) {
    const out = [];
    const kitName = k.name.replace(/ Theme$/, '');
    const photos = k.photos && k.photos.length ? k.photos : [{ src: k.image, caption: k.name }];
    const boxItems = [
      k.id === 'monochrome' ? 'Foil fringe curtain backdrop (2 pcs)' : 'Foil fringe curtain backdrop',
      'Happy Birthday foil balloons',
      `${kitName} themed balloons`,
      'Set-unique special balloons',
      'Glue dots & fairy lights'
    ];
    if (k.photos && k.photos.length) photos.forEach((p, i) => out.push(`<figure class="kc-slide photo"><img src="${esc(p.src)}" alt="${esc(k.name + ': ' + p.caption)}" width="400" height="500" ${i ? 'loading="lazy"' : ''} decoding="async"><figcaption>${esc(p.caption)}</figcaption></figure>`));
    else out.push(`<figure class="kc-slide photo">${imgBox(k, 'fill')}</figure>`);
    if (k.video) out.push(`<figure class="kc-slide video"><video controls playsinline preload="none" poster="${esc(photos[0].src)}" aria-label="${esc(k.name)} video"><source src="${esc(k.video)}" type="video/mp4">Your browser does not support video playback.</video><figcaption>${esc(k.name)} video</figcaption></figure>`);

    out.push(`<figure class="kc-slide info"><div class="info-card"><h3>Theme palette</h3>
      <div class="swatches">${(k.palette || []).map(p => `<span class="sw"><i style="background:${p[1]}"></i>${esc(p[0])}</span>`).join('')}</div>
      <p>${esc(k.short)} ${esc(k.desc)}</p></div></figure>`);

    out.push(`<figure class="kc-slide info"><div class="info-card"><h3>Before you start</h3>
      <h4>In the box</h4><ul class="mini-list">${boxItems.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
      <h4>Bring along</h4><ul class="mini-list plain"><li>Extra Tape</li><li>Scissors</li><li>Balloon Pump (or add one below)</li><li>Some friends to help :)</li></ul></div></figure>`);

    out.push(`<figure class="kc-slide info"><div class="info-card"><h3>Set up in five steps</h3>
      <ol class="step-list"><li>Hang the foil curtain using the attached double-sided tape. Reinforce with glue dots.</li><li>Stretch and inflate the balloons, then tie a knot. Do not overinflate.</li><li>Inflate and string together the ‘HAPPY BIRTHDAY’ balloons. Tape the ends of the string to the wall.</li><li>Add the finishing touches: fairy lights, special balloons and table set-up.</li><li>Take photos and enjoy your party!</li></ol>
      <p class="fine">Visit our <a href="instructions.html">setup instructions</a> for more guidance.</p></div></figure>`);

    const picks = ['balloon-pump', 'balloon-ribbon', 'birthday-candles'].map(id => D.addons.find(a => a.id === id)).filter(Boolean);
    out.push(`<figure class="kc-slide info"><div class="info-card"><h3>Goes well with</h3>
      <ul class="addon-mini">${picks.map(a => `<li><span aria-hidden="true">${a.emoji}</span><span>${esc(a.name)}<small>${esc(a.note || '')}</small></span><b>${priceTag(a.price)}</b></li>`).join('')}</ul>
      <p class="fine">Tick any extras on the right to add them.</p></div></figure>`);
    return out.join('');
  }

  const chevron = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

  function openKit(id) {
    const k = D.kits.find(x => x.id === id); if (!k) return;
    let qty = 1;
    const sheet = openModal(`
      <div class="kit-layout">
        <div class="kit-gallery kc" data-carousel>
          <div class="kc-track" tabindex="0" role="region" aria-label="${esc(k.name)} photos, video and details">${slides(k)}</div>
          <button class="kc-arrow prev" type="button" aria-label="Previous">${chevron('M15 5l-7 7 7 7')}</button>
          <button class="kc-arrow next" type="button" aria-label="Next">${chevron('M9 5l7 7-7 7')}</button>
          <div class="kc-bar"><div class="kc-dots"></div><span class="kc-count"></span></div>
        </div>
        <div class="kit-info">
          <div class="sheet-body">
            <span class="tag ${k.tier}">${k.tier} kit</span>
            <h2>${esc(k.name)}</h2>
            <p class="price kit-price">${money(k.price)}</p>
            <p>${esc(k.desc)}</p>
            <h3>What's inside</h3>
            <ul class="check-list">${k.inclusions.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
            <h3>Add something extra</h3>
            ${D.addons.map(a => `<div class="opt-wrap" data-addon-wrap="${a.id}"><label class="opt-row"><input type="checkbox" value="${a.id}">${addonThumb(a) || (a.image ? `<img class="addon-thumb" src="${esc(a.image)}" alt="" width="48" height="48" loading="lazy" decoding="async">` : `<span class="addon-thumb addon-emoji" aria-hidden="true">${a.emoji}</span>`)}<span class="nm">${a.bestseller ? '<b class="addon-best">Bestseller</b>' : ''}${esc(a.name)}<small>${esc(a.note || '')}</small></span><span class="pr" data-addon-price>${a.wasPrice ? `<del>${money(a.wasPrice)}</del> ` : ''}${priceTag(a.price)}</span></label>${a.choices ? `<div class="opt-choices" hidden>${choicesMarkup(a)}</div>` : ''}</div>`).join('')}
          </div>
          <div class="sheet-foot">
            <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><output id="kq">1</output><button data-q="1" aria-label="Increase">+</button></div>
            <button class="btn" id="kitAdd">Add to cart</button>
          </div>
        </div>
      </div>`, 'kit-sheet');
    sheet.style.setProperty('--k1', k.colors[0]); sheet.style.setProperty('--k2', k.colors[1]); sheet.style.setProperty('--ka', k.accent || '#C9187A');
    carousel($('[data-carousel]', sheet));

    const checks = () => $$('input[type=checkbox]:checked', sheet).map(c => D.addons.find(a => a.id === c.value));
    const addonWrap = a => sheet.querySelector(`[data-addon-wrap="${a.id}"]`);
    const total = () => k.price + checks().reduce((s, a) => s + addonPrice(a, addonWrap(a)), 0);
    const refresh = () => { $('#kq', sheet).textContent = qty; $('#kitAdd', sheet).textContent = 'Add to cart · ' + money(total() * qty); };
    refresh();
    sheet.addEventListener('change', e => {
      const input = e.target.closest('input[type="checkbox"]');
      if (input && input.checked) {
        const selected = D.addons.find(a => a.id === input.value);
        if (selected.freeGroup) {
          $$('input[type="checkbox"]', sheet).forEach(other => {
            const addon = D.addons.find(a => a.id === other.value);
            if (other !== input && addon.freeGroup === selected.freeGroup) other.checked = false;
          });
        }
      }
      if (input) { const box = input.closest('[data-addon-wrap]').querySelector('.opt-choices'); if (box) box.hidden = !input.checked; }
      refresh();
    });
    sheet.addEventListener('click', e => {
      const fold = e.target.closest('[data-ac-toggle]');
      if (fold) { toggleChoices(fold); return; }
      const choice = e.target.closest('[data-ac-option]'); if (!choice) return;
      selectChoice(choice);
      const wrap = choice.closest('[data-addon-wrap]'), addon = D.addons.find(a => a.id === wrap.dataset.addonWrap);
      syncNumberChoice(addon, wrap);
      if (numberAddon(addon)) $('[data-addon-price]', wrap).textContent = priceTag(addonPrice(addon, wrap));
      refreshThumb(addon, wrap); refresh();
    });
    const addonLabel = a => {
      return numberAddon(a) ? `${a.name} (${numberLabel(a, addonWrap(a))})` : a.choices ? addonDisplayName(a, readChoices(a, addonWrap(a))) : a.name;
    };
    $$('[data-q]', sheet).forEach(b => b.addEventListener('click', () => { qty = Math.max(1, Math.min(20, qty + Number(b.dataset.q))); refresh(); }));
    $('#kitAdd', sheet).addEventListener('click', () => {
      const ex = checks();
      if (ex.some(a => !numberComplete(a, addonWrap(a)))) { toast('Choose a colour and all number digits.'); return; }
      cart.add({ id: k.id, name: k.name, price: total(), qty, emoji: k.emoji, colors: k.colors, freeGroups: [...new Set(ex.map(a => a.freeGroup).filter(Boolean))], meta: ex.length ? ['Add-ons: ' + ex.map(addonLabel).join(', ')] : [] });
      closeModal();
    });
  }

  renderTabs(); render();
  const hashKit = D.kits.find(k => k.id === location.hash.slice(1)); if (hashKit) openKit(hashKit.id);
});
