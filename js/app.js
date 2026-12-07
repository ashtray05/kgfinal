/* ============================================================
   KITS & GIGGLES — CORE (layout, cart, modal, forms)
   ============================================================ */
(function () {
  'use strict';
  /* compat: small polyfills for older iOS Safari / Chrome (Element.scrollTo/scrollBy need Safari 14+, replaceChildren needs Safari 14+/Chrome 86+) */
  if (!Element.prototype.scrollTo) Element.prototype.scrollTo = function (x, y) { if (typeof x === 'object' && x) { if (x.left != null) this.scrollLeft = x.left; if (x.top != null) this.scrollTop = x.top; } else { this.scrollLeft = x; this.scrollTop = y; } };
  if (!Element.prototype.scrollBy) Element.prototype.scrollBy = function (x, y) { if (typeof x === 'object' && x) { this.scrollLeft += x.left || 0; this.scrollTop += x.top || 0; } else { this.scrollLeft += x || 0; this.scrollTop += y || 0; } };
  if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function () { while (this.firstChild) this.removeChild(this.firstChild); for (let i = 0; i < arguments.length; i++) this.appendChild(typeof arguments[i] === 'string' ? document.createTextNode(arguments[i]) : arguments[i]); };
  const C = window.KG_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const waLink = text => 'https://wa.me/' + C.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');

  const ICON = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.5L20.5 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    guide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.500 5.500C5.500 4.300 9 4.500 12 6.500c3-2 6.500-2.200 9.500-1v13c-3-1.200-6.500-1-9.500 1-3-2-6.500-2.200-9.500-1z"/><path d="M12 6.500v13"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.4 1.7 3.9 4 4.1v3.1c-1.5.1-2.9-.4-4-1.1v6.2c0 3.2-2.4 5.7-5.6 5.7-3 0-5.4-2.4-5.4-5.4 0-3.3 2.8-5.8 6.2-5.3v3.2c-1.4-.4-3 .6-3 2.1 0 1.2 1 2.2 2.2 2.2 1.3 0 2.3-1 2.3-2.5V3h3.3z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-1.400-.7-2.300-1.200-3.200-2.800-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.8.800-1.100 1.700-1.100 2.700.1 1.100.6 2.100 1.300 3 1.400 1.800 3.200 3.200 5.400 3.900.8.300 1.500.3 2 .2.600-.1 1.800-.7 2-1.400.3-.7.300-1.300.2-1.400-.1-.100-.3-.2-.5-.3z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.500 7.500l8.500 6 8.500-6"/></svg>'
  };

  /* ---------- helpers exposed to page scripts ---------- */
  function imgBox(item, cls) {
    const c = item.colors || ['#EE3B8B', '#00C2CC'];
    return `<div class="ph ${cls || ''}" style="--c1:${c[0]};--c2:${c[1]}"><span class="ph-emoji" aria-hidden="true">${item.emoji || '🎈'}</span><span class="ph-label">Photo coming soon</span>` +
      (item.image ? `<img src="${esc(item.image)}" alt="${esc(item.name || item.caption || '')}" width="400" height="500" loading="lazy" decoding="async" onerror="this.remove()">` : '') + `</div>`;
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------- layout ---------- */
  const NI = {
    home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
    catalogue: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    build: '<path d="M12 3l1.9 5.4L19.500 10l-5.600 1.900L12 17.500l-1.900-5.600L4.500 10l5.600-1.600z"/><path d="M19 16v4M17 18h4"/>',
    instructions: '<rect x="3" y="5" width="18" height="14" rx="3.500"/><path d="M10.500 9.500v5l4.200-2.500z"/>',
    corporate: '<rect x="3" y="7" width="18" height="13" rx="2.500"/><path d="M9 7V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V7M3 13h18"/>',
    contact: '<path d="M21 12a8 8 0 0 1-11.600 7.100L4 20.500l1.300-4.600A8 8 0 1 1 21 12z"/>'
  };
  const NAV = [['home', 'index.html', 'Home', 'Start here'], ['catalogue', 'catalogue.html', 'Catalogue', 'Themed kits & add-ons'], ['build', 'build.html', 'Build Your Own', 'Design a custom kit'], ['instructions', 'instructions.html', 'Setup Instructions', 'Videos & step-by-step help'], ['corporate', 'corporate.html', 'Corporate', 'Events & brand styling'], ['contact', 'contact.html', 'Contact', 'About us & enquiries']];
  const navIcon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${NI[k]}</svg>`;
  const TEAM_VIDEOS = [
    { src: 'videos/team/kit-compilation.mp4', title: 'Kit compilation' },
    { src: 'videos/team/innopoly-booth-tour.mp4', title: 'Innopoly booth tour' },
    { src: 'videos/team/kit-setup-service-vlog.mp4', title: 'Kit setup service vlog' },
    { src: 'videos/team/packing-your-order.mp4', title: 'Packing your order' },
    { src: 'videos/team/asmr-order-packing.mp4', title: 'ASMR order packing' }
  ];

  function renderLayout() {
    const page = document.body.dataset.page;
    $('#site-header').innerHTML = `
    <div class="site-chrome">
      <div class="announcement-bar" role="status"><strong>Free SG doorstep delivery for orders over $40</strong></div>
      <header class="site-header"><div class="container hdr">
      <a class="brand" href="index.html" aria-label="Kits &amp; Giggles home"><img src="images/brand/lordicon-kg.png" alt="Kits &amp; Giggles" width="69" height="46"></a>
      <nav class="nav" id="nav" aria-label="Main">
        ${NAV.map(n => `<a class="nav-link ${n[0] === page ? 'active' : ''}" href="${n[1]}" ${n[0] === page ? 'aria-current="page"' : ''}><span class="ni" aria-hidden="true">${navIcon(n[0])}</span><span class="nt"><b>${n[2]}</b> <small>${n[3]}</small></span></a>`).join('')}
        <div class="nav-foot">
          <a class="btn btn-block" href="build.html">Build your own kit</a>
          <a class="btn btn-white btn-block" href="${waLink('Hi Kits & Giggles! I have a question.')}" target="_blank" rel="noopener">${ICON.wa}Chat on WhatsApp</a>
        </div>
      </nav>
      <div class="hdr-actions">
        <a class="btn btn-sm hdr-cta" href="build.html">Build your kit</a>
        <a class="icon-btn guide-btn" href="instructions.html" aria-label="Setup instructions" title="Setup instructions" ${page === 'instructions' ? 'aria-current="page"' : ''}>${ICON.guide}</a>
        <button class="icon-btn" id="cartBtn" aria-label="Open cart">${ICON.cart}<span class="badge" id="cartCount">0</span></button>
        <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
      </div>
    </div></header><div class="nav-scrim" id="navScrim"></div></div>`;

    $('#site-footer').innerHTML = `
    <footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html"><img src="images/logo-mark.png" alt="Kits &amp; Giggles" width="1080" height="1350" loading="lazy" decoding="async"></a>
          <p>Coordinated DIY kits and professional styling for celebrations and corporate events across Singapore.</p>
          <div class="foot-social">
            <a href="${esc(C.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
            <a href="${esc(C.tiktok)}" target="_blank" rel="noopener" aria-label="TikTok">${ICON.tt}</a>
            <a href="${waLink('')}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>
          </div>
        </div>
        <div><h2>Explore</h2><ul>${NAV.map(n => `<li><a href="${n[1]}">${n[2]}</a></li>`).join('')}</ul></div>
        <div><h2>Contact us</h2><ul>
          <li><a href="${waLink('')}" target="_blank" rel="noopener">WhatsApp ${esc(C.whatsappDisplay)}</a></li>
          <li><a href="${esc(C.instagram)}" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="${esc(C.tiktok)}" target="_blank" rel="noopener">TikTok</a></li>
          <li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>
        </ul></div>
      </div>
      <div class="copyright">© ${new Date().getFullYear()} Kits &amp; Giggles. All rights reserved.</div>
    </div></footer>`;

    document.body.insertAdjacentHTML('beforeend', `
      <a class="wa-float" href="${waLink('Hi Kits & Giggles! I would like to enquire about an event or party kit.')}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${ICON.wa}</a>
      <div class="overlay" id="overlay"></div>
      <aside class="drawer" id="drawer" aria-hidden="true" role="dialog" aria-label="Your cart">
        <div class="drawer-head"><h2 id="drawerTitle">Your cart</h2><button class="icon-btn" id="drawerClose" aria-label="Close cart">${ICON.close}</button></div>
        <div class="drawer-body" id="drawerBody"></div>
        <div class="drawer-foot" id="drawerFoot"></div>
      </aside>
      <div class="modal" id="modal" role="dialog" aria-modal="true"><div class="sheet" id="sheet"></div></div>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>`);

    const menuBtn = $('#menuBtn'), nav = $('#nav'), scrim = $('#navScrim');
    const setMenu = open => {
      nav.classList.toggle('open', open); scrim.classList.toggle('show', open);
      menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menuBtn.innerHTML = open ? ICON.close : ICON.menu; document.body.classList.toggle('locked', open);
      if (open) document.documentElement.classList.remove('hdr-hidden');
    };
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    scrim.addEventListener('click', () => setMenu(false));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    window.addEventListener('resize', () => { if (innerWidth >= 900) setMenu(false); });
    $('#cartBtn').addEventListener('click', () => { setMenu(false); cart.open(); });
    $('#drawerClose').addEventListener('click', () => cart.close());
    $('#overlay').addEventListener('click', () => { cart.close(); });
    $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); closeModal(); cart.close(); } });
  }

  /* ---------- modal ---------- */
  function openModal(html, cls) {
    const sheet = $('#sheet');
    sheet.removeAttribute('style'); sheet.className = 'sheet' + (cls ? ' ' + cls : '');
    sheet.innerHTML = `<button class="icon-btn sheet-close" aria-label="Close" data-modal-close>${ICON.close}</button>` + html;
    $('#modal').classList.add('open'); document.body.classList.add('locked'); sheet.scrollTop = 0;
    sheet.querySelectorAll('[data-modal-close]').forEach(b => b.addEventListener('click', closeModal));
    return sheet;
  }
  function closeModal() {
    $('#modal').classList.remove('open');
    if (!$('#drawer').classList.contains('open')) document.body.classList.remove('locked');
  }

  /* ---------- cart ---------- */
  const KEY = 'kg_cart_v1';
  const FREE_DELIVERY_THRESHOLD = 40;
  const DELIVERY_FEE = 5;
  const STANDARD_LEAD_TIME_DAYS = 3;
  const SHORT_NOTICE_FEES = { 1: 10, 2: 5 };
  const isFreeAddonProduct = item => item.id.startsWith('addon-') && item.price === 0;
  const itemFreeGroups = item => {
    const groups = new Set(item.freeGroups || []);
    const addonData = window.KG_DATA.addons;
    const addonIds = item.id.startsWith('addon-') ? [item.id.slice(6)] : Object.keys(item.builderState?.addons || {});
    addonIds.forEach(id => {
      const addon = addonData.find(option => option.id === (id === 'hbd-headband' ? 'tiara' : id));
      if (addon?.freeGroup) groups.add(addon.freeGroup);
    });
    return [...groups];
  };
  const cart = {
    items: [], view: 'list', lastOrder: null,
    load() {
      try { this.items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { this.items = []; }
      this.items.forEach(item => {
        if (isFreeAddonProduct(item) && item.qty !== 1) item.qty = 1;
        const groups = itemFreeGroups(item);
        if (groups.length) item.freeGroups = groups;
      });
    },
    save() { try { localStorage.setItem(KEY, JSON.stringify(this.items)); } catch (e) { /* private mode */ } this.render(); },
    count() { return this.items.reduce((a, i) => a + i.qty, 0); },
    subtotal() { return this.items.reduce((a, i) => a + i.price * i.qty, 0); },
    add(item) {
      const freeAddon = isFreeAddonProduct(item);
      if (freeAddon) item = Object.assign({}, item, { qty: 1 });
      const key = item.key || item.id + '|' + JSON.stringify(item.meta || []);
      const ex = this.items.find(i => i.key === key);
      const groups = itemFreeGroups(item);
      if (groups.some(group => this.items.some(existing => itemFreeGroups(existing).includes(group)))) {
        toast('Only one free review gift can be added per order.');
        return;
      }
      if (freeAddon && this.items.some(i => isFreeAddonProduct(i) && i.id === item.id)) {
        toast(`Only one free ${item.name} can be added per order.`);
        return;
      }
      if (ex) ex.qty += item.qty || 1; else this.items.push(Object.assign({ qty: 1 }, item, { key }));
      this.save(); toast('Added to cart 🎈');
      const badge = $('#cartCount'); badge.classList.remove('show'); void badge.offsetWidth; badge.classList.add('show');
    },
    setQty(key, q) {
      const i = this.items.find(x => x.key === key); if (!i) return;
      if (isFreeAddonProduct(i) && q > 1) { toast(`Only one free ${i.name} can be added per order.`); return; }
      if (itemFreeGroups(i).length && q > 1) { toast('A free review gift is limited to one per order.'); return; }
      if (q < 1) this.remove(key); else { i.qty = q; this.save(); }
    },
    update(key, item) {
      const index = this.items.findIndex(i => i.key === key);
      if (index < 0) { toast('This kit is no longer in your cart'); return false; }
      const groups = itemFreeGroups(item);
      if (groups.some(group => this.items.some((existing, i) => i !== index && itemFreeGroups(existing).includes(group)))) {
        toast('Only one free review gift can be added per order.');
        return false;
      }
      this.items[index] = Object.assign({}, item, { key, qty: this.items[index].qty });
      this.save(); toast('Custom kit updated 🎈'); return true;
    },
    remove(key) { this.items = this.items.filter(i => i.key !== key); this.save(); },
    clear() { this.items = []; this.save(); },
    open(view) { this.view = view || 'list'; this.render(); $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#overlay').classList.add('show'); document.body.classList.add('locked'); },
    close() { $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#overlay').classList.remove('show'); if (!$('#modal').classList.contains('open')) document.body.classList.remove('locked'); },
    orderText(f) {
      const lines = ['Hi Kits & Giggles! I would like to place an order 🎈', ''];
      this.items.forEach(i => {
        lines.push(`• ${i.qty} × ${i.name} — ${money(i.price * i.qty)}`);
        (i.meta || []).forEach(m => lines.push('    - ' + m));
      });
      const fee = f ? this.leadTimeFee(f.date) : 0;
      lines.push('', 'Subtotal: ' + money(this.subtotal()));
      if (f) {
        const delivery = this.deliveryFee(f.fulfilment);
        lines.push(f.fulfilment === 'Delivery' ? 'Delivery: ' + (delivery ? money(delivery) : 'Free') : 'Self-collection: Free');
      }
      if (f && fee) lines.push('Short-notice surcharge: ' + money(fee));
      lines.push('Total: ' + money(this.subtotal() + (f ? this.deliveryFee(f.fulfilment) : 0) + fee), '');
      if (f) {
        lines.push('Name: ' + f.name, 'Phone: ' + f.phone);
        if (f.email) lines.push('Email: ' + f.email);
        lines.push('Delivery / collection: ' + f.fulfilment);
        if (f.date) lines.push('Need kit latest by: ' + f.date);
        if (f.notes) lines.push('Notes: ' + f.notes);
      }
      return lines.join('\n');
    },
    render() {
      const n = this.count(), b = $('#cartCount');
      if (b) { b.textContent = n; b.classList.toggle('show', n > 0); }
      const body = $('#drawerBody'), foot = $('#drawerFoot'), title = $('#drawerTitle');
      if (!body) return;
      if (this.view === 'done') {
        title.textContent = 'Thank you!';
        body.innerHTML = `<div class="empty"><div class="big">🎉</div><h3>We got your order!</h3><p>We'll message you shortly to confirm the details and payment.</p></div>`;
        foot.innerHTML = `<a class="btn btn-teal btn-block" target="_blank" rel="noopener" href="${waLink(this.lastOrder || '')}">Message us on WhatsApp</a><button class="btn btn-white btn-block" style="margin-top:10px" id="doneClose">Keep browsing</button>`;
        $('#doneClose').onclick = () => this.close(); return;
      }
      if (this.view === 'checkout' && this.items.length) { this.renderCheckout(); return; }
      this.view = 'list'; title.textContent = 'Your cart';
      if (!this.items.length) {
        body.innerHTML = `<div class="empty"><div class="big">🛍️</div><h3>Your cart is empty</h3><p>Explore the catalogue or create a kit tailored to your celebration.</p></div>`;
        foot.innerHTML = `<a class="btn btn-block" href="catalogue.html">Browse kits</a>`; return;
      }
      body.innerHTML = this.items.map(i => {
        const c = i.colors || ['#EE3B8B', '#00C2CC'];
        const restrictedQty = isFreeAddonProduct(i) || itemFreeGroups(i).length > 0;
        return `<div class="cart-item" data-key="${esc(i.key)}">
          <div class="cart-thumb" style="--c1:${c[0]};--c2:${c[1]}" aria-hidden="true">${i.emoji || '🎈'}</div>
          <div><h4>${esc(i.name)}</h4><div class="meta">${(i.meta || []).map(m => `<div>${esc(m)}</div>`).join('')}</div>
            <div class="qty"><button data-act="dec" aria-label="Decrease quantity">−</button><output>${i.qty}</output><button data-act="inc" ${restrictedQty ? 'disabled aria-label="Only one free gift per order"' : 'aria-label="Increase quantity"'}>+</button></div></div>
          <div class="rt"><strong>${money(i.price * i.qty)}</strong>${i.id === 'custom' ? '<button class="link-btn" data-act="edit">Edit kit</button>' : ''}<button class="link-btn" data-act="rm">Remove</button></div></div>`;
      }).join('');
      foot.innerHTML = `<div class="totals"><span>Subtotal</span><span>${money(this.subtotal())}</span></div><button class="btn btn-block" id="toCheckout">Checkout</button><p class="note">Delivery / collection details are confirmed with you after ordering.</p>`;
      $('#toCheckout').onclick = () => { this.view = 'checkout'; this.render(); };
      body.onclick = e => {
        const btn = e.target.closest('[data-act]'); if (!btn) return;
        const key = btn.closest('.cart-item').dataset.key, it = this.items.find(x => x.key === key);
        if (btn.dataset.act === 'inc') this.setQty(key, it.qty + 1);
        if (btn.dataset.act === 'dec') this.setQty(key, it.qty - 1);
        if (btn.dataset.act === 'rm') this.remove(key);
        if (btn.dataset.act === 'edit') { this.close(); window.location.href = 'build.html?edit=' + encodeURIComponent(key); }
      };
    },
    renderCheckout() {
      $('#drawerTitle').textContent = 'Checkout';
      const body = $('#drawerBody'), foot = $('#drawerFoot');
      const minDate = this.nextWorkingDays(1);
      body.innerHTML = `<button class="link-btn" id="backCart" style="margin-bottom:10px">← Back to cart</button>
      <form class="form" id="checkoutForm" novalidate>
        <div class="field"><label for="co-name">Name *</label><input id="co-name" name="name" required autocomplete="name"></div>
        <div class="field"><label for="co-phone">WhatsApp / phone *</label><input id="co-phone" name="phone" type="tel" inputmode="tel" required autocomplete="tel" placeholder="8123 4567"></div>
        <div class="field"><label for="co-email">Email</label><input id="co-email" name="email" type="email" autocomplete="email"></div>
        <div class="field"><label for="co-ful">Delivery or self-collect?</label><select id="co-ful" name="fulfilment"><option>Delivery</option><option>Self-collect</option></select></div>
        <div class="field"><label for="co-date">Need kit latest by *</label><input id="co-date" name="date" type="date" min="${minDate}" required>
          <div class="lead-time-guide"><span class="lead-time-safe">${STANDARD_LEAD_TIME_DAYS}+ working days: no short-notice fee</span><span class="lead-time-two">2 working days: +${money(SHORT_NOTICE_FEES[2])}</span><span class="lead-time-one">Next working day: +${money(SHORT_NOTICE_FEES[1])}</span></div>
          <div class="lead-time-status safe" id="leadTimeStatus" role="status" aria-live="polite">Please allow at least ${STANDARD_LEAD_TIME_DAYS} working days' notice where possible.</div>
        </div>
        <div class="field"><label for="co-notes">Address / notes</label><textarea id="co-notes" name="notes" placeholder="Delivery address, theme requests, anything we should know"></textarea></div>
        <input class="hp" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
      </form>
      <p class="note">No payment is taken on this site. We'll confirm your order and payment details with you personally.</p>`;
      foot.innerHTML = `<div id="deliveryNotice">${this.deliveryNotice('Delivery')}</div>
        <div class="checkout-summary">
          <div class="checkout-line"><span>Subtotal</span><span>${money(this.subtotal())}</span></div>
          <div class="checkout-line" id="deliveryFeeRow"><span>Delivery</span><span id="deliveryFeeAmount"></span></div>
          <div class="checkout-line short-notice-row" id="shortNoticeRow" hidden><span>Short-notice surcharge</span><span id="shortNoticeAmount"></span></div>
          <div class="checkout-line total"><span>Total</span><span id="checkoutTotal">${money(this.subtotal())}</span></div>
        </div>
        <button class="btn btn-block" id="placeOrder">Send my order</button>`;
      $('#backCart').onclick = () => { this.view = 'list'; this.render(); };
      $('#placeOrder').onclick = () => this.placeOrder();
      $('#co-ful').addEventListener('change', () => this.updateCheckoutSummary());
      $('#co-date').addEventListener('input', () => this.updateCheckoutSummary());
      this.updateCheckoutSummary();
    },
    deliveryNotice(fulfilment) {
      if (fulfilment !== 'Delivery') return '';
      if (this.subtotal() > FREE_DELIVERY_THRESHOLD) return '<div class="delivery-notice eligible">You are eligible for Free Doorstep Delivery</div>';
      const remaining = Math.round((FREE_DELIVERY_THRESHOLD + 0.01 - this.subtotal()) * 100) / 100;
      return `<div class="delivery-notice partial">$${DELIVERY_FEE} delivery · $${remaining.toFixed(2)} more for free doorstep delivery</div>`;
    },
    deliveryFee(fulfilment) {
      return fulfilment === 'Delivery' && this.subtotal() <= FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
    },
    workingDaysUntil(dateValue) {
      if (!dateValue) return null;
      const [year, month, day] = dateValue.split('-').map(Number);
      const target = new Date(year, month - 1, day, 12);
      if (Number.isNaN(target.getTime())) return null;
      const current = new Date(); current.setHours(12, 0, 0, 0);
      let days = 0;
      while (current < target) {
        current.setDate(current.getDate() + 1);
        if (current.getDay() !== 0 && current.getDay() !== 6) days++;
      }
      return days;
    },
    leadTimeFee(dateValue) {
      return SHORT_NOTICE_FEES[this.workingDaysUntil(dateValue)] || 0;
    },
    updateCheckoutSummary() {
      const dateValue = $('#co-date').value, days = this.workingDaysUntil(dateValue), fee = this.leadTimeFee(dateValue);
      const status = $('#leadTimeStatus');
      if (days === 1) {
        status.className = 'lead-time-status urgent';
        status.textContent = `Next working day — +${money(SHORT_NOTICE_FEES[1])} short-notice surcharge.`;
      } else if (days === 2) {
        status.className = 'lead-time-status soon';
        status.textContent = `2 working days' notice — +${money(SHORT_NOTICE_FEES[2])} short-notice surcharge.`;
      } else if (days >= STANDARD_LEAD_TIME_DAYS) {
        status.className = 'lead-time-status safe';
        status.textContent = `${days} working days' notice — no short-notice surcharge.`;
      } else {
        status.className = 'lead-time-status safe';
        status.textContent = `Please allow at least ${STANDARD_LEAD_TIME_DAYS} working days' notice where possible.`;
      }
      const row = $('#shortNoticeRow');
      row.hidden = fee === 0;
      if (fee) $('#shortNoticeAmount').textContent = money(fee);
      const fulfilment = $('#co-ful').value, delivery = this.deliveryFee(fulfilment);
      $('#deliveryFeeRow').hidden = fulfilment !== 'Delivery';
      $('#deliveryFeeAmount').textContent = delivery ? money(delivery) : 'Free';
      $('#checkoutTotal').textContent = money(this.subtotal() + delivery + fee);
      $('#deliveryNotice').innerHTML = this.deliveryNotice(fulfilment);
    },
    async placeOrder() {
      const form = $('#checkoutForm');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const f = Object.fromEntries(new FormData(form).entries());
      const text = this.orderText(f);
      const btn = $('#placeOrder'); btn.disabled = true; btn.textContent = 'Sending…';
      const total = this.subtotal() + this.deliveryFee(f.fulfilment) + this.leadTimeFee(f.date);
      const res = await sendToEndpoint({ _subject: 'New order — ' + f.name, form: 'order', name: f.name, phone: f.phone, email: f.email || '', fulfilment: f.fulfilment, event_date: f.date || '', notes: f.notes || '', total: money(total), order: text, _gotcha: f._gotcha || '' });
      btn.disabled = false; btn.textContent = 'Send my order';
      this.lastOrder = text;
      if (res.ok) { this.clear(); this.view = 'done'; this.render(); }
      else if (res.fallback) { window.open(waLink(text), '_blank'); toast('Opening WhatsApp to send your order'); }
      else toast('Something went wrong — please try WhatsApp instead');
    },
    nextWorkingDays(days) {
      const d = new Date(); d.setHours(12, 0, 0, 0);
      let count = 0;
      while (count < days) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) count++; }
      const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    },
  };

  /* ---------- form delivery ---------- */
  async function sendToEndpoint(obj, fileInputs) {
    if (obj._gotcha) return { ok: true };
    if (!C.formEndpoint) return { ok: false, fallback: true };
    try {
      const fd = new FormData();
      Object.entries(obj).forEach(([k, v]) => { if (k !== '_gotcha') fd.append(k, v); });
      (fileInputs || []).forEach(inp => Array.from(inp.files || []).forEach(f => fd.append(inp.name, f)));
      const r = await fetch(C.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      return { ok: r.ok };
    } catch (e) { return { ok: false }; }
  }

  function bindForms() {
    $$('form[data-kg-form]').forEach(form => {
      const wrap = form.closest('.form-wrap');
      form.addEventListener('submit', async e => {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        const data = Object.fromEntries(new FormData(form).entries());
        const kind = form.dataset.kgForm;
        const lines = Object.entries(data).filter(([k, v]) => k !== '_gotcha' && typeof v === 'string' && v.trim()).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`);
        const referencePhotos = $$('input[type=file]', form).flatMap(input => Array.from(input.files || []));
        const photoLine = referencePhotos.length ? `\nReference photos: ${referencePhotos.length} selected` : '';
        const text = (kind === 'corporate' ? 'Hi Kits & Giggles! Corporate booking enquiry 🎈' : 'Hi Kits & Giggles! 🎈') + '\n\n' + lines.join('\n') + photoLine;
        const btn = form.querySelector('[type=submit]'); const old = btn.textContent; btn.disabled = true; btn.textContent = 'Sending…';
        const payload = Object.assign({ form: kind, _subject: (kind === 'corporate' ? 'Corporate enquiry — ' : 'Contact — ') + (data.name || '') }, data);
        $$('input[type=file]', form).forEach(input => { delete payload[input.name]; });
        if (!C.formEndpoint && kind === 'corporate' && data.contact_method === 'WhatsApp' && referencePhotos.length) {
          if (navigator.share && navigator.canShare && navigator.canShare({ files: referencePhotos })) {
            try {
              await navigator.share({
                title: 'Corporate booking enquiry',
                text,
                files: referencePhotos
              });
              toast('Share sheet opened — choose WhatsApp to send your enquiry and photos');
            } catch (error) {
              if (!error || error.name !== 'AbortError') {
                toast('Photo sharing failed. Open WhatsApp and attach your selected photos before sending.');
              }
            }
          } else {
            window.open(waLink(text), '_blank', 'noopener');
            toast('WhatsApp opened. Add your reference photos in the chat before sending.');
          }
          btn.disabled = false; btn.textContent = old;
          return;
        }
        const res = await sendToEndpoint(payload, $$('input[type=file]', form));
        btn.disabled = false; btn.textContent = old;
        if (res.ok) { wrap.classList.add('sent'); $('.form-success', wrap).classList.add('show'); wrap.scrollIntoView({ behavior: 'smooth', block: 'center' }); form.reset(); }
        else if (res.fallback) { window.open(waLink(text), '_blank'); toast('Opening WhatsApp so you can send your message'); }
        else toast('Something went wrong — please try WhatsApp instead');
      });
    });
  }

  function reveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
    els.forEach(e => io.observe(e));
  }

  function initTeamVideoCarousels() {
    $$('[data-team-carousel]').forEach(root => {
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.innerHTML = `<div class="team-video-viewport"><div class="team-video-track" role="region" aria-label="Kits &amp; Giggles team videos">
        ${TEAM_VIDEOS.map((video, i) => `<figure class="team-video-slide" aria-label="${i + 1} of ${TEAM_VIDEOS.length}: ${video.title}"><div class="team-video-frame"></div><figcaption>${video.title}</figcaption></figure>`).join('')}
      </div></div><div class="team-video-controls">
        <button class="team-video-arrow" type="button" data-video-prev aria-label="Previous video">←</button>
        <button class="team-video-mute" type="button" data-video-mute aria-label="Unmute video">Unmute</button>
        <div class="team-video-dots" role="group" aria-label="Choose a video">${TEAM_VIDEOS.map((video, i) => `<button type="button" data-video-index="${i}" aria-label="Show ${video.title}" aria-pressed="${i === 0}"></button>`).join('')}</div>
        <button class="team-video-arrow" type="button" data-video-next aria-label="Next video">→</button>
      </div><span class="sr-only" data-video-status aria-live="polite"></span>`;

      const track = $('.team-video-track', root), slides = $$('.team-video-slide', root);
      const dots = $$('[data-video-index]', root);
      const status = $('[data-video-status]', root);
      const muteButton = $('[data-video-mute]', root);
      let active = 0, target = null, inView = !('IntersectionObserver' in window), muted = true;
      const updateMuteButton = () => {
        muteButton.textContent = muted ? 'Unmute' : 'Mute';
        muteButton.setAttribute('aria-label', `${muted ? 'Unmute' : 'Mute'} video`);
      };
      const startVideo = video => {
        const playback = video.play();
        if (playback && typeof playback.catch === 'function') playback.catch(error => {
          if (error.name === 'AbortError') return;
          if (error.name === 'NotAllowedError') {
            status.textContent = 'Autoplay was blocked. Press play on the video to start.';
            return;
          }
          status.textContent = `Unable to play ${TEAM_VIDEOS[active].title}.`;
          console.error(`Unable to start team video "${TEAM_VIDEOS[active].title}"`, error);
        });
      };
      const loadActiveVideo = () => {
        const activeFrame = $('.team-video-frame', slides[active]);
        const activeVideo = $('video', activeFrame);
        if (!inView || document.hidden) {
          activeVideo?.pause();
          return;
        }
        slides.forEach((slide, i) => {
          const frame = $('.team-video-frame', slide);
          if (i !== active) { frame.replaceChildren(); return; }
          let video = $('video', frame);
          if (!video) {
            video = document.createElement('video');
            video.className = 'team-video-player';
            video.src = TEAM_VIDEOS[i].src;
            video.title = TEAM_VIDEOS[i].title;
            video.controls = true;
            video.autoplay = true;
            video.muted = muted;
            video.playsInline = true;
            video.setAttribute('playsinline', ''); // compat: attribute form needed by older iOS Safari
            if (muted) video.setAttribute('muted', ''); // compat: Safari autoplay checks the attribute
            video.preload = 'auto';
            video.setAttribute('aria-label', `Video: ${TEAM_VIDEOS[i].title}`);
            video.addEventListener('ended', () => {
              if (i === active) go(active + 1);
            });
            video.addEventListener('error', () => {
              const error = video.error;
              status.textContent = `Unable to play ${TEAM_VIDEOS[i].title}.`;
              console.error(`Unable to load team video "${TEAM_VIDEOS[i].title}"`, error);
            }, { once: true });
            video.addEventListener('volumechange', () => {
              if (i === active) {
                muted = video.muted;
                updateMuteButton();
              }
            });
            frame.append(video);
          }
          video.muted = muted;
          startVideo(video);
        });
      };
      const update = () => {
        dots.forEach((dot, i) => dot.setAttribute('aria-pressed', i === active ? 'true' : 'false'));
        status.textContent = `${active + 1} of ${TEAM_VIDEOS.length}: ${TEAM_VIDEOS[active].title}`;
        loadActiveVideo();
      };
      function go(index) {
        active = (index + TEAM_VIDEOS.length) % TEAM_VIDEOS.length;
        target = active;
        muted = true;
        updateMuteButton();
        track.scrollTo({ left: active * track.clientWidth, behavior: reducedMotion ? 'auto' : 'smooth' });
        update();
      }

      $('[data-video-prev]', root).addEventListener('click', () => go(active - 1));
      $('[data-video-next]', root).addEventListener('click', () => go(active + 1));
      muteButton.addEventListener('click', () => {
        muted = !muted;
        updateMuteButton();
        const video = $('video', slides[active]);
        if (video) video.muted = muted;
      });
      dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
      track.addEventListener('scroll', () => {
        const index = Math.round(track.scrollLeft / (track.clientWidth || 1));
        if (target !== null) {
          if (index === target) target = null;
          return;
        }
        if (index !== active) {
          active = index;
          muted = true;
          updateMuteButton();
          update();
        }
      }, { passive: true });
      ['pointerdown', 'wheel', 'touchstart'].forEach(eventName => track.addEventListener(eventName, () => { target = null; }, { passive: true }));
      window.addEventListener('resize', () => track.scrollTo({ left: active * track.clientWidth, behavior: 'auto' }));
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) $('.team-video-frame video', slides[active])?.pause();
        else loadActiveVideo();
      });
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          inView = entries[0].isIntersecting;
          update();
        }, { threshold: .25 });
        observer.observe(root);
      } else update();
    });
  }


  function motion() {
    const hdr = $('.site-header'), chrome = $('.site-chrome'), nav = $('#nav'), root = document.documentElement, logo = $('.hero-logo');
    let last = Math.max(0, window.scrollY), ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = Math.max(0, window.scrollY), d = y - last;
      hdr.classList.toggle('scrolled', y > 8);
      if (y <= 8 || nav.classList.contains('open')) { root.classList.remove('hdr-hidden'); last = y; return; }
      if (Math.abs(d) < 6) return;
      // Hide while scrolling down; reveal as soon as the user scrolls up, wherever they are on the page.
      root.classList.toggle('hdr-hidden', d > 0 && y > chrome.offsetHeight);
      last = y;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    if (logo && matchMedia('(hover: hover)').matches) {
      const card = logo.parentNode;
      card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); logo.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg'); logo.style.setProperty('--ry', ((e.clientY - r.top) / r.height - .5) * -8 + 'deg'); });
      card.addEventListener('pointerleave', () => { logo.style.setProperty('--rx', '0deg'); logo.style.setProperty('--ry', '0deg'); });
    }
  }

  /* swipeable carousel with arrows, dots and counter (scroll-snap based) */
  function carousel(root) {
    const track = $('.kc-track', root), slides = $$('.kc-slide', root), prev = $('.prev', root), next = $('.next', root), dots = $('.kc-dots', root), count = $('.kc-count', root);
    dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Go to slide ${i + 1}"></button>`).join('');
    const ds = $$('button', dots); let idx = 0, raf, target = null;
    const go = i => { target = Math.max(0, Math.min(slides.length - 1, i)); track.scrollTo({ left: target * track.clientWidth, behavior: 'smooth' }); };
    const cur = () => target == null ? idx : target;
    ['pointerdown', 'wheel', 'touchstart'].forEach(ev => track.addEventListener(ev, () => { target = null; }, { passive: true }));
    const update = () => {
      idx = Math.round(track.scrollLeft / (track.clientWidth || 1));
      ds.forEach((d, i) => d.setAttribute('aria-current', i === idx ? 'true' : 'false'));
      count.textContent = (idx + 1) + ' / ' + slides.length;
      prev.disabled = idx === 0; next.disabled = idx === slides.length - 1;
    };
    track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    prev.addEventListener('click', () => go(cur() - 1)); next.addEventListener('click', () => go(cur() + 1));
    ds.forEach((d, i) => d.addEventListener('click', () => go(i)));
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur() - 1); } });
    update(); return { go };
  }

  /* ---------- add-on choices (colour / style pick-lists defined in data.js) ---------- */
  const choiceGroups = a => (a && a.choices) || [];
  const defaultChoices = a => Object.fromEntries(choiceGroups(a).map(g => [g.id, g.multi ? [] : g.required ? null : g.options[0].id]));
  const isOn = (sel, g, o) => g.multi ? (sel[g.id] || []).includes(o.id) : sel[g.id] === o.id;
  const chipMarkup = (g, o, sel) => `<button type="button" class="ac-chip${o.image || o.swatch ? '' : ' ac-text'}" data-ac-option="${o.id}" aria-pressed="${isOn(sel, g, o)}">${
    o.image ? `<img class="ac-img" src="${esc(o.image)}" alt="" width="32" height="32" loading="lazy" decoding="async">` : o.swatch ? `<i class="ac-dot" style="background:${o.swatch}"></i>` : ''}${esc(o.name)}</button>`;
  const pickedMarkup = (g, picked) => picked.map(id => { const o = g.options.find(x => x.id === id); return o && o.image ? `<img src="${esc(o.image)}" alt="${esc(o.name)}" width="24" height="24">` : ''; }).join('');
  const choicesMarkup = (a, sel) => {
    sel = Object.assign(defaultChoices(a), sel || {});
    return choiceGroups(a).map(g => {
      const label = `${esc(g.label)}${g.hint ? ` <em>(${esc(g.hint)})</em>` : ''}`, chips = g.options.map(o => chipMarkup(g, o, sel)).join('');
      const attrs = `role="group" aria-label="${esc(a.name)} ${esc(g.label.toLowerCase())}" data-ac-group="${g.id}"${g.multi ? ` data-ac-multi="1" data-ac-max="${g.max}"` : ''}`;
      // long pick-lists stay folded behind a button so card sizes stay even
      if (g.collapsible) return `<div class="ac-group" ${attrs}><button type="button" class="ac-toggle" data-ac-toggle aria-expanded="false"><span>Choose ${esc(g.label.toLowerCase())} <em data-ac-count>0/${g.max}</em></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="ac-picked" data-ac-picked>${pickedMarkup(g, sel[g.id] || [])}</div><div class="ac-chips" hidden>${chips}</div></div>`;
      return `<div class="ac-group" ${attrs}><span class="ac-label">${label}</span><div class="ac-chips">${chips}</div></div>`;
    }).join('');
  };
  const readChoices = (a, root) => {
    const out = defaultChoices(a);
    choiceGroups(a).forEach(g => {
      const grp = $(`[data-ac-group="${g.id}"]`, root); if (!grp) return;
      const on = $$('[aria-pressed="true"]', grp).map(b => b.dataset.acOption);
      if (g.multi) out[g.id] = on; else if (on.length) out[g.id] = on[0];
    });
    return out;
  };
  const selectChoice = btn => {
    const grp = btn.closest('[data-ac-group]'), opts = $$('[data-ac-option]', grp);
    if (grp.dataset.acMulti) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
      const on = opts.filter(b => b.getAttribute('aria-pressed') === 'true'), full = on.length >= Number(grp.dataset.acMax);
      opts.forEach(b => { b.disabled = full && b.getAttribute('aria-pressed') !== 'true'; });
      const count = $('[data-ac-count]', grp); if (count) count.textContent = `${on.length}/${grp.dataset.acMax}`;
      const picked = $('[data-ac-picked]', grp);
      if (picked) picked.innerHTML = on.map(b => { const img = $('img', b); return img ? `<img src="${esc(img.getAttribute('src'))}" alt="${esc(b.textContent)}" width="24" height="24">` : ''; }).join('');
    } else opts.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  };
  const toggleChoices = btn => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open)); $('.ac-chips', btn.closest('[data-ac-group]')).hidden = !open;
  };
  // e.g. "Pink" or "Gold · 5"; withLabels gives "Colour: Gold · Number: 5"
  const choiceLabel = (a, sel, withLabels) => choiceGroups(a).map(g => {
    const val = (sel || {})[g.id];
    const text = g.multi ? ((val || []).map(id => (g.options.find(x => x.id === id) || {}).name).filter(Boolean).join(', ') || 'Surprise mix')
      : (g.options.find(x => x.id === val) || g.options[0]).name;
    return withLabels ? `${g.label}: ${text}` : text;
  }).join(' · ');

  /* clean icons for add-ons whose photo is a collage */
  const slugOf = (g, id) => { const o = g.options.find(x => x.id === id) || g.options[0]; return o.slug || o.id; };
  const addonIcon = (a, sel) => {
    sel = Object.assign(defaultChoices(a), sel || {});
    let src = a.iconTemplate;
    choiceGroups(a).forEach(g => { src = src.replace('{' + g.id + '}', slugOf(g, sel[g.id])); });
    return src;
  };
  // number balloons: the digit pictures are padded differently, so crop each to its glyph and draw both at one height
  const DIGIT_BOX = [[4, 62, 120, 158], [15, 4, 97, 216], [4, 42, 120, 178], [5, 39, 119, 181], [4, 52, 120, 168], [4, 39, 119, 181], [5, 37, 119, 183], [4, 38, 120, 182], [4, 32, 120, 188], [5, 39, 119, 181]];
  const addonPair = (a, sel) => {
    sel = Object.assign(defaultChoices(a), sel || {});
    if (a.id !== 'number-balloons' || sel.count !== '2') return '';
    const H = 200, gap = 16;
    const parts = [sel.number, sel.number2].map(n => { const [x, y, w, h] = DIGIT_BOX[Number(n)]; return { n, x, y, w, h, dw: w * H / h }; });
    let at = 0;
    const glyphs = parts.map(d => {
      const g = `<svg x="${at.toFixed(1)}" y="0" width="${d.dw.toFixed(1)}" height="${H}" viewBox="${d.x} ${d.y} ${d.w} ${d.h}" preserveAspectRatio="none"><image href="${esc(addonIcon(a, Object.assign({}, sel, { number: d.n })))}" width="128" height="224" preserveAspectRatio="none"/></svg>`;
      at += d.dw + gap; return g;
    }).join('');
    return `<svg viewBox="0 0 ${(at - gap).toFixed(1)} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(a.name)}">${glyphs}</svg>`;
  };
  const addonThumb = (a, sel) => {
    if (!a.iconTemplate) return '';
    const pair = addonPair(a, sel);
    if (pair) return `<span class="addon-thumb addon-thumb-cluster" data-thumb>${pair}</span>`;
    return `<img class="addon-thumb addon-thumb-icon" data-thumb src="${esc(addonIcon(a, sel))}" alt="" width="48" height="48" loading="lazy" decoding="async">`;
  };
  // big card picture: swaps the collage photo for a clean icon (a pair of digits when two are chosen)
  const addonCardIcon = (a, sel, el) => {
    const pair = addonPair(a, sel), holder = document.createElement('div');
    holder.innerHTML = pair
      ? `<div class="addon-image addon-image-icon addon-image-pair">${pair}</div>`
      : `<img class="addon-image addon-image-icon" src="${esc(addonIcon(a, sel))}" alt="${esc(a.name)}" width="110" height="100" decoding="async">`;
    el.replaceWith(holder.firstElementChild);
  };
  const refreshThumb = (a, wrap) => {
    const t = $('[data-thumb]', wrap); if (!t || !a.iconTemplate) return;
    const holder = document.createElement('div'); holder.innerHTML = addonThumb(a, readChoices(window.KG_DATA.addons.find(x => x.id === a.id), wrap));
    t.replaceWith(holder.firstElementChild);
  };

  const addonDisplayName = (a, sel) => choiceGroups(a).length ? `${a.name} (${choiceLabel(a, sel)})` : a.name;
  window.KG = { $, $$, esc, money, waLink, imgBox, toast, openModal, closeModal, cart, ICON, carousel, choiceGroups, defaultChoices, choicesMarkup, readChoices, selectChoice, choiceLabel, toggleChoices, addonDisplayName, addonIcon, addonThumb, addonCardIcon, refreshThumb };

  document.addEventListener('DOMContentLoaded', () => {
    renderLayout(); cart.load(); cart.render(); bindForms();
    document.dispatchEvent(new Event('kg:ready'));
    initTeamVideoCarousels(); reveal(); motion();
  });
})();
