/* ============================================================================
   Electric Bike by Mohammed — App Core
   Handles: i18n, navigation, scroll reveals, product tabs, WhatsApp, map.
   ============================================================================ */

(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---- i18n --------------------------------------------------------------- */
  let lang = localStorage.getItem('lang') || 'fr';

  function applyLang(code) {
    if (!window.I18N[code]) return;
    lang = code;
    localStorage.setItem('lang', code);

    // html dir / lang
    const html = document.documentElement;
    html.setAttribute('lang', code);
    html.setAttribute('dir', code === 'ar' ? 'rtl' : 'ltr');

    // textContent
    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (I18N[code][key] !== undefined) el.textContent = I18N[code][key];
    });

    // WhatsApp CTAs: prefill message in the active language
    // (product buttons use their data-product name, "Voir plus" uses its own).
    const waBase = `https://wa.me/${SHOP.whatsappNumber}`;
    $$('[data-i18n="product_cta"]').forEach(el => {
      const tmpl = I18N[code].wa_message;
      if (!tmpl) return;
      const product = el.getAttribute('data-product') || '';
      const msg = tmpl.replace('{product}', product);
      el.setAttribute('href', `${waBase}?text=${encodeURIComponent(msg)}`);
    });
    const moreBtn = $('.cta-products');
    if (moreBtn && I18N[code].wa_message_more) {
      moreBtn.setAttribute(
        'href',
        `${waBase}?text=${encodeURIComponent(I18N[code].wa_message_more)}`
      );
    }

    // translate element attributes (aria-label, alt, title)
    $$('[data-i18n-attr]').forEach(el => {
      const pairs = el.getAttribute('data-i18n-attr').split(';').map(p => {
        const [attr, key] = p.split(':');
        return [attr.trim(), key.trim()];
      });
      pairs.forEach(([attr, key]) => {
        if (I18N[code][key] !== undefined) el.setAttribute(attr, I18N[code][key]);
      });
    });

    // data-i18n-alt: value is a translation key → set as aria-label (a11y)
    $$('[data-i18n-alt]').forEach(el => {
      const key = el.getAttribute('data-i18n-alt');
      if (I18N[code][key] !== undefined) el.setAttribute('aria-label', I18N[code][key]);
    });

    // Update lang buttons
    $$('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === code;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Re-run IO so newly inserted/updated text gets correct layout
    initReveal();
  }

  // Expose for global use
  window.applyLang = applyLang;

  // Language switcher
  $$('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  /* ---- NAVIGATION --------------------------------------------------------- */
  const header = $('#site-header');
  const toggle = $('#menu-toggle');
  const nav = $('#site-nav');

  if (toggle && nav) {
    const overlay = $('#nav-overlay');

    // Central open/close: keeps toggle state, panel, scrim and body
    // scroll in sync, in both languages (direction-agnostic).
    const setMenuState = (open) => {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('active', open);
      if (overlay) overlay.classList.toggle('is-shown', open);
      document.body.classList.toggle('menu-open', open);
    };

    toggle.addEventListener('click', () => {
      setMenuState(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Tap the scrim to close
    if (overlay) overlay.addEventListener('click', () => setMenuState(false));

    // Close on link click
    $$('a', nav).forEach(a => {
      a.addEventListener('click', () => setMenuState(false));
    });
  }

  // Header shrink on scroll
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.style.boxShadow = window.scrollY > 40
          ? '0 2px 24px rgba(0,0,0,0.12)'
          : 'none';
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- SCROLL REVEAL (IntersectionObserver) -------------------------------- */
  let revealObserver;

  function initReveal() {
    if (revealObserver) revealObserver.disconnect();

    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      $$('.reveal').forEach(el => el.classList.add('visible'));
      return;
    }

    const targets = $$('.reveal:not(.visible)');
    if (!targets.length) return;

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach(el => revealObserver.observe(el));
  }

  /* ---- PRODUCT TABS ------------------------------------------------------- */
  const catTabs = $$('.cat-tab');
  const catPanels = $$('.cat-panel');

  catTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.cat;

      // Deactivate all
      catTabs.forEach(t => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      catPanels.forEach(p => p.classList.remove('is-active'));

      // Activate target
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      const panel = $(`#cat-${cat}`);
      if (panel) {
        panel.classList.add('is-active');
        // Re-init reveal for newly shown cards
        initReveal();
      }
    });

    // Keyboard support for tabs
    tab.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const idx = catTabs.indexOf(tab);
        const next = e.key === 'ArrowRight'
          ? (idx + 1) % catTabs.length
          : (idx - 1 + catTabs.length) % catTabs.length;
        catTabs[next].focus();
        catTabs[next].click();
      }
    });
  });

  /* ---- WHATSAPP BUTTON ---------------------------------------------------- */
  function setupWhatsApp() {
    const btn = $('#whatsapp-float');
    const waLink = $('#contact-whatsapp');
    const phone = SHOP.whatsappNumber;
    const url = `https://wa.me/${phone}`;

    if (btn) btn.setAttribute('href', url);
    if (waLink) waLink.setAttribute('href', url);
  }

  /* ---- MAP ---------------------------------------------------------------- */
  function setupMap() {
    const map = $('#shop-map');
    if (map) map.setAttribute('src', SHOP.mapsEmbed);

    const dirBtn = $('#directions-btn');
    if (dirBtn) dirBtn.setAttribute('href', SHOP.mapsLink);
  }

  /* ---- CONTACT CARDS ------------------------------------------------------ */
  function setupContact() {
    const phoneLink = $('#contact-phone');
    if (phoneLink) {
      phoneLink.setAttribute('href', `tel:${SHOP.phoneTel}`);
      const num = $('#contact-phone-num');
      if (num) num.textContent = SHOP.phoneDisplay;
    }

    const emailLink = $('#contact-email');
    if (emailLink) {
      emailLink.setAttribute('href', `mailto:${SHOP.email}`);
      const emailEl = $('#contact-email-num');
      if (emailEl) emailEl.textContent = SHOP.email;
    }

    const whatsappNum = $('#contact-whatsapp-num');
    if (whatsappNum) whatsappNum.textContent = SHOP.phoneDisplay;

    const addrCard = $('#contact-address-card');
    if (addrCard) {
      addrCard.setAttribute('href', SHOP.mapsLink);
      const addrEl = $('#contact-address-num');
      if (addrEl) addrEl.textContent = `${SHOP.addressLine1}, ${SHOP.addressLine2}`;
    }
  }

  /* ---- LOCATION SECTION --------------------------------------------------- */
  function setupLocation() {
    const addrEl = $('#loc-address');
    if (addrEl) addrEl.textContent = `${SHOP.addressLine1}, ${SHOP.addressLine2}`;

    const hoursEl = $('#loc-hours');
    if (hoursEl) {
      hoursEl.innerHTML = SHOP.hours
        .map(h => `<li><span>${h.d}</span><span>${h.h}</span></li>`)
        .join('');
    }
  }

  /* ---- FOOTER ------------------------------------------------------------- */
  function setupFooter() {
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    const footerPhone = $('#footer-phone');
    if (footerPhone) footerPhone.textContent = SHOP.phoneDisplay;

    const footerAddr = $('#footer-address');
    if (footerAddr) footerAddr.textContent = `${SHOP.addressLine1}, ${SHOP.addressLine2}`;
  }

  /* ---- SOCIAL LINKS ------------------------------------------------------- */
  function setupSocial() {
    const map = {
      instagram: '#social-instagram',
      tiktok: '#social-tiktok',
      whatsapp: '#social-whatsapp',
      facebook: '#social-facebook'
    };
    Object.keys(SHOP.social || {}).forEach(key => {
      const el = $(map[key]);
      if (el && SHOP.social[key] && SHOP.social[key] !== '#') {
        el.setAttribute('href', SHOP.social[key]);
      }
    });
  }

  /* ---- CLOSE MOBILE NAV ON RESIZE ----------------------------------------- */
  let mql = window.matchMedia('(min-width: 1024px)');
  function handleMQ(e) {
    if (e.matches) {
      const nav = $('#site-nav');
      const toggle = $('#menu-toggle');
      const overlay = $('#nav-overlay');
      if (nav) nav.classList.remove('active');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
      if (overlay) overlay.classList.remove('is-shown');
      document.body.classList.remove('menu-open');
    }
  }
  mql.addEventListener('change', handleMQ);

  /* ---- CLOSE NAV ON ESC --------------------------------------------------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const nav = $('#site-nav');
      const toggle = $('#menu-toggle');
      const overlay = $('#nav-overlay');
      if (nav && nav.classList.contains('active')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('active');
        if (overlay) overlay.classList.remove('is-shown');
        document.body.classList.remove('menu-open');
      }
    }
  });

  /* ---- INIT --------------------------------------------------------------- */
  function init() {
    applyLang(lang);
    setupWhatsApp();
    setupMap();
    setupContact();
    setupLocation();
    setupFooter();
    setupSocial();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
