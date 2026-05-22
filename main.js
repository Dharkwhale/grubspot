/* ============================================================
   GRUBSPOT — Custom Render Engine
   Reads window.siteConfig, builds all sections, renders to #app
   ============================================================ */
(function () {
  'use strict';

  var cfg = window.siteConfig;
  if (!cfg) {
    document.getElementById('app').innerHTML =
      '<p style="padding:2rem;font-family:sans-serif;color:red">Error: config.js not loaded before main.js</p>';
    return;
  }

  /* ── CSS variable injection ────────────────────────────── */
  var root = document.documentElement;
  var c = cfg.colors || {};
  if (c.primary)     root.style.setProperty('--red',       c.primary);
  if (c.primaryDark) root.style.setProperty('--red-dark',  c.primaryDark);
  if (c.black)       root.style.setProperty('--black',     c.black);
  if (c.blackMid)    root.style.setProperty('--black-mid', c.blackMid);
  if (c.gold)        root.style.setProperty('--gold',      c.gold);
  if (c.white)       root.style.setProperty('--white',     c.white);
  if (c.whiteDim)    root.style.setProperty('--white-dim', c.whiteDim);

  /* ── Page meta ─────────────────────────────────────────── */
  document.title = cfg.business.name + ' – ' + cfg.business.tagline;
  var descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.content = cfg.hero.subheadline;

  /* ── WhatsApp URLs ─────────────────────────────────────── */
  var wa       = cfg.business.whatsapp;
  var waBase   = 'https://wa.me/' + wa;
  var waGeneral  = waBase + '?text=' + encodeURIComponent('Hi Grubspot! I would like to place an order');
  var waCatering = waBase + '?text=' + encodeURIComponent('Hi Grubspot! I would like to enquire about catering for my event');

  function waItem(name) {
    return waBase + '?text=' + encodeURIComponent('Hi Grubspot! I would like to order: ' + name);
  }

  /* ── SVG Icons ─────────────────────────────────────────── */
  var SVG_WA =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>' +
    '<path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.54 5.873L.054 23.454a.75.75 0 0 0 .917.957l5.744-1.505A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.63-.502-5.143-1.381l-.37-.218-3.813 1 .972-3.7-.24-.382A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>' +
    '</svg>';

  var SVG_IG =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>';

  var SVG_FB =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>';

  var SVG_X =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

  var SVG_THREADS =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.312-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.366-.89h-.028c-.812 0-1.584.208-2.301.619l-.877-1.808c.853-.491 1.835-.752 2.9-.776l.126-.001c1.689 0 3.042.497 4.022 1.476 1.1 1.1 1.66 2.738 1.665 4.868a10.2 10.2 0 0 1 1.747 1.394c1.213 1.311 1.768 3.139 1.478 5.022-.414 2.646-2.26 4.705-5.188 5.781-.932.345-1.955.52-3.047.52zm.54-9.533c-.096 0-.192.002-.29.007-1.048.06-1.927.372-2.476.88-.464.422-.685.967-.649 1.575.034.633.391 1.159 1.005 1.558.554.358 1.282.527 2.121.484 1.174-.064 1.995-.478 2.513-1.257.534-.806.752-2.013.62-3.47a11.8 11.8 0 0 0-2.844-.777z"/></svg>';

  /* ── Section builders ──────────────────────────────────── */

  function buildNav() {
    var s = cfg.business.social || {};
    return [
      '<nav class="nav" id="nav">',
      '  <div class="nav__inner">',
      '    <a href="#home" class="nav__logo"><img src="assets/images/logo.png" alt="Grubspot" class="nav__logo-img">GRUB<span>SPOT</span></a>',
      '    <ul class="nav__links">',
      '      <li><a href="#menu">Menu</a></li>',
      '      <li><a href="#catering">Catering</a></li>',
      '      <li><a href="#about">About</a></li>',
      '      <li><a href="#find-us">Location</a></li>',
      '      <li><a href="' + waGeneral + '" class="nav__cta" target="_blank" rel="noopener">Order Now</a></li>',
      '    </ul>',
      '    <button class="nav__hamburger" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">',
      '      <span></span><span></span><span></span>',
      '    </button>',
      '  </div>',
      '</nav>',
      '<div class="nav__overlay" id="nav-overlay" aria-hidden="true">',
      '  <button class="nav__overlay-close" id="nav-close" aria-label="Close menu">&times;</button>',
      '  <a href="#menu"     class="nav__overlay-link">Menu</a>',
      '  <a href="#catering" class="nav__overlay-link">Catering</a>',
      '  <a href="#about"    class="nav__overlay-link">About</a>',
      '  <a href="#find-us"  class="nav__overlay-link">Location</a>',
      '  <a href="' + waGeneral + '" class="nav__overlay-link nav__overlay-cta" target="_blank" rel="noopener">' + SVG_WA + ' Order on WhatsApp</a>',
      '</div>'
    ].join('\n');
  }

  function buildHero() {
    var h = cfg.hero;
    return [
      '<section class="hero" id="home">',
      '  <div class="hero__content">',
      '    <span class="hero__badge"><span class="hero__badge-dot"></span>' + h.badge + '</span>',
      '    <h1 class="hero__headline">' + h.headline.replace(/\n/g, '<br>') + '</h1>',
      '    <p class="hero__sub">' + h.subheadline + '</p>',
      '    <div class="hero__actions">',
      '      <a href="#menu" class="btn btn--ghost">See Our Menu</a>',
      '      <a href="' + waGeneral + '" class="btn btn--red" target="_blank" rel="noopener">' + SVG_WA + ' Order on WhatsApp</a>',
      '    </div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }

  function buildStats() {
    var items = cfg.stats.map(function (s, i) {
      var div = i < cfg.stats.length - 1 ? '<div class="stats__divider"></div>' : '';
      return (
        '<div class="stats__item">' +
        '<span class="stats__value" data-count="' + (s.value != null ? s.value : '') + '">' + s.display + '</span>' +
        '<span class="stats__label">' + s.label + '</span>' +
        '</div>' + div
      );
    });
    return [
      '<div class="stats">',
      '  <div class="stats__inner">',
      '    ' + items.join(''),
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function buildSignature() {
    var cards = cfg.signature.map(function (item, i) {
      return [
        '<div class="sig-card reveal reveal-d' + (i + 1) + '">',
        '  <div class="sig-card__num">' + item.num + '</div>',
        '  <div class="sig-card__img">',
        '    <img src="' + item.image + '" alt="' + item.name + '" loading="lazy" onerror="this.style.display=\'none\'">',
        '    ' + item.name + ' Photo',
        '  </div>',
        '  <div class="sig-card__body">',
        '    <h3 class="sig-card__name">' + item.name + '</h3>',
        '    <p class="sig-card__desc">' + item.description + '</p>',
        '    <a href="' + waItem(item.name) + '" class="sig-card__order" target="_blank" rel="noopener">Order ' + item.name + '</a>',
        '  </div>',
        '</div>'
      ].join('\n');
    }).join('\n');

    return [
      '<section class="signature" id="signature">',
      '  <div class="container">',
      '    <div class="signature__header reveal">',
      '      <span class="section-label">Signature Items</span>',
      '      <h2 class="section-title">The Hits That Keep You<br>Coming Back</h2>',
      '    </div>',
      '    <div class="signature__grid">' + cards + '</div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }

  function buildMenu() {
    var categories = cfg.menu.categories;

    var tabs = categories.map(function (cat, i) {
      return '<button class="menu-tab' + (i === 0 ? ' active' : '') + '" data-tab="' + cat + '">' + cat + '</button>';
    }).join('');

    var panels = categories.map(function (cat, i) {
      var items = cfg.menu.items.filter(function (item) { return item.category === cat; });
      var cards = items.map(function (item) {
        var isQuote = item.price === 'Get Quote';
        return [
          '<div class="menu-card">',
          '  <div class="menu-card__img">',
          '    <img src="' + item.image + '" alt="' + item.name + '" loading="lazy" onerror="this.style.display=\'none\'">',
          '    ' + item.name,
          '  </div>',
          '  <div class="menu-card__body">',
          '    <h3 class="menu-card__name">' + item.name + '</h3>',
          '    <p class="menu-card__desc">' + item.description + '</p>',
          '    <div class="menu-card__footer">',
          '      <span class="menu-card__price">' + item.price + '</span>',
          '      <a href="' + (isQuote ? waCatering : waItem(item.name)) + '" class="menu-card__order" target="_blank" rel="noopener">' + (isQuote ? 'Get Quote' : 'Order') + '</a>',
          '    </div>',
          '  </div>',
          '</div>'
        ].join('\n');
      }).join('\n');
      return (
        '<div class="menu-panel' + (i === 0 ? ' active' : '') + '" data-panel="' + cat + '">' +
        '<div class="menu-grid">' + cards + '</div>' +
        '</div>'
      );
    }).join('\n');

    return [
      '<section class="menu-section" id="menu">',
      '  <div class="container">',
      '    <div class="menu-section__header reveal">',
      '      <span class="section-label">Full Menu</span>',
      '      <h2 class="section-title">What Are You<br>Ordering Today?</h2>',
      '    </div>',
      '    <div class="menu-tabs" role="tablist">' + tabs + '</div>',
      panels,
      '  </div>',
      '</section>'
    ].join('\n');
  }

  function buildCatering() {
    var ct = cfg.catering;
    return [
      '<section class="catering" id="catering">',
      '  <div class="container">',
      '    <div class="catering__inner reveal">',
      '      <span class="section-label">Catering &amp; Events</span>',
      '      <h2 class="catering__headline">' + ct.headline.replace(/\n/g, '<br>') + '</h2>',
      '      <p class="catering__body">' + ct.body + '</p>',
      '      <span class="catering__events-handle">Follow ' + cfg.business.eventsHandle + ' for event content</span>',
      '      <a href="' + waCatering + '" class="btn btn--red" target="_blank" rel="noopener">' + SVG_WA + ' ' + ct.cta + '</a>',
      '    </div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }

  function buildAbout() {
    var ab = cfg.about;
    return [
      '<section class="about" id="about">',
      '  <div class="container">',
      '    <div class="about__inner reveal">',
      '      <div class="about__text">',
      '        <span class="section-label">Our Story</span>',
      '        <h2 class="about__headline">' + ab.headline.replace(/\n/g, '<br>') + '</h2>',
      '        <p class="about__body">' + ab.body + '</p>',
      '        <a href="' + waGeneral + '" class="btn btn--outline-red" target="_blank" rel="noopener">' + ab.cta + '</a>',
      '      </div>',
      '      <div class="about__img">',
      '        <img src="' + ab.image + '" alt="' + cfg.business.name + ' restaurant" loading="lazy" onerror="this.style.display=\'none\'">',
      '        Restaurant Photo',
      '      </div>',
      '    </div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }

  function buildReviews() {
    var cards = cfg.testimonials.map(function (t) {
      var stars = Array.from({ length: 5 }, function (_, i) {
        return '<span class="review-card__star">' + (i < t.rating ? '★' : '☆') + '</span>';
      }).join('');
      return [
        '<div class="review-card reveal">',
        '  <div class="review-card__quote-mark">"</div>',
        '  <div class="review-card__stars">' + stars + '</div>',
        '  <p class="review-card__text">' + t.quote + '</p>',
        '  <div class="review-card__author">',
        '    <span class="review-card__name">' + t.name + '</span>',
        '    <span class="review-card__location">' + t.location + '</span>',
        '  </div>',
        '</div>'
      ].join('\n');
    }).join('\n');

    return [
      '<section class="reviews" id="reviews">',
      '  <div class="container">',
      '    <div class="reviews__header reveal">',
      '      <span class="section-label">Reviews</span>',
      '      <h2 class="section-title">The Spot That Keeps<br>Them Coming Back</h2>',
      '    </div>',
      '    <div class="reviews__grid">' + cards + '</div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }

  function buildFindUs() {
    var b = cfg.business;
    return [
      '<section class="find-us" id="find-us">',
      '  <div class="container">',
      '    <div class="find-us__inner">',
      '      <div class="find-us__info reveal">',
      '        <span class="section-label">Find Us</span>',
      '        <h2>Come Eat In.<br>Order Online.</h2>',
      '        <ul class="find-us__list">',
      '          <li class="find-us__item">',
      '            <span class="find-us__icon">📍</span>',
      '            <div class="find-us__text"><strong>Address</strong>' + b.location + '</div>',
      '          </li>',
      '          <li class="find-us__item">',
      '            <span class="find-us__icon">📞</span>',
      '            <div class="find-us__text"><strong>Phone</strong><a href="tel:' + b.phone1 + '">' + b.phone1 + '</a> &nbsp;/&nbsp; <a href="tel:' + b.phone2 + '">' + b.phone2 + '</a></div>',
      '          </li>',
      '          <li class="find-us__item">',
      '            <span class="find-us__icon">🕐</span>',
      '            <div class="find-us__text"><strong>Hours</strong>' + b.hours + '</div>',
      '          </li>',
      '          <li class="find-us__item">',
      '            <span class="find-us__icon">💬</span>',
      '            <div class="find-us__text"><strong>WhatsApp</strong><a href="' + waGeneral + '" target="_blank" rel="noopener">Order on WhatsApp</a></div>',
      '          </li>',
      '        </ul>',
      '      </div>',
      '      <div class="find-us__map reveal reveal-d2">',
      '        <img src="assets/images/location.jpg" alt="Grubspot Restaurant" class="find-us__img" loading="lazy">',
      '      </div>',
      '    </div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }

  function buildFooter() {
    var s   = cfg.business.social || {};
    var year = new Date().getFullYear();
    var socials = [
      s.instagram ? '<a href="' + s.instagram + '" class="footer__social" target="_blank" rel="noopener" aria-label="Instagram">'  + SVG_IG      + '</a>' : '',
      s.facebook  ? '<a href="' + s.facebook  + '" class="footer__social" target="_blank" rel="noopener" aria-label="Facebook">'   + SVG_FB      + '</a>' : '',
      s.x         ? '<a href="' + s.x         + '" class="footer__social" target="_blank" rel="noopener" aria-label="X">'          + SVG_X       + '</a>' : '',
      s.threads   ? '<a href="' + s.threads   + '" class="footer__social" target="_blank" rel="noopener" aria-label="Threads">'    + SVG_THREADS + '</a>' : '',
      '<a href="' + waGeneral + '" class="footer__social" target="_blank" rel="noopener" aria-label="WhatsApp">' + SVG_WA + '</a>'
    ].filter(Boolean).join('');

    return [
      '<footer class="footer" id="contact">',
      '  <div class="container">',
      '    <div class="footer__grid">',
      '      <div class="footer__brand">',
      '        <div class="footer__logo">GRUBSPOT</div>',
      '        <p class="footer__tagline">' + cfg.business.tagline + '</p>',
      '        <div class="footer__socials">' + socials + '</div>',
      '      </div>',
      '      <div class="footer__col">',
      '        <h4>Quick Links</h4>',
      '        <ul>',
      '          <li><a href="#signature">Signature Items</a></li>',
      '          <li><a href="#menu">Full Menu</a></li>',
      '          <li><a href="#catering">Catering</a></li>',
      '          <li><a href="#about">Our Story</a></li>',
      '          <li><a href="#find-us">Find Us</a></li>',
      '        </ul>',
      '      </div>',
      '      <div class="footer__col">',
      '        <h4>Contact</h4>',
      '        <ul>',
      '          <li>' + cfg.business.location + '</li>',
      '          <li><a href="tel:' + cfg.business.phone1 + '">' + cfg.business.phone1 + '</a></li>',
      '          <li><a href="tel:' + cfg.business.phone2 + '">' + cfg.business.phone2 + '</a></li>',
      '          <li>' + cfg.business.hours + '</li>',
      '        </ul>',
      '      </div>',
      '    </div>',
      '    <div class="footer__bottom">',
      '      <p class="footer__copy">&copy; ' + year + ' Grubspot. All rights reserved.</p>',
      '      <p class="footer__credit">Website by <a href="https://basilstudio.netlify.app" target="_blank" rel="noopener">Basil Studio</a></p>',
      '    </div>',
      '  </div>',
      '</footer>'
    ].join('\n');
  }

  function buildWaFloat() {
    return [
      '<a href="' + waGeneral + '" class="wa-float" target="_blank" rel="noopener" aria-label="Order on WhatsApp">',
      '  <div class="wa-float__ring"></div>',
      '  ' + SVG_WA,
      '</a>'
    ].join('\n');
  }

  /* ── Render ─────────────────────────────────────────────── */
  document.getElementById('app').innerHTML = [
    buildNav(),
    buildHero(),
    buildStats(),
    buildSignature(),
    buildMenu(),
    buildCatering(),
    buildAbout(),
    buildReviews(),
    buildFindUs(),
    buildFooter(),
    buildWaFloat()
  ].join('\n');

  /* ── Interactivity ──────────────────────────────────────── */

  // Nav: add scrolled class
  var navEl = document.getElementById('nav');
  function updateNav() { navEl.classList.toggle('nav--scrolled', window.scrollY > 50); }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // Hamburger + full-screen overlay
  var toggle  = document.getElementById('nav-toggle');
  var overlay = document.getElementById('nav-overlay');
  var navClose = document.getElementById('nav-close');

  function openOverlay() {
    overlay.classList.add('is-open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeOverlay() {
    overlay.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  toggle.addEventListener('click', function () {
    overlay.classList.contains('is-open') ? closeOverlay() : openOverlay();
  });
  navClose.addEventListener('click', closeOverlay);
  overlay.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeOverlay);
  });

  // Menu tab switching
  var menuTabs   = document.querySelectorAll('.menu-tab');
  var menuPanels = document.querySelectorAll('.menu-panel');
  menuTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      menuTabs.forEach(function (t)   { t.classList.remove('active'); });
      menuPanels.forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      document.querySelector('.menu-panel[data-panel="' + tab.dataset.tab + '"]').classList.add('active');
    });
  });

  // Scroll reveal
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { revealObs.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('revealed'); });
  }

  // Count-up for numeric stats
  function countUp(el, target) {
    var duration = 1400;
    var step = target / (duration / 16);
    var current = 0;
    var timer = setInterval(function () {
      current = Math.min(current + step, target);
      if (target >= 10000) {
        el.textContent = (current / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
      } else {
        el.textContent = Math.floor(current).toLocaleString();
      }
      if (current >= target) clearInterval(timer);
    }, 16);
  }

  if ('IntersectionObserver' in window) {
    var statsObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el  = entry.target.querySelector('[data-count]');
          var val = el ? parseInt(el.dataset.count, 10) : NaN;
          if (!isNaN(val)) countUp(el, val);
          statsObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.stats__item').forEach(function (item) { statsObs.observe(item); });
  }

})();
