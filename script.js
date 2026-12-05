'use strict';

/* ══════════════════════════════════════════════════
   TIMBI AI — script.js
   Requires: i18n.js loaded first (getTranslation, 'timbi:lang' event)
   Progressive: without JS every link works (WhatsApp opens without text),
   projects show as a horizontal row and all content is visible.
   ══════════════════════════════════════════════════ */

{
  const WA_NUMBER = '905824136940';
  /* Official Instagram profile URL. Empty = the icon stays hidden (no dead link). */
  const INSTAGRAM_URL = 'https://www.instagram.com/timbi.ai/';
  const PLANS = { starter: 'plan_starter', premium: 'plan_premium', whatsapp: 'plan_whatsapp' };
  const AUTOPLAY_MS = 2000; /* 2 s between projects */
  const SWIPE_PX = 40;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t = key => window.getTranslation(key);
  const $ = id => document.getElementById(id);

  const navbar = $('navbar');
  const navLinks = $('navLinks');
  const menuToggle = $('menuToggle');
  const form = $('projectForm');
  const feedback = $('formFeedback');
  const planSelect = $('plan');
  let selectedPlan = '';

  const yearEl = $('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const igLink = $('instagramLink');
  if (igLink && /^https:\/\/(www\.)?instagram\.com\/[\w.]+\/?$/.test(INSTAGRAM_URL)) {
    igLink.href = INSTAGRAM_URL;
    igLink.hidden = false;
  }

  /* ─── Grid light: a flame glow follows the mouse or the finger ─── */
  const glow = $('gridGlow');
  if (glow) {
    let frame = 0;
    let fadeTimer = 0;
    const moveGlow = (x, y) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        glow.style.setProperty('--mx', `${x}px`);
        glow.style.setProperty('--my', `${y}px`);
        glow.classList.add('is-on');
      });
    };
    const hideGlow = (delay = 0) => {
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => glow.classList.remove('is-on'), delay);
    };
    window.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse') { clearTimeout(fadeTimer); moveGlow(e.clientX, e.clientY); }
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => hideGlow());
    /* Touch: scrolling cancels pointer events, so touch events drive the glow */
    const onTouch = e => {
      const p = e.touches[0];
      if (!p) return;
      clearTimeout(fadeTimer);
      moveGlow(p.clientX, p.clientY);
    };
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchend', () => hideGlow(700), { passive: true });
  }

  /* ─── Navbar: floating pill after scrolling ─── */
  const onScrollNav = () => navbar?.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  /* ─── Mobile menu ─── */
  const closeMenu = () => {
    navLinks?.classList.remove('active');
    menuToggle?.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };
  menuToggle?.addEventListener('click', e => {
    e.stopPropagation();
    const open = navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    if (open) navLinks.querySelector('a')?.focus();
  });
  navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', e => { if (navbar && !navbar.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks?.classList.contains('active')) { closeMenu(); menuToggle?.focus(); }
  });

  /* ─── WhatsApp: prefilled message in the page language ─── */
  const waUrl = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const planLabel = plan => (PLANS[plan] ? t(PLANS[plan]) : '');
  const quickMessage = () => selectedPlan
    ? t('wa_quick_plan').replace('{{plan}}', planLabel(selectedPlan))
    : t('wa_quick');
  const refreshWhatsApp = () => {
    const href = waUrl(quickMessage());
    document.querySelectorAll('a[data-wa="quick"]').forEach(a => { a.href = href; });
  };

  /* ─── Package selection (card → form) ─── */
  const selectPlan = (plan, { updateUrl = true } = {}) => {
    selectedPlan = PLANS[plan] ? plan : '';
    if (planSelect) planSelect.value = selectedPlan;
    document.querySelectorAll('[data-plan-card]').forEach(card => {
      card.classList.toggle('is-picked', card.dataset.planCard === selectedPlan);
    });
    if (updateUrl && history.replaceState) {
      const url = new URL(location.href);
      if (selectedPlan) url.searchParams.set('plan', selectedPlan); else url.searchParams.delete('plan');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
    refreshWhatsApp();
  };
  document.querySelectorAll('a[data-plan]').forEach(btn => {
    btn.addEventListener('click', () => selectPlan(btn.dataset.plan));
  });
  planSelect?.addEventListener('change', () => selectPlan(planSelect.value));
  selectPlan(new URLSearchParams(location.search).get('plan') || '', { updateUrl: false });

  /* ─── Form → WhatsApp message (nothing is sent by the site) ─── */
  const say = (type, text) => {
    if (!feedback) return;
    feedback.textContent = text;
    feedback.classList.toggle('error', type === 'error');
  };
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const val = id => ($(id)?.value || '').trim();
    const optText = id => {
      const s = $(id);
      return s && s.value ? s.options[s.selectedIndex].textContent.trim() : '';
    };
    const required = ['name', 'business'];
    const missing = required.filter(id => !val(id));
    required.forEach(id => $(id)?.setAttribute('aria-invalid', String(missing.includes(id))));
    if (missing.length) {
      say('error', t('form_error'));
      $(missing[0])?.focus();
      return;
    }
    const empty = t('wa_empty');
    const services = [...form.querySelectorAll('input[name="services"]:checked')]
      .map(c => c.nextElementSibling.textContent.trim())
      .join(', ');
    const msg = t('wa_message')
      .replace('{{name}}', val('name'))
      .replace('{{business}}', val('business'))
      .replace('{{sector}}', optText('sector') || empty)
      .replace('{{services}}', services || empty)
      .replace('{{plan}}', optText('plan') || empty)
      .replace('{{budget}}', optText('budget') || empty)
      .replace('{{details}}', val('details') || empty);
    say('ok', t('form_ok'));
    window.open(waUrl(msg), '_blank', 'noopener');
  });

  /* ─── Mobile WhatsApp pill: hidden while the form or the footer is on screen ─── */
  const pill = document.querySelector('.m-cta');
  if (pill && 'IntersectionObserver' in window) {
    const onScreen = new Set();
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => (en.isIntersecting ? onScreen.add(en.target) : onScreen.delete(en.target)));
      pill.classList.toggle('is-hidden', onScreen.size > 0);
    }, { threshold: 0.15 });
    [$('contact'), document.querySelector('.footer')].forEach(el => el && io.observe(el));
  }

  /* ─── Project carousel (signature) ─── */
  const carousel = $('carousel');
  const track = $('track');
  const slides = track ? [...track.querySelectorAll('.slide')] : [];
  if (carousel && slides.length > 1) {
    const dotsBox = $('carDots');
    const pauseBtn = $('carPause');
    const n = slides.length;
    let index = 0;
    let timer = null;
    let userPaused = reduceMotion;
    let inView = false;

    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.addEventListener('click', () => { go(i); restart(); });
      dotsBox.appendChild(b);
      return b;
    });

    const offset = i => {
      let d = (i - index) % n;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return d;
    };

    const measure = () => {
      const active = slides[index];
      if (active) carousel.style.setProperty('--track-h', `${active.offsetHeight}px`);
    };

    const render = () => {
      slides.forEach((s, i) => {
        const d = offset(i);
        const active = d === 0;
        s.dataset.pos = Math.abs(d) <= 1 ? String(d) : 'x';
        s.setAttribute('aria-hidden', String(!active));
        s.querySelectorAll('a').forEach(a => { a.tabIndex = active ? 0 : -1; });
      });
      dots.forEach((d, i) => d.setAttribute('aria-current', String(i === index)));
      measure();
    };

    const go = i => { index = (i + n) % n; render(); };
    const next = () => go(index + 1);
    const prev = () => go(index - 1);

    const stop = () => { clearInterval(timer); timer = null; };
    const restart = () => {
      stop();
      if (!userPaused && inView && !document.hidden) timer = setInterval(next, AUTOPLAY_MS);
    };

    const labels = () => {
      dots.forEach((d, i) => d.setAttribute('aria-label', t('car_go').replace('{{n}}', String(i + 1))));
      pauseBtn.setAttribute('aria-label', t(userPaused ? 'car_play' : 'car_pause'));
      pauseBtn.setAttribute('aria-pressed', String(userPaused));
    };

    /* A click on a side card brings it to the centre instead of opening it */
    slides.forEach((s, i) => {
      s.addEventListener('click', e => {
        if (offset(i) !== 0) { e.preventDefault(); go(i); restart(); }
      });
    });

    $('carPrev').addEventListener('click', () => { prev(); restart(); });
    $('carNext').addEventListener('click', () => { next(); restart(); });
    pauseBtn.addEventListener('click', () => { userPaused = !userPaused; labels(); restart(); });

    carousel.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { next(); restart(); }
      if (e.key === 'ArrowLeft') { prev(); restart(); }
    });
    /* No pause on hover or focus: the play/pause button is the single control (it used to look broken) */

    let startX = null;
    track.addEventListener('pointerdown', e => { startX = e.clientX; }, { passive: true });
    track.addEventListener('pointerup', e => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > SWIPE_PX) { (dx < 0 ? next : prev)(); restart(); }
    }, { passive: true });
    track.addEventListener('pointercancel', () => { startX = null; }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { inView = en.isIntersecting; restart(); }, { threshold: 0.3 }).observe(carousel);
    }
    document.addEventListener('visibilitychange', restart);
    window.addEventListener('resize', measure, { passive: true });
    slides.forEach(s => s.querySelector('img')?.addEventListener('load', measure));
    document.addEventListener('timbi:lang', () => { labels(); measure(); });

    carousel.classList.add('is-on');
    ['carPrev', 'carNext', 'carControls'].forEach(id => { $(id).hidden = false; });
    labels();
    render();
  }

  document.addEventListener('timbi:lang', refreshWhatsApp);
  refreshWhatsApp();
}
