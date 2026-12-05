'use strict';

/* ══════════════════════════════════════════════════
   TIMBI AI — i18n.js
   Languages : EN (default) · FR · TR
   Attributes: data-i18n (text) · data-i18n-ph (placeholder)
               data-i18n-aria (aria-label) · data-i18n-alt (alt)
               data-lang-only="en fr" (block shown only in those languages)
   Prices    : only the owner-validated TL amounts (tools/seo/legal-tr.mjs PRICES), TR only.
   ══════════════════════════════════════════════════ */

const translations = {

  /* ─── ENGLISH ─── */
  en: {
    skip:'Skip to content', lang_label:'Change language', menu_label:'Open menu',
    nav_work:'Work', nav_packages:'Packages', nav_contact:'Contact',

    hero_h1a:'Websites people', hero_h1b:'remember.',
    trust_1:'Studio in Istanbul', trust_2:'First concept in 48h', trust_3:'Websites from $200',
    hero_cta:'Message us on WhatsApp', hero_cta2:'See the work',

    form_name_label:'Name', form_name_ph:'Your full name',
    form_biz_label:'Business name', form_biz_ph:'e.g. Café Lumière',
    form_sector_label:'Your sector', form_sector_ph:'Choose',
    sec_restaurant:'Restaurant / café', sec_hotel:'Hotel / guesthouse', sec_beauty:'Hair & beauty salon', sec_health:'Clinic / health',
    sec_retail:'Shop / retail', sec_realestate:'Real estate', sec_finance:'Money transfer / finance', sec_concierge:'Concierge / tourism',
    sec_services:'Professional services', sec_other:'Other',
    form_services_label:'Services you need', form_multi:'one or more',
    svc_website:'Website', svc_redesign:'Website redesign', svc_branding:'Logo & visual identity',
    svc_whatsapp:'WhatsApp request follow-up', svc_seo:'Google visibility (SEO)', svc_gbp:'Google Business profile',
    form_plan_label:'Package', form_unsure:'Not sure',
    form_budget_label:'Budget', form_budget_1:'$200 – $500', form_budget_2:'$500 – $1,000', form_budget_3:'$1,000+',
    form_details_label:'Your project', form_optional:'optional', form_details_ph:'What should your site do for your business?',
    form_submit:'Prepare my WhatsApp message',
    form_note:'Nothing is sent until you press send in WhatsApp. Prefer email?',
    form_error:'Please add your name and your business.',
    form_ok:'WhatsApp is opening with your message. Press send there to reach us.',

    work_eyebrow:'Recent work', work_h2:'Live sites, real clients.',
    work_p:'Client sites that are online today. Open them and try them yourself.', work_label:'Recent work',
    c1_tag:'Money transfer · Conakry', c1_alt:'Thiallou Services: money transfer agency website, Conakry',
    c2_tag:'Private concierge · Istanbul', c2_alt:'Lifestyle Concierge by Sarah: private concierge website, Istanbul',
    view_site:'Visit site',
    c3_title:'Your site here.', c3_sub:'First homepage concept in 48h after your brief.',
    c3_tag:'Your project', c3_name:'Next on the list', c3_cta:'Start on WhatsApp',
    car_prev:'Previous project', car_next:'Next project', car_pause:'Pause the carousel', car_play:'Play the carousel', car_go:'Show project {{n}}',

    band_label:'For every kind of business',
    b_1:'Restaurants', b_2:'Hotels', b_3:'Clinics', b_4:'Beauty salons', b_5:'Money transfer', b_6:'Concierge', b_7:'Real estate', b_8:'Shops',

    panel_eyebrow:'How it starts', panel_label:'First concept in', panel_big:'48h',
    panel_p:'A first visual direction for your homepage, free, once your brief is validated.',
    panel_s:'Every package is then priced in a written quote.', panel_cta:'Discuss my project',

    price_eyebrow:'Packages', price_h2:'Three packages. Nothing extra.',
    price_p:'Each one has a fixed scope. Anything beyond it is quoted in writing first.',
    plan_starter:'Starter', plan_premium:'Premium', plan_whatsapp:'Website + WhatsApp request follow-up',
    plan_badge:'Recommended', plan_quote:'On quote:', plan_cta:'Choose this package',
    plan_1_kind:'One-page site', plan_2_kind:'Full website and brand', plan_3_kind:'Site, brand and request handling',
    plan_1_price:'From $200', plan_2_price:'Fixed price in your written quote', plan_3_price:'Fixed price in your written quote',
    plan_1_i1:'One premium landing page', plan_1_i2:'Mobile-first design', plan_1_i3:'Basic SEO setup', plan_1_i4:'WhatsApp button',
    plan_1_q:'extra pages, translations.',
    plan_2_i1:'Multi-section website', plan_2_i2:'Logo and visual identity', plan_2_i3:'Conversion-focused copywriting', plan_2_i4:'Contact and social media setup',
    plan_2_q:'extra languages, photo shoots, booking systems.',
    plan_3_i1:'Everything in Premium', plan_3_i2:'Automatic WhatsApp replies to common questions', plan_3_i3:'Incoming requests collected and organised for you', plan_3_i4:'Conversation handed to you when a human is needed',
    plan_3_q:'official WhatsApp Business API fees, third-party tools.',
    price_note:'Domain and hosting costs are listed separately in every quote.',

    footer_tagline:'Design studio in Istanbul. Websites, brands and WhatsApp workflows.',
    footer_nav:'Navigate', footer_legal:'Legal',
    footer_ig:'TIMBI AI on Instagram (opens in a new tab)', footer_mail:'Email TIMBI AI',
    m_cta:'Message us on WhatsApp',

    wa_quick:'Hello TIMBI AI, I would like to talk about a website project for my business.',
    wa_quick_plan:'Hello TIMBI AI, I am interested in the "{{plan}}" package. Can we talk about my project?',
    wa_message:'Hello TIMBI AI,\n\nI would like to start a project.\n\nName: {{name}}\nBusiness: {{business}}\nSector: {{sector}}\nServices: {{services}}\nPackage: {{plan}}\nBudget: {{budget}}\n\nDetails:\n{{details}}\n\nSent from timbiai.com',
    wa_empty:'Not specified',
  },

  /* ─── FRANÇAIS ─── */
  fr: {
    skip:'Aller au contenu', lang_label:'Changer de langue', menu_label:'Ouvrir le menu',
    nav_work:'Projets', nav_packages:'Offres', nav_contact:'Contact',

    hero_h1a:'Des sites qu\'on', hero_h1b:'n\'oublie pas.',
    trust_1:'Studio à Istanbul', trust_2:'Premier concept en 48 h', trust_3:'Sites dès 200 $',
    hero_cta:'Nous écrire sur WhatsApp', hero_cta2:'Voir les projets',

    form_name_label:'Nom', form_name_ph:'Votre nom complet',
    form_biz_label:'Nom de l\'entreprise', form_biz_ph:'Ex. Café Lumière',
    form_sector_label:'Votre secteur', form_sector_ph:'Choisir',
    sec_restaurant:'Restaurant / café', sec_hotel:'Hôtel / maison d\'hôtes', sec_beauty:'Coiffure & beauté', sec_health:'Clinique / santé',
    sec_retail:'Boutique / commerce', sec_realestate:'Immobilier', sec_finance:'Transfert d\'argent / finance', sec_concierge:'Conciergerie / tourisme',
    sec_services:'Services professionnels', sec_other:'Autre',
    form_services_label:'Services souhaités', form_multi:'un ou plusieurs',
    svc_website:'Site web', svc_redesign:'Refonte de site', svc_branding:'Logo & identité visuelle',
    svc_whatsapp:'Suivi des demandes WhatsApp', svc_seo:'Visibilité Google (SEO)', svc_gbp:'Fiche Google Business',
    form_plan_label:'Offre', form_unsure:'À définir',
    form_budget_label:'Budget', form_budget_1:'200 $ – 500 $', form_budget_2:'500 $ – 1 000 $', form_budget_3:'1 000 $ et plus',
    form_details_label:'Votre projet', form_optional:'facultatif', form_details_ph:'Que doit faire votre site pour votre activité ?',
    form_submit:'Préparer mon message WhatsApp',
    form_note:'Rien n\'est envoyé tant que vous n\'appuyez pas sur envoyer dans WhatsApp. Plutôt par e-mail ?',
    form_error:'Merci d\'indiquer votre nom et votre activité.',
    form_ok:'WhatsApp s\'ouvre avec votre message. Appuyez sur envoyer pour nous joindre.',

    work_eyebrow:'Projets récents', work_h2:'Des sites en ligne, de vrais clients.',
    work_p:'Des sites clients en ligne aujourd\'hui. Ouvrez-les et testez-les vous-même.', work_label:'Projets récents',
    c1_tag:'Transfert d\'argent · Conakry', c1_alt:'Thiallou Services : site d\'une agence de transfert d\'argent, Conakry',
    c2_tag:'Conciergerie privée · Istanbul', c2_alt:'Lifestyle Concierge by Sarah : site d\'une conciergerie privée, Istanbul',
    view_site:'Voir le site',
    c3_title:'Votre site ici.', c3_sub:'Premier concept de page d\'accueil en 48 h après votre brief.',
    c3_tag:'Votre projet', c3_name:'Le prochain sur la liste', c3_cta:'Démarrer sur WhatsApp',
    car_prev:'Projet précédent', car_next:'Projet suivant', car_pause:'Mettre le carrousel en pause', car_play:'Relancer le carrousel', car_go:'Afficher le projet {{n}}',

    band_label:'Pour tous les types d\'activité',
    b_1:'Restaurants', b_2:'Hôtels', b_3:'Cliniques', b_4:'Salons de beauté', b_5:'Transfert d\'argent', b_6:'Conciergerie', b_7:'Immobilier', b_8:'Boutiques',

    panel_eyebrow:'Pour commencer', panel_label:'Premier concept en', panel_big:'48 h',
    panel_p:'Une première direction visuelle de votre page d\'accueil, gratuite, après validation du brief.',
    panel_s:'Chaque offre est ensuite chiffrée dans un devis écrit.', panel_cta:'Parler de mon projet',

    price_eyebrow:'Offres', price_h2:'Trois offres. Rien de superflu.',
    price_p:'Chacune a un périmètre fixe. Tout ce qui en sort est chiffré par écrit avant de commencer.',
    plan_starter:'Starter', plan_premium:'Premium', plan_whatsapp:'Site + suivi des demandes WhatsApp',
    plan_badge:'Recommandé', plan_quote:'Sur devis :', plan_cta:'Choisir cette offre',
    plan_1_kind:'Site une page', plan_2_kind:'Site complet et marque', plan_3_kind:'Site, marque et gestion des demandes',
    plan_1_price:'Dès 200 $', plan_2_price:'Prix fixé dans votre devis écrit', plan_3_price:'Prix fixé dans votre devis écrit',
    plan_1_i1:'Une landing page premium', plan_1_i2:'Design pensé mobile', plan_1_i3:'SEO de base', plan_1_i4:'Bouton WhatsApp',
    plan_1_q:'pages supplémentaires, traductions.',
    plan_2_i1:'Site multi-sections', plan_2_i2:'Logo et identité visuelle', plan_2_i3:'Textes orientés conversion', plan_2_i4:'Contact et réseaux sociaux',
    plan_2_q:'langues supplémentaires, shooting photo, système de réservation.',
    plan_3_i1:'Tout le contenu de Premium', plan_3_i2:'Réponses WhatsApp automatiques aux questions fréquentes', plan_3_i3:'Demandes reçues réunies et classées pour vous', plan_3_i4:'Conversation transmise à vous quand un humain est nécessaire',
    plan_3_q:'frais officiels de l\'API WhatsApp Business, outils tiers.',
    price_note:'Le nom de domaine et l\'hébergement sont indiqués à part dans chaque devis.',

    footer_tagline:'Studio de design à Istanbul. Sites web, marques et parcours WhatsApp.',
    footer_nav:'Navigation', footer_legal:'Légal',
    footer_ig:'TIMBI AI sur Instagram (nouvel onglet)', footer_mail:'Écrire à TIMBI AI par e-mail',
    m_cta:'Nous écrire sur WhatsApp',

    wa_quick:'Bonjour TIMBI AI, je voudrais parler d\'un projet de site web pour mon activité.',
    wa_quick_plan:'Bonjour TIMBI AI, l\'offre « {{plan}} » m\'intéresse. Pouvons-nous parler de mon projet ?',
    wa_message:'Bonjour TIMBI AI,\n\nJe souhaite démarrer un projet.\n\nNom : {{name}}\nEntreprise : {{business}}\nSecteur : {{sector}}\nServices : {{services}}\nOffre : {{plan}}\nBudget : {{budget}}\n\nDétails :\n{{details}}\n\nEnvoyé depuis timbiai.com',
    wa_empty:'Non précisé',
  },

  /* ─── TÜRKÇE ─── */
  tr: {
    skip:'İçeriğe geç', lang_label:'Dili değiştir', menu_label:'Menüyü aç',
    nav_work:'Projeler', nav_packages:'Paketler', nav_contact:'İletişim',

    hero_h1a:'Akılda kalan', hero_h1b:'web siteleri.',
    trust_1:'İstanbul\'da stüdyo', trust_2:'48 saatte ilk konsept', trust_3:"7.500 TL'den web siteleri",
    hero_cta:'WhatsApp\'tan yazın', hero_cta2:'Projeleri görün',

    form_name_label:'Ad', form_name_ph:'Adınız soyadınız',
    form_biz_label:'İşletme adı', form_biz_ph:'Örn. Café Lumière',
    form_sector_label:'Sektörünüz', form_sector_ph:'Seçin',
    sec_restaurant:'Restoran / kafe', sec_hotel:'Otel / pansiyon', sec_beauty:'Kuaför & güzellik salonu', sec_health:'Klinik / sağlık',
    sec_retail:'Mağaza / perakende', sec_realestate:'Gayrimenkul', sec_finance:'Para transferi / finans', sec_concierge:'Konsiyerj / turizm',
    sec_services:'Profesyonel hizmetler', sec_other:'Diğer',
    form_services_label:'İhtiyacınız olan hizmetler', form_multi:'bir veya birden fazla',
    svc_website:'Web sitesi', svc_redesign:'Site yenileme', svc_branding:'Logo ve görsel kimlik',
    svc_whatsapp:'WhatsApp talep takibi', svc_seo:'Google görünürlüğü (SEO)', svc_gbp:'Google İşletme Profili',
    form_plan_label:'Paket', form_unsure:'Emin değilim',
    form_budget_label:'Bütçe', form_budget_1:'7.500 – 20.000 TL', form_budget_2:'20.000 – 45.000 TL', form_budget_3:'45.000 TL ve üzeri',
    form_details_label:'Projeniz', form_optional:'isteğe bağlı', form_details_ph:'Siteniz işiniz için ne yapmalı?',
    form_submit:'WhatsApp mesajımı hazırla',
    form_note:'WhatsApp\'ta gönder\'e basana kadar hiçbir şey gönderilmez. E-posta mı tercih edersiniz?',
    form_error:'Lütfen adınızı ve işletmenizi yazın.',
    form_ok:'WhatsApp mesajınızla açılıyor. Bize ulaşmak için gönder\'e basın.',

    work_eyebrow:'Son projeler', work_h2:'Yayında siteler, gerçek müşteriler.',
    work_p:'Bugün yayında olan müşteri siteleri. Açın ve kendiniz deneyin.', work_label:'Son projeler',
    c1_tag:'Para transferi · Konakri', c1_alt:'Thiallou Services: para transferi acentesi web sitesi, Konakri',
    c2_tag:'Özel konsiyerj · İstanbul', c2_alt:'Lifestyle Concierge by Sarah: özel konsiyerj web sitesi, İstanbul',
    view_site:'Siteyi gör',
    c3_title:'Siteniz burada.', c3_sub:'Brifinizden sonra 48 saatte ilk ana sayfa konsepti.',
    c3_tag:'Sizin projeniz', c3_name:'Sıradaki proje', c3_cta:'WhatsApp\'tan başlayın',
    car_prev:'Önceki proje', car_next:'Sonraki proje', car_pause:'Karuseli duraklat', car_play:'Karuseli oynat', car_go:'{{n}}. projeyi göster',

    band_label:'Her tür işletme için',
    b_1:'Restoranlar', b_2:'Oteller', b_3:'Klinikler', b_4:'Güzellik salonları', b_5:'Para transferi', b_6:'Konsiyerj', b_7:'Gayrimenkul', b_8:'Mağazalar',

    panel_eyebrow:'', panel_label:'', panel_big:'', panel_p:'', panel_s:'', panel_cta:'',

    price_eyebrow:'Paketler', price_h2:'Üç paket. Fazlası yok.',
    price_p:'Her birinin kapsamı sabittir. Kapsam dışındaki her şey önce yazılı olarak fiyatlandırılır.',
    plan_starter:'Starter', plan_premium:'Premium', plan_whatsapp:'Web sitesi + WhatsApp talep takibi',
    plan_badge:'Önerilen', plan_quote:'Teklife göre:', plan_cta:'Bu paketi seç',
    plan_1_kind:'Tek sayfalık site', plan_2_kind:'Tam web sitesi ve marka', plan_3_kind:'Site, marka ve talep yönetimi',
    plan_1_price:'7.500 TL\'den başlayan', plan_2_price:'20.000 TL\'den başlayan', plan_3_price:'45.000 TL\'den başlayan',
    plan_1_i1:'Tek premium açılış sayfası', plan_1_i2:'Mobil öncelikli tasarım', plan_1_i3:'Temel SEO kurulumu', plan_1_i4:'WhatsApp butonu',
    plan_1_q:'ek sayfalar, çeviriler.',
    plan_2_i1:'Çok bölümlü web sitesi', plan_2_i2:'Logo ve görsel kimlik', plan_2_i3:'Dönüşüm odaklı metinler', plan_2_i4:'İletişim ve sosyal medya kurulumu',
    plan_2_q:'ek diller, fotoğraf çekimi, rezervasyon sistemleri.',
    plan_3_i1:'Premium\'daki her şey', plan_3_i2:'Sık sorulan sorulara otomatik WhatsApp yanıtları', plan_3_i3:'Gelen talepler sizin için toplanır ve düzenlenir', plan_3_i4:'Bir insan gerektiğinde konuşma size aktarılır',
    plan_3_q:'resmi WhatsApp Business API ücretleri, üçüncü taraf araçlar.',
    price_note:'Alan adı ve barındırma ücretleri her teklifte ayrıca belirtilir. Kesin tutar yazılı teklifte yer alır.',

    footer_tagline:'İstanbul\'da tasarım stüdyosu. Web siteleri, markalar ve WhatsApp akışları.',
    footer_nav:'Gezinme', footer_legal:'Yasal',
    footer_ig:'Instagram\'da TIMBI AI (yeni sekmede açılır)', footer_mail:'TIMBI AI\'ye e-posta gönder',
    m_cta:'WhatsApp\'tan yazın',

    wa_quick:'Merhaba TIMBI AI, işletmem için bir web sitesi projesi hakkında konuşmak istiyorum.',
    wa_quick_plan:'Merhaba TIMBI AI, "{{plan}}" paketiyle ilgileniyorum. Projem hakkında konuşabilir miyiz?',
    wa_message:'Merhaba TIMBI AI,\n\nBir proje başlatmak istiyorum.\n\nİsim: {{name}}\nİşletme: {{business}}\nSektör: {{sector}}\nHizmetler: {{services}}\nPaket: {{plan}}\nBütçe: {{budget}}\n\nDetaylar:\n{{details}}\n\ntimbiai.com\'dan gönderildi',
    wa_empty:'Belirtilmedi',
  }
};

/* ══════════════════════════════════════════════════
   Engine
   ══════════════════════════════════════════════════ */
const SUPPORTED    = ['en','fr','tr'];
const DEFAULT_LANG = 'en';
const STORAGE_KEY  = 'timbi_lang';

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch (e) { /* storage blocked (private mode): the language is simply not remembered */ }
  return null;
}

let currentLang = DEFAULT_LANG;

function detectLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl && SUPPORTED.includes(fromUrl)) return fromUrl;
  const saved = store(STORAGE_KEY);
  if (saved && SUPPORTED.includes(saved)) return saved;
  const browser = (navigator.language || '').slice(0,2).toLowerCase();
  return SUPPORTED.includes(browser) ? browser : DEFAULT_LANG;
}

const ATTRS = [
  ['data-i18n', (el, v) => { el.textContent = v; }],
  ['data-i18n-ph', (el, v) => { el.placeholder = v; }],
  ['data-i18n-aria', (el, v) => { el.setAttribute('aria-label', v); }],
  ['data-i18n-alt', (el, v) => { el.alt = v; }],
];

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;
  currentLang = lang;

  ATTRS.forEach(([attr, set]) => {
    document.querySelectorAll(`[${attr}]`).forEach(el => {
      const v = t[el.getAttribute(attr)];
      if (v !== undefined) set(el, v);
    });
  });
  document.querySelectorAll('[data-lang-only]').forEach(el => {
    el.hidden = !el.dataset.langOnly.split(' ').includes(lang);
  });

  document.documentElement.lang = lang;
  const codeEl = document.getElementById('currentCode');
  if (codeEl) codeEl.textContent = lang.toUpperCase();
  document.querySelectorAll('.lang-option').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-current', active ? 'true' : 'false');
  });

  document.dispatchEvent(new CustomEvent('timbi:lang', { detail: { lang } }));
}

/* Public API used by script.js */
window.getCurrentLang = () => currentLang;
window.getTranslation = key => (translations[currentLang] && translations[currentLang][key]) || '';

document.addEventListener('DOMContentLoaded', () => {
  const switcher = document.getElementById('langSwitch');
  const toggle   = document.getElementById('langToggle');
  const close = () => {
    switcher?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  };

  applyTranslations(detectLang());

  toggle?.addEventListener('click', e => {
    e.stopPropagation();
    const open = switcher.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    if (open) switcher.querySelector('.lang-option.active, .lang-option')?.focus();
  });
  document.addEventListener('click', close);
  switcher?.addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); toggle?.focus(); }
  });

  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      applyTranslations(btn.dataset.lang);
      store(STORAGE_KEY, btn.dataset.lang);
      close();
      toggle?.focus();
    });
  });
});
