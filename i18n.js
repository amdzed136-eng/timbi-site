'use strict';

/* ══════════════════════════════════════════════════
   TIMBI AI — i18n.js
   Languages : EN (default) · FR · TR
   Attributes: data-i18n (text) · data-i18n-ph (placeholder)
               data-i18n-aria (aria-label) · data-i18n-alt (alt)
   Prices    : only the owner-validated TL amounts (tools/seo/legal-tr.mjs PRICES),
               shown on the TR version. EN/FR state that the price is fixed in the quote.
   ══════════════════════════════════════════════════ */

const translations = {

  /* ─── ENGLISH ─── */
  en: {
    skip:'Skip to content', lang_label:'Change language', menu_label:'Open menu',
    nav_work:'Work', nav_services:'Services', nav_packages:'Packages', nav_contact:'Contact',

    hero_eyebrow:'Design studio · Istanbul · EN / FR / TR',
    hero_h1a:'Websites people', hero_h1b:'remember.',
    hero_text:'We design and build websites, brand identities and WhatsApp workflows for businesses that want to look established from the very first visit.',
    hero_cta:'Message us on WhatsApp', hero_cta2:'See the work',
    hero_note:'First homepage direction in 48h, once your brief is validated.',
    show_alt_desktop:'Thiallou Services homepage on desktop: transfer networks and a globe showing money sent to and from Guinea',
    show_tag:'Live project', show_meta:'Money transfer agency · Conakry, Guinea', show_link:'Visit the site',

    work_eyebrow:'Selected work',
    work_h2:'Two live projects, two very different briefs.',
    work_p:'Real screenshots of sites that are online today. Open them and try them yourself.',
    case_problem:'The challenge', case_decision:'Design decision', case_deliverable:'Delivered', case_link:'Open the live site',
    c1_meta:'Money transfer · Conakry, Guinea · French',
    c1_problem:'Customers need to know in seconds which transfer networks the agency handles, when it is open and how to reach it, mostly from a phone.',
    c1_decision:'A globe that shows money arriving in and leaving Guinea, then the eight networks as recognisable logo cards. Every key action is one tap away.',
    c1_deliverable:'A French one-page site: eight transfer networks, opening hours, map directions, one-tap WhatsApp and call buttons.',
    c2_meta:'Private concierge · Istanbul · French / English',
    c2_problem:'A luxury concierge has to feel exclusive and trustworthy before a client ever writes, in French and in English.',
    c2_decision:'A night-sky Istanbul scene, editorial serif typography and champagne accents. Few words, generous space, one clear request button.',
    c2_deliverable:'A bilingual FR/EN site: six premium services, signature experiences and a private request that lands straight in WhatsApp.',

    svc_eyebrow:'What we do',
    svc_h2:'One studio for how your business looks and answers online.',
    svc_1_h3:'Websites', svc_1_p:'Fast, mobile-first sites built to make visitors trust you and contact you.',
    svc_2_h3:'Brand identity', svc_2_p:'Logo, colours and typography that make a young business look established.',
    svc_3_h3:'WhatsApp workflows', svc_3_p:'Instant answers to common questions and requests collected in one place, with you in control.',
    svc_4_h3:'Search foundations', svc_4_p:'Clean structure, speed and local SEO basics so people find you on Google.',
    proc_h2:'From one message to a live site.',
    proc_1_h3:'Brief', proc_1_p:'You message us on WhatsApp. We ask a few questions about your business, goals and budget, then confirm the brief together.',
    proc_2_h3:'Concept in 48h', proc_2_p:'Within 48 hours of the validated brief, you receive a first visual direction for your homepage. Free and without commitment.',
    proc_3_h3:'Build and launch', proc_3_p:'Once you approve the written quote, we build the site, refine it with you and put it online.',

    price_eyebrow:'Packages',
    price_h2:'Three clear starting points.',
    price_p:'Each package has a defined scope. Anything outside it is quoted in writing before work starts.',
    plan_starter:'Starter', plan_premium:'Premium', plan_whatsapp:'Website + WhatsApp request follow-up',
    plan_badge:'Recommended', plan_quote:'On quote:', plan_cta:'Choose this package',
    plan_1_kind:'One-page site', plan_2_kind:'Full website and brand', plan_3_kind:'Site, brand and request handling',
    plan_1_price:'Fixed price in your written quote', plan_2_price:'Fixed price in your written quote', plan_3_price:'Fixed price in your written quote',
    plan_1_i1:'One premium landing page', plan_1_i2:'Mobile-first design', plan_1_i3:'Basic SEO setup', plan_1_i4:'WhatsApp button',
    plan_1_q:'extra pages, translations.',
    plan_2_i1:'Multi-section website', plan_2_i2:'Logo and visual identity', plan_2_i3:'Conversion-focused copywriting', plan_2_i4:'Contact and social media setup',
    plan_2_q:'extra languages, photo shoots, booking systems.',
    plan_3_i1:'Everything in Premium', plan_3_i2:'Automatic WhatsApp replies to common questions', plan_3_i3:'Incoming requests collected and organised for you', plan_3_i4:'Conversation handed to you when a human is needed',
    plan_3_q:'official WhatsApp Business API fees, third-party tools.',
    price_note:'Domain and hosting costs are listed separately in every quote.',

    contact_eyebrow:'Start a project',
    contact_h2:'The fastest way: one WhatsApp message.',
    contact_p:'Tap the button: WhatsApp opens with a message ready in your language. Nothing is sent until you press send.',
    contact_cta:'Open WhatsApp', contact_email:'Email', contact_studio:'Studio', contact_city:'Istanbul, Türkiye · EN / FR / TR',
    plan_chosen:'Selected package: {{plan}}. It is already in your message.',
    form_toggle:'Prefer to describe your project in detail?',
    form_name_label:'Your name', form_biz_label:'Your business', form_biz_ph:'Restaurant, clinic, hotel...',
    form_plan_label:'Package', form_plan_unsure:'Not sure yet',
    form_budget_label:'Estimated budget', form_budget_unsure:'Not sure yet',
    form_budget_1:'$200 – $500', form_budget_2:'$500 – $1,000', form_budget_3:'$1,000+',
    form_details_label:'Project details (optional)', form_details_ph:'What should your site do for your business?',
    form_submit:'Prepare my WhatsApp message',
    form_error:'Please add your name and your business.',
    form_ok:'WhatsApp is opening with your message. Press send in WhatsApp to reach us.',

    footer_tagline:'Design studio for websites, brands and WhatsApp workflows.',
    footer_nav:'Studio', footer_contact:'Contact',
    footer_ig:'TIMBI AI on Instagram (opens in a new tab)', footer_mail:'Email TIMBI AI', wa_float:'Chat with TIMBI AI on WhatsApp',

    wa_quick:'Hello TIMBI AI, I would like to talk about a website project for my business.',
    wa_quick_plan:'Hello TIMBI AI, I am interested in the "{{plan}}" package. Can we talk about my project?',
    wa_message:'Hello TIMBI AI,\n\nI would like to start a project.\n\nName: {{name}}\nBusiness: {{business}}\nPackage: {{plan}}\nBudget: {{budget}}\n\nDetails:\n{{details}}\n\nSent from timbiai.com',
    wa_empty:'Not specified',
  },

  /* ─── FRANÇAIS ─── */
  fr: {
    skip:'Aller au contenu', lang_label:'Changer de langue', menu_label:'Ouvrir le menu',
    nav_work:'Projets', nav_services:'Services', nav_packages:'Offres', nav_contact:'Contact',

    hero_eyebrow:'Studio de design · Istanbul · EN / FR / TR',
    hero_h1a:'Des sites qu\'on', hero_h1b:'n\'oublie pas.',
    hero_text:'Nous concevons des sites web, des identités de marque et des parcours WhatsApp pour les entreprises qui veulent paraître établies dès la première visite.',
    hero_cta:'Nous écrire sur WhatsApp', hero_cta2:'Voir les projets',
    hero_note:'Première direction visuelle de votre page d\'accueil en 48 h, après validation du brief.',
    show_alt_desktop:'Page d\'accueil de Thiallou Services sur ordinateur : réseaux de transfert et globe montrant l\'argent envoyé vers et depuis la Guinée',
    show_tag:'Projet en ligne', show_meta:'Agence de transfert d\'argent · Conakry, Guinée', show_link:'Voir le site',

    work_eyebrow:'Projets choisis',
    work_h2:'Deux projets en ligne, deux briefs très différents.',
    work_p:'De vraies captures de sites en ligne aujourd\'hui. Ouvrez-les et testez-les vous-même.',
    case_problem:'Le problème', case_decision:'Décision de design', case_deliverable:'Livré', case_link:'Ouvrir le site en ligne',
    c1_meta:'Transfert d\'argent · Conakry, Guinée · Français',
    c1_problem:'Les clients doivent savoir en quelques secondes quels réseaux l\'agence gère, quand elle est ouverte et comment la joindre, surtout depuis un téléphone.',
    c1_decision:'Un globe qui montre l\'argent qui arrive en Guinée et qui en part, puis les huit réseaux en cartes logo reconnaissables. Chaque action clé est à un tap.',
    c1_deliverable:'Un site une page en français : huit réseaux de transfert, horaires, itinéraire, boutons WhatsApp et appel en un tap.',
    c2_meta:'Conciergerie privée · Istanbul · Français / Anglais',
    c2_problem:'Une conciergerie de luxe doit paraître exclusive et digne de confiance avant même qu\'un client écrive, en français comme en anglais.',
    c2_decision:'Une scène d\'Istanbul de nuit, une typographie serif éditoriale et des accents champagne. Peu de mots, beaucoup d\'espace, un seul bouton de demande.',
    c2_deliverable:'Un site bilingue FR/EN : six services haut de gamme, des expériences signature et une demande privée qui arrive directement sur WhatsApp.',

    svc_eyebrow:'Ce qu\'on fait',
    svc_h2:'Un seul studio pour l\'image de votre entreprise en ligne et sa façon de répondre.',
    svc_1_h3:'Sites web', svc_1_p:'Des sites rapides, pensés mobile, qui donnent confiance et donnent envie de vous contacter.',
    svc_2_h3:'Identité de marque', svc_2_p:'Logo, couleurs et typographie pour qu\'une jeune entreprise paraisse établie.',
    svc_3_h3:'Parcours WhatsApp', svc_3_p:'Réponses immédiates aux questions fréquentes et demandes réunies au même endroit, sous votre contrôle.',
    svc_4_h3:'Bases du référencement', svc_4_p:'Structure propre, vitesse et bases du SEO local pour qu\'on vous trouve sur Google.',
    proc_h2:'D\'un message à un site en ligne.',
    proc_1_h3:'Brief', proc_1_p:'Vous nous écrivez sur WhatsApp. Nous posons quelques questions sur votre activité, vos objectifs et votre budget, puis validons le brief ensemble.',
    proc_2_h3:'Concept en 48 h', proc_2_p:'Dans les 48 heures qui suivent la validation du brief, vous recevez une première direction visuelle de votre page d\'accueil. Gratuit et sans engagement.',
    proc_3_h3:'Création et mise en ligne', proc_3_p:'Une fois le devis écrit accepté, nous construisons le site, l\'ajustons avec vous et le mettons en ligne.',

    price_eyebrow:'Offres',
    price_h2:'Trois points de départ clairs.',
    price_p:'Chaque offre a un périmètre défini. Tout ce qui en sort fait l\'objet d\'un devis écrit avant de commencer.',
    plan_starter:'Starter', plan_premium:'Premium', plan_whatsapp:'Site + suivi des demandes WhatsApp',
    plan_badge:'Recommandé', plan_quote:'Sur devis :', plan_cta:'Choisir cette offre',
    plan_1_kind:'Site une page', plan_2_kind:'Site complet et marque', plan_3_kind:'Site, marque et gestion des demandes',
    plan_1_price:'Prix fixé dans votre devis écrit', plan_2_price:'Prix fixé dans votre devis écrit', plan_3_price:'Prix fixé dans votre devis écrit',
    plan_1_i1:'Une landing page premium', plan_1_i2:'Design pensé mobile', plan_1_i3:'SEO de base', plan_1_i4:'Bouton WhatsApp',
    plan_1_q:'pages supplémentaires, traductions.',
    plan_2_i1:'Site multi-sections', plan_2_i2:'Logo et identité visuelle', plan_2_i3:'Textes orientés conversion', plan_2_i4:'Contact et réseaux sociaux',
    plan_2_q:'langues supplémentaires, shooting photo, système de réservation.',
    plan_3_i1:'Tout le contenu de Premium', plan_3_i2:'Réponses WhatsApp automatiques aux questions fréquentes', plan_3_i3:'Demandes reçues réunies et classées pour vous', plan_3_i4:'Conversation transmise à vous quand un humain est nécessaire',
    plan_3_q:'frais officiels de l\'API WhatsApp Business, outils tiers.',
    price_note:'Le nom de domaine et l\'hébergement sont indiqués à part dans chaque devis.',

    contact_eyebrow:'Démarrer un projet',
    contact_h2:'Le plus rapide : un message WhatsApp.',
    contact_p:'Touchez le bouton : WhatsApp s\'ouvre avec un message prêt dans votre langue. Rien n\'est envoyé tant que vous n\'appuyez pas sur envoyer.',
    contact_cta:'Ouvrir WhatsApp', contact_email:'E-mail', contact_studio:'Studio', contact_city:'Istanbul, Turquie · EN / FR / TR',
    plan_chosen:'Offre choisie : {{plan}}. Elle figure déjà dans votre message.',
    form_toggle:'Vous préférez décrire votre projet en détail ?',
    form_name_label:'Votre nom', form_biz_label:'Votre activité', form_biz_ph:'Restaurant, clinique, hôtel...',
    form_plan_label:'Offre', form_plan_unsure:'Je ne sais pas encore',
    form_budget_label:'Budget estimé', form_budget_unsure:'Je ne sais pas encore',
    form_budget_1:'200 $ – 500 $', form_budget_2:'500 $ – 1 000 $', form_budget_3:'1 000 $ et plus',
    form_details_label:'Détails du projet (facultatif)', form_details_ph:'Que doit faire votre site pour votre activité ?',
    form_submit:'Préparer mon message WhatsApp',
    form_error:'Merci d\'indiquer votre nom et votre activité.',
    form_ok:'WhatsApp s\'ouvre avec votre message. Appuyez sur envoyer dans WhatsApp pour nous joindre.',

    footer_tagline:'Studio de design pour sites web, marques et parcours WhatsApp.',
    footer_nav:'Studio', footer_contact:'Contact',
    footer_ig:'TIMBI AI sur Instagram (nouvel onglet)', footer_mail:'Écrire à TIMBI AI par e-mail', wa_float:'Discuter avec TIMBI AI sur WhatsApp',

    wa_quick:'Bonjour TIMBI AI, je voudrais parler d\'un projet de site web pour mon activité.',
    wa_quick_plan:'Bonjour TIMBI AI, l\'offre « {{plan}} » m\'intéresse. Pouvons-nous parler de mon projet ?',
    wa_message:'Bonjour TIMBI AI,\n\nJe souhaite démarrer un projet.\n\nNom : {{name}}\nActivité : {{business}}\nOffre : {{plan}}\nBudget : {{budget}}\n\nDétails :\n{{details}}\n\nEnvoyé depuis timbiai.com',
    wa_empty:'Non précisé',
  },

  /* ─── TÜRKÇE ─── */
  tr: {
    skip:'İçeriğe geç', lang_label:'Dili değiştir', menu_label:'Menüyü aç',
    nav_work:'Projeler', nav_services:'Hizmetler', nav_packages:'Paketler', nav_contact:'İletişim',

    hero_eyebrow:'Tasarım stüdyosu · İstanbul · EN / FR / TR',
    hero_h1a:'Akılda kalan', hero_h1b:'web siteleri.',
    hero_text:'İlk ziyaretten itibaren köklü görünmek isteyen işletmeler için web siteleri, marka kimlikleri ve WhatsApp akışları tasarlıyor ve kuruyoruz.',
    hero_cta:'WhatsApp\'tan yazın', hero_cta2:'Projeleri görün',
    hero_note:'Brif onaylandıktan sonra 48 saat içinde ana sayfanız için ilk görsel yön.',
    show_alt_desktop:'Thiallou Services ana sayfası masaüstünde: transfer ağları ve Gine\'ye gelen ve giden parayı gösteren bir küre',
    show_tag:'Yayındaki proje', show_meta:'Para transferi acentesi · Konakri, Gine', show_link:'Siteyi ziyaret et',

    work_eyebrow:'Seçili işler',
    work_h2:'Yayında iki proje, birbirinden çok farklı iki brif.',
    work_p:'Bugün yayında olan sitelerin gerçek ekran görüntüleri. Açın ve kendiniz deneyin.',
    case_problem:'Sorun', case_decision:'Tasarım kararı', case_deliverable:'Teslim edilen', case_link:'Canlı siteyi aç',
    c1_meta:'Para transferi · Konakri, Gine · Fransızca',
    c1_problem:'Müşteriler, çoğunlukla telefondan, acentenin hangi transfer ağlarıyla çalıştığını, ne zaman açık olduğunu ve nasıl ulaşılacağını saniyeler içinde öğrenmeli.',
    c1_decision:'Gine\'ye gelen ve giden parayı gösteren bir küre, ardından tanınır logo kartlarıyla sekiz ağ. Her önemli işlem tek dokunuş uzaklıkta.',
    c1_deliverable:'Fransızca tek sayfalık site: sekiz transfer ağı, çalışma saatleri, yol tarifi, tek dokunuşla WhatsApp ve arama butonları.',
    c2_meta:'Özel konsiyerj · İstanbul · Fransızca / İngilizce',
    c2_problem:'Lüks bir konsiyerj, müşteri daha yazmadan Fransızca ve İngilizce olarak ayrıcalıklı ve güvenilir hissettirmeli.',
    c2_decision:'Gece İstanbul sahnesi, editoryal serif tipografi ve şampanya vurguları. Az kelime, geniş boşluk, tek net talep butonu.',
    c2_deliverable:'İki dilli FR/EN site: altı premium hizmet, imza deneyimler ve doğrudan WhatsApp\'a düşen özel talep.',

    svc_eyebrow:'Neler yapıyoruz',
    svc_h2:'İşletmenizin çevrimiçi görünümü ve yanıt verme biçimi için tek stüdyo.',
    svc_1_h3:'Web siteleri', svc_1_p:'Ziyaretçilere güven veren ve sizinle iletişime geçmeye teşvik eden hızlı, mobil öncelikli siteler.',
    svc_2_h3:'Marka kimliği', svc_2_p:'Genç bir işletmeyi köklü gösteren logo, renkler ve tipografi.',
    svc_3_h3:'WhatsApp akışları', svc_3_p:'Sık sorulan sorulara anında yanıt ve tek yerde toplanan talepler; kontrol sizde.',
    svc_4_h3:'Arama temelleri', svc_4_p:'Google\'da bulunmanız için temiz yapı, hız ve yerel SEO temelleri.',
    proc_h2:'Bir mesajdan yayındaki siteye.',
    proc_1_h3:'Brif', proc_1_p:'Bize WhatsApp\'tan yazarsınız. İşiniz, hedefleriniz ve bütçeniz hakkında birkaç soru sorar, brifi birlikte onaylarız.',
    proc_2_h3:'48 saatte konsept', proc_2_p:'Brif onaylandıktan sonraki 48 saat içinde ana sayfanız için ilk görsel yönü alırsınız. Ücretsiz ve taahhütsüz.',
    proc_3_h3:'Yapım ve yayın', proc_3_p:'Yazılı teklifi onayladığınızda siteyi kurar, sizinle birlikte son halini verir ve yayına alırız.',

    price_eyebrow:'Paketler',
    price_h2:'Üç net başlangıç noktası.',
    price_p:'Her paketin kapsamı bellidir. Kapsam dışındaki her şey, işe başlamadan önce yazılı olarak fiyatlandırılır.',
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

    contact_eyebrow:'Proje başlatın',
    contact_h2:'En hızlı yol: tek bir WhatsApp mesajı.',
    contact_p:'Butona dokunun: WhatsApp, dilinizde hazır bir mesajla açılır. Siz gönder\'e basana kadar hiçbir şey gönderilmez.',
    contact_cta:'WhatsApp\'ı aç', contact_email:'E-posta', contact_studio:'Stüdyo', contact_city:'İstanbul, Türkiye · EN / FR / TR',
    plan_chosen:'Seçilen paket: {{plan}}. Mesajınıza zaten eklendi.',
    form_toggle:'Projenizi ayrıntılı anlatmayı mı tercih edersiniz?',
    form_name_label:'Adınız', form_biz_label:'İşletmeniz', form_biz_ph:'Restoran, klinik, otel...',
    form_plan_label:'Paket', form_plan_unsure:'Henüz emin değilim',
    form_budget_label:'Tahmini bütçe', form_budget_unsure:'Henüz emin değilim',
    form_budget_1:'7.500 – 20.000 TL', form_budget_2:'20.000 – 45.000 TL', form_budget_3:'45.000 TL ve üzeri',
    form_details_label:'Proje detayları (isteğe bağlı)', form_details_ph:'Siteniz işiniz için ne yapmalı?',
    form_submit:'WhatsApp mesajımı hazırla',
    form_error:'Lütfen adınızı ve işletmenizi yazın.',
    form_ok:'WhatsApp mesajınızla açılıyor. Bize ulaşmak için WhatsApp\'ta gönder\'e basın.',

    footer_tagline:'Web siteleri, markalar ve WhatsApp akışları için tasarım stüdyosu.',
    footer_nav:'Stüdyo', footer_contact:'İletişim',
    footer_ig:'Instagram\'da TIMBI AI (yeni sekmede açılır)', footer_mail:'TIMBI AI\'ye e-posta gönder', wa_float:'WhatsApp\'ta TIMBI AI ile yazışın',

    wa_quick:'Merhaba TIMBI AI, işletmem için bir web sitesi projesi hakkında konuşmak istiyorum.',
    wa_quick_plan:'Merhaba TIMBI AI, "{{plan}}" paketiyle ilgileniyorum. Projem hakkında konuşabilir miyiz?',
    wa_message:'Merhaba TIMBI AI,\n\nBir proje başlatmak istiyorum.\n\nİsim: {{name}}\nİşletme: {{business}}\nPaket: {{plan}}\nBütçe: {{budget}}\n\nDetaylar:\n{{details}}\n\ntimbiai.com\'dan gönderildi',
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
