'use strict';

/* ══════════════════════════════════════════════════
   TIMBI AI — script.js
   Requires: i18n.js loaded first (getTranslation, getCurrentLang, 'timbi:lang' event)
   Everything here is progressive: without JS the WhatsApp links still open
   the chat (no prefilled text) and all content is visible.
   ══════════════════════════════════════════════════ */

{
  const WA_NUMBER = '905824136940';
  /* Official Instagram profile URL. Empty = the icon stays hidden (no dead link). */
  const INSTAGRAM_URL = 'https://www.instagram.com/timbi.ai/';
  const PLANS = { starter: 'plan_starter', premium: 'plan_premium', whatsapp: 'plan_whatsapp' };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t = key => window.getTranslation(key);
  const $ = id => document.getElementById(id);

  const navbar = $('navbar');
  const navLinks = $('navLinks');
  const menuToggle = $('menuToggle');
  const form = $('projectForm');
  const feedback = $('formFeedback');
  const planSelect = $('plan');
  const planChosen = $('planChosen');

  let selectedPlan = '';

  const yearEl = $('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const igLink = $('instagramLink');
  if (igLink && /^https:\/\/(www\.)?instagram\.com\/[\w.]+\/?$/.test(INSTAGRAM_URL)) {
    igLink.href = INSTAGRAM_URL;
    igLink.hidden = false;
  }

  /* ─── Navbar state ─── */
  const onScrollNav = () => navbar?.classList.toggle('scrolled', window.scrollY > 24);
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
    if (planChosen) {
      planChosen.hidden = !selectedPlan;
      planChosen.textContent = selectedPlan ? t('plan_chosen').replace('{{plan}}', planLabel(selectedPlan)) : '';
    }
  };

  /* ─── Package selection (offer card → contact) ─── */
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

  document.addEventListener('timbi:lang', refreshWhatsApp);

  const initialPlan = new URLSearchParams(location.search).get('plan');
  selectPlan(initialPlan || '', { updateUrl: false });

  /* ─── Detailed form → WhatsApp (secondary path) ───
     Open beside the WhatsApp block on wide screens, collapsed on phones. */
  const formPanel = $('formPanel');
  if (formPanel && window.matchMedia('(min-width: 901px)').matches) formPanel.open = true;

  const say = (type, text) => {
    if (!feedback) return;
    feedback.textContent = text;
    feedback.classList.toggle('error', type === 'error');
  };

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const field = id => $(id);
    const val = id => (field(id)?.value || '').trim();
    const optText = id => {
      const s = field(id);
      return s && s.value ? s.options[s.selectedIndex].textContent.trim() : '';
    };

    const missing = ['name', 'business'].filter(id => !val(id));
    ['name', 'business'].forEach(id => field(id)?.setAttribute('aria-invalid', String(missing.includes(id))));
    if (missing.length) {
      say('error', t('form_error'));
      field(missing[0])?.focus();
      return;
    }

    const empty = t('wa_empty');
    const msg = t('wa_message')
      .replace('{{name}}', val('name'))
      .replace('{{business}}', val('business'))
      .replace('{{plan}}', optText('plan') || empty)
      .replace('{{budget}}', optText('budget') || empty)
      .replace('{{details}}', val('details') || empty);

    say('ok', t('form_ok'));
    window.open(waUrl(msg), '_blank', 'noopener');
  });

  /* ─── Floating WhatsApp: hidden while the contact section is on screen ─── */
  const waFloat = document.querySelector('.wa-float');
  const contact = $('contact');
  if (waFloat && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      waFloat.classList.toggle('is-hidden', entry.isIntersecting);
    }, { threshold: 0.25 }).observe(contact);
  }

  /* ─── Signature effect: scroll-linked depth on [data-light] compositions ───
     Writes --p (0 when the block enters at the bottom, 1 when it leaves at the top).
     CSS uses it for the phone offset and the copper light. Off for reduced motion. */
  const stages = [...document.querySelectorAll('[data-light]')];
  if (!reduceMotion && stages.length && 'IntersectionObserver' in window) {
    const visible = new Set();
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      visible.forEach(el => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        el.style.setProperty('--p', p.toFixed(3));
      });
    };
    const request = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target);
      });
      request();
    });
    stages.forEach(el => io.observe(el));
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
  }
}
