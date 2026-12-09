'use strict';
/* TIMBI AI — conversion tracking (GA4), loaded on every page with defer.
   Nothing leaves the browser until BOTH are true: GA4_ID is set below AND the visitor accepted the banner
   (KVKK / GDPR: analytics cookies need consent). Until then events only go to window.dataLayer.
   Events: whatsapp_click, email_click, select_package, consultation_start, generate_lead (brief sent from the
   consultation), portfolio_open. Owner: paste the GA4 measurement ID (G-XXXXXXX) here once the property exists. */
(function () {
  var GA4_ID = 'G-04GD9NDLPW';
  var KEY = 'timbi_consent';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  function choice(v) {
    try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ }
    return null;
  }
  var loaded = false;
  function load() {
    if (loaded || !GA4_ID) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA4_ID);
  }
  function track(name, params) {
    gtag('event', name, Object.assign({ page_language: document.documentElement.lang || 'en' }, params || {}));
  }
  window.timbiTrack = track;

  // One capturing listener; the page's own handlers are untouched.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a, button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var where = a.id || a.dataset.wa || String(a.className).split(' ')[0] || 'link';
    if (a.id === 'cfgWa' || a.id === 'cfgMail') track('generate_lead', { method: a.id === 'cfgWa' ? 'whatsapp' : 'email' });
    if (/wa\.me\//.test(href)) track('whatsapp_click', { location: where });
    else if (/^mailto:/.test(href)) track('email_click', { location: where });
    if (a.dataset.plan) track('select_package', { plan: a.dataset.plan });
    if (/^https?:\/\//.test(href) && a.closest('main') && !/timbiai\.com|wa\.me|instagram\.com/.test(href)) track('portfolio_open', { url: href });
  }, true);

  // First answer in the six-step consultation (#cfg).
  var started = false;
  function start(e) {
    if (started || !e.target.closest || !e.target.closest('#cfg')) return;
    started = true;
    track('consultation_start');
  }
  document.addEventListener('change', start, true);
  document.addEventListener('click', start, true);

  var TEXT = {
    en: ['We use analytics cookies to see which pages help visitors. Accept?', 'Accept', 'Decline'],
    fr: ['Nous utilisons des cookies de mesure d\'audience pour savoir quelles pages aident nos visiteurs. Accepter ?', 'Accepter', 'Refuser'],
    tr: ['Hangi sayfaların ziyaretçilere yardımcı olduğunu görmek için analiz çerezleri kullanıyoruz. Kabul ediyor musunuz?', 'Kabul et', 'Reddet'],
  };
  function banner() {
    var t = TEXT[(document.documentElement.lang || 'en').slice(0, 2)] || TEXT.en;
    var box = document.createElement('div');
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookies');
    box.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:200;max-width:560px;margin:0 auto;padding:16px 18px;border-radius:16px;background:#151211;color:#FFF4EF;border:1px solid rgba(255,214,194,.26);font:14px/1.5 Geist,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;box-shadow:0 20px 60px -20px rgba(0,0,0,.8)';
    var p = document.createElement('p');
    p.style.cssText = 'flex:1 1 260px;margin:0;color:rgba(255,244,239,.8)';
    p.textContent = t[0];
    box.appendChild(p);
    [[t[1], 'granted'], [t[2], 'denied']].forEach(function (b, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = b[0];
      btn.style.cssText = 'cursor:pointer;border-radius:999px;padding:8px 16px;font:600 14px Geist,system-ui,sans-serif;' + (i === 0 ? 'background:#FF7A59;color:#080808;border:0' : 'background:transparent;color:#FFF4EF;border:1px solid rgba(255,214,194,.26)');
      btn.addEventListener('click', function () { choice(b[1]); box.remove(); if (b[1] === 'granted') load(); });
      box.appendChild(btn);
    });
    document.body.appendChild(box);
  }

  if (!GA4_ID) return;
  var c = choice();
  if (c === 'granted') load();
  else if (c !== 'denied') banner();
})();
