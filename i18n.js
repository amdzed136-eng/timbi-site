'use strict';

/* ══════════════════════════════════════════════════
   TIMBI AI — i18n.js
   Languages : EN (default) · FR · TR
   Attributes: data-i18n (text) · data-i18n-ph (placeholder)
               data-i18n-aria (aria-label) · data-i18n-alt (alt)
               data-lang-only="en fr" (block shown only in those languages)
   Prices    : only the owner-validated TL amounts (tools/seo/legal-tr.mjs PRICES), TR only.
   Hero lines: "You imagine it. / We make it happen." are the owner's exact words; do not edit.
   ══════════════════════════════════════════════════ */

const translations = {

  /* ─── ENGLISH ─── */
  en: {
    skip:'Skip to content', lang_label:'Change language', menu_label:'Open menu', scroll_cue:'Explore our world', play_video:'Play the video',
    nav_services:'Services', nav_work:'Work', nav_labs:'Labs', nav_packages:'Packages', nav_contact:'Start a project',
    cat_eyebrow:'Explore our world', cat_h2:'Five worlds. Choose where to begin.',
    w1_t:'What We Make', w2_t:'Selected Work', w3_t:'TIMBI Labs', w4_t:'Packages', w5_t:'Private Consultation',
    back_showroom:'Back to the showroom', next_world:'Next world',

    hero_eyebrow:'Creative technology studio',
    hero_h1a:'You imagine it.', hero_h1b:'We make it happen.',
    hero_sub:'Your vision, transformed into extraordinary digital experiences.',
    hero_cta:'Start Your Project', hero_cta2:'Explore Our Work',
    meta_k1:'Studio', meta_k2:'First concept', meta_k3:'Websites',
    trust_1:'Istanbul', trust_2:'48h after your brief', trust_3:'From $200',

    svc_eyebrow:'What we make', svc_h2:'Five crafts. One standard.',
    svc_p:'Each service is shown, not described. Watch what it does for a business.',
    s1_t:'Web Development', s1_p:'A website that makes people trust you before they ever call.',
    s1_b1:'Designed to turn visitors into enquiries', s1_b2:'Fast on every phone, found on Google', s1_b3:'First homepage concept in 48h', s1_cap:'Assembled in real time',
    s2_t:'Brand Identity', s2_p:'A name people remember, a look they recognise from across the street.',
    s2_b1:'Logo, colours and typography that belong only to you', s2_b2:'One consistent image on signs, social media and your site', s2_b3:'Delivered as a ready-to-use brand guide', s2_cap:'From shapes to a signature',
    s3_t:'AI Automation', s3_p:'Your customers get an answer in seconds, even while you sleep.',
    s3_b1:'Common WhatsApp questions answered instantly', s3_b2:'Every request collected and organised for you', s3_b3:'A human takes over the moment it matters', s3_cap:'Working while you sleep',
    s3_n1:'Client', s3_n2:'Reply', s3_n3:'Booking', s3_n4:'You',
    s3_q:'Are you open on Sunday?', s3_a:'Yes, 10:00 to 17:00. Shall I book you a table?',
    s4_t:'App Development', s4_p:'Your business in your customers\' pocket, one tap away.',
    s4_b1:'Bookings, orders and loyalty in one place', s4_b2:'Feels native on iPhone and Android', s4_b3:'A prototype you can hold before we build', s4_cap:'Tap, book, done',
    s4_hi:'Good evening', s4_ok:'Booked · 20:30',
    s5_t:'E-commerce', s5_p:'A shop that presents your products like a boutique and sells while you rest.',
    s5_b1:'Products shown at their most desirable', s5_b2:'A checkout with no friction, on mobile first', s5_b3:'Orders and stock you can follow at a glance', s5_cap:'From desire to order',
    s5_add:'Add to bag', s5_done:'Order confirmed',

    work_eyebrow:'Selected work', work_h2:'An exhibition of live sites.',
    work_p:'Real clients, online today. Scroll through the actual websites, then open them yourself.',
    c1_tag:'Money transfer · Conakry', c1_alt:'Thiallou Services: money transfer agency website, Conakry',
    c1_p:'An approved money transfer agency in Conakry needed to look as trustworthy online as it is at the counter. We gave it a site that answers every question before the customer walks in.',
    c1_f1:'Eight transfer networks presented on one page', c1_f2:'Live open / closed status from the agency\'s hours', c1_f3:'One tap to WhatsApp, call or directions', c1_f4:'Animated globe showing money in and out of Guinea',
    c2_tag:'Private concierge · Istanbul', c2_alt:'Lifestyle Concierge by Sarah: private concierge website, Istanbul',
    c2_p:'A private concierge for villas, yachts, tables and transfers in Istanbul. The site had to feel as discreet and refined as the service itself.',
    c2_f1:'Istanbul skyline drawn in living particles', c2_f2:'Bilingual, French and English', c2_f3:'Live Istanbul time and instant WhatsApp contact', c2_f4:'Editorial serif typography with a rose-gold accent',
    view_site:'Visit the live site',
    c3_tag:'Your project', c3_title:'Your site could be the next piece in this exhibition.', c3_cta:'Start the conversation',

    labs_h2:'Where imagination meets technology.',
    labs_p:'Our research playground. Every experiment below runs live in your browser. Touch them, they are real.',
    lab_live:'Live · WebGL', lab_live_type:'Live · Variable type', lab_proto_rule:'Prototype · rule-based, no AI', lab_proto_script:'Prototype · scripted demo',
    lab1_t:'Liquid Gold', lab1_aria:'Interactive liquid gold surface',
    lab1_p:'A real-time shader that reacts to your cursor or finger. For brands that want a backdrop no one else has.',
    lab2_t:'Kinetic Type', lab2_p:'Letters that breathe as you approach. Typography as an interface, for headlines people remember.',
    lab3_t:'Brand Sketch', lab3_label:'Your business name', lab3_pair:'Type pairing',
    lab3_p:'Type a name and see a first direction appear: monogram, palette, type pairing. Nothing leaves your browser.',
    lab4_t:'WhatsApp Concierge', lab4_biz:'Café Lumière', lab4_status:'replies instantly',
    lab4_p:'How our WhatsApp follow-up feels for your customers: instant answers, then a human when it matters.',
    lab4_q1:'Opening hours?', lab4_q2:'Book a table', lab4_q3:'Talk to someone',
    lab4_hi:'Hello! Welcome to Café Lumière. How can I help?',
    lab4_a1:'We are open every day from 8:00 to 23:00, Sundays from 10:00.',
    lab4_a2:'With pleasure. For how many people, and at what time?',
    lab4_a3:'Of course. I am passing you to Leyla now, she will reply in a moment.',

    price_eyebrow:'Packages', price_h2:'Three packages. Nothing hidden.',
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

    cfg_eyebrow:'Private consultation', cfg_h2:'Let\'s build something extraordinary.',
    cfg_p:'Six short steps. At the end you get a clear brief you can send us on WhatsApp or by email.',
    cfg_r1:'Type', cfg_r2:'Goals', cfg_r3:'Budget', cfg_r4:'Timeline', cfg_r5:'Contact', cfg_r6:'Summary',
    cfg_step:'Step {{n}} of 6',
    cfg_q1:'What are we creating together?', cfg_q2:'What should it achieve for your business?', cfg_q3:'Which budget feels right?',
    cfg_q4:'When would you like to launch?', cfg_q5:'How can we reach you?', cfg_q6:'Your project, in one page.',
    t_website:'Website', t_ecommerce:'E-commerce', t_app:'Mobile application', t_brand:'Brand identity', t_ai:'AI automation', t_other:'Other',
    cfg_other_label:'Tell us in a few words', cfg_other_ph:'e.g. A booking platform for my clinic',
    cfg_multi:'Choose one or more.',
    g_clients:'Attract more clients', g_premium:'Look more premium', g_sell:'Sell online', g_time:'Save time with automation', g_launch:'Launch a new brand', g_google:'Be found on Google',
    cfg_details_label:'Anything else we should know?', cfg_details_ph:'Your business, your audience, sites you admire…', form_optional:'optional',
    form_budget_1:'$200 – $500', form_budget_2:'$500 – $1,000', form_budget_3:'$1,000+', form_budget_0:'Not defined yet',
    cfg_budget_note:'Every project is confirmed with a fixed price in a written quote.',
    tl_asap:'As soon as possible', tl_month:'Within a month', tl_quarter:'In 2 to 3 months', tl_flex:'I\'m flexible',
    form_name_label:'Name', form_name_ph:'Your full name', form_biz_label:'Business name', form_biz_ph:'e.g. Café Lumière',
    form_email_label:'Email', form_phone_label:'WhatsApp / phone',
    cfg_contact_hint:'Your name, plus an email or a phone number, is enough.',
    cfg_send_wa:'Send on WhatsApp', cfg_send_mail:'Send by email', cfg_copy:'Copy the brief', cfg_copied:'Brief copied',
    form_note:'Nothing is sent until you press send in WhatsApp or your email app.',
    cfg_back:'Back', cfg_next:'Continue', cfg_finish:'See my brief', cfg_restart:'Start again',
    cfg_brief:'Your brief', cfg_brief_empty:'Your choices appear here as you go.', cfg_direct:'Prefer to talk now?',
    cfg_err_type:'Choose what we are creating.', cfg_err_other:'Tell us in a few words what you have in mind.',
    cfg_err_goals:'Choose at least one goal.', cfg_err_budget:'Choose a budget, or "Not defined yet".', cfg_err_timeline:'Choose a timeline.',
    cfg_err_name:'Please add your name.', cfg_err_contact:'Add an email or a phone number so we can answer you.', cfg_err_email:'This email address looks incomplete.',
    k_type:'Project', k_goals:'Goals', k_details:'Details', k_budget:'Budget', k_timeline:'Launch', k_name:'Name', k_business:'Business', k_email:'Email', k_phone:'Phone', k_plan:'Package',
    cfg_subject:'Project brief: {{type}}',
    cfg_message:'Hello TIMBI AI,\n\nHere is my project brief.\n\n{{lines}}\n\nSent from timbiai.com',

    footer_tagline:'Creative technology studio in Istanbul. Websites, brands and AI automation.',
    footer_nav:'Navigate', footer_legal:'Legal',
    footer_ig:'TIMBI AI on Instagram (opens in a new tab)', footer_mail:'Email TIMBI AI',
    m_cta:'WhatsApp',

    wa_quick:'Hello TIMBI AI, I would like to talk about a project for my business.',
    wa_quick_plan:'Hello TIMBI AI, I am interested in the "{{plan}}" package. Can we talk about my project?',
    wa_empty:'Not specified',
  },

  /* ─── FRANÇAIS ─── */
  fr: {
    skip:'Aller au contenu', lang_label:'Changer de langue', menu_label:'Ouvrir le menu', scroll_cue:'Explorer notre univers', play_video:'Lire la vidéo',
    nav_services:'Services', nav_work:'Projets', nav_labs:'Labs', nav_packages:'Offres', nav_contact:'Démarrer un projet',
    cat_eyebrow:'Explorez notre univers', cat_h2:'Cinq univers. Choisissez par où commencer.',
    w1_t:'Ce que nous créons', w2_t:'Projets choisis', w3_t:'TIMBI Labs', w4_t:'Offres', w5_t:'Consultation privée',
    back_showroom:'Retour au showroom', next_world:'Univers suivant',

    hero_eyebrow:'Studio de création technologique',
    hero_h1a:'Vous l\'imaginez.', hero_h1b:'Nous le réalisons.',
    hero_sub:'Votre vision, transformée en expériences digitales extraordinaires.',
    hero_cta:'Démarrer votre projet', hero_cta2:'Découvrir nos réalisations',
    meta_k1:'Studio', meta_k2:'Premier concept', meta_k3:'Sites web',
    trust_1:'Istanbul', trust_2:'48 h après votre brief', trust_3:'Dès 200 $',

    svc_eyebrow:'Ce que nous créons', svc_h2:'Cinq savoir-faire. Une seule exigence.',
    svc_p:'Chaque service est montré, pas décrit. Regardez ce qu\'il change pour une entreprise.',
    s1_t:'Développement web', s1_p:'Un site qui inspire confiance avant même le premier appel.',
    s1_b1:'Pensé pour transformer les visiteurs en demandes', s1_b2:'Rapide sur tous les téléphones, visible sur Google', s1_b3:'Premier concept de page d\'accueil en 48 h', s1_cap:'Assemblé en temps réel',
    s2_t:'Identité de marque', s2_p:'Un nom qu\'on retient, une image qu\'on reconnaît de l\'autre côté de la rue.',
    s2_b1:'Logo, couleurs et typographie qui n\'appartiennent qu\'à vous', s2_b2:'Une image cohérente sur l\'enseigne, les réseaux et le site', s2_b3:'Livrée avec un guide de marque prêt à l\'emploi', s2_cap:'Des formes à une signature',
    s3_t:'Automatisation IA', s3_p:'Vos clients obtiennent une réponse en quelques secondes, même pendant que vous dormez.',
    s3_b1:'Les questions WhatsApp courantes traitées instantanément', s3_b2:'Chaque demande réunie et classée pour vous', s3_b3:'Un humain reprend la main au bon moment', s3_cap:'Au travail pendant votre sommeil',
    s3_n1:'Client', s3_n2:'Réponse', s3_n3:'Réservation', s3_n4:'Vous',
    s3_q:'Vous êtes ouverts dimanche ?', s3_a:'Oui, de 10 h à 17 h. Je vous réserve une table ?',
    s4_t:'Développement d\'applications', s4_p:'Votre entreprise dans la poche de vos clients, à portée de doigt.',
    s4_b1:'Réservations, commandes et fidélité au même endroit', s4_b2:'Naturelle sur iPhone comme sur Android', s4_b3:'Un prototype en main avant de développer', s4_cap:'Toucher, réserver, c\'est fait',
    s4_hi:'Bonsoir', s4_ok:'Réservé · 20:30',
    s5_t:'E-commerce', s5_p:'Une boutique qui présente vos produits comme une maison de luxe et vend pendant que vous vous reposez.',
    s5_b1:'Des produits montrés sous leur meilleur jour', s5_b2:'Un paiement sans friction, pensé mobile', s5_b3:'Commandes et stock lisibles d\'un coup d\'œil', s5_cap:'Du désir à la commande',
    s5_add:'Ajouter au panier', s5_done:'Commande confirmée',

    work_eyebrow:'Réalisations', work_h2:'Une exposition de sites en ligne.',
    work_p:'De vrais clients, en ligne aujourd\'hui. Parcourez les vrais sites, puis ouvrez-les vous-même.',
    c1_tag:'Transfert d\'argent · Conakry', c1_alt:'Thiallou Services : site d\'une agence de transfert d\'argent, Conakry',
    c1_p:'Une agence agréée de transfert d\'argent à Conakry devait inspirer autant confiance en ligne qu\'au guichet. Nous lui avons donné un site qui répond à chaque question avant que le client ne se déplace.',
    c1_f1:'Huit réseaux de transfert présentés sur une seule page', c1_f2:'Statut ouvert / fermé en direct selon les horaires', c1_f3:'WhatsApp, appel ou itinéraire en un geste', c1_f4:'Globe animé des flux d\'argent vers et depuis la Guinée',
    c2_tag:'Conciergerie privée · Istanbul', c2_alt:'Lifestyle Concierge by Sarah : site d\'une conciergerie privée, Istanbul',
    c2_p:'Une conciergerie privée pour villas, yachts, tables et transferts à Istanbul. Le site devait être aussi discret et raffiné que le service.',
    c2_f1:'La silhouette d\'Istanbul dessinée en particules vivantes', c2_f2:'Bilingue, français et anglais', c2_f3:'Heure d\'Istanbul en direct et contact WhatsApp immédiat', c2_f4:'Typographie éditoriale avec un accent or rose',
    view_site:'Voir le site en ligne',
    c3_tag:'Votre projet', c3_title:'Votre site pourrait être la prochaine pièce de cette exposition.', c3_cta:'Engager la conversation',

    labs_h2:'Là où l\'imagination rencontre la technologie.',
    labs_p:'Notre terrain de recherche. Chaque expérience ci-dessous tourne en direct dans votre navigateur. Touchez-les, elles sont réelles.',
    lab_live:'En direct · WebGL', lab_live_type:'En direct · Police variable', lab_proto_rule:'Prototype · à règles, sans IA', lab_proto_script:'Prototype · démo scénarisée',
    lab1_t:'Or liquide', lab1_aria:'Surface d\'or liquide interactive',
    lab1_p:'Un shader temps réel qui réagit à votre curseur ou à votre doigt. Pour les marques qui veulent un décor que personne d\'autre n\'a.',
    lab2_t:'Typographie cinétique', lab2_p:'Des lettres qui respirent quand vous approchez. La typographie comme interface, pour des titres qu\'on retient.',
    lab3_t:'Esquisse de marque', lab3_label:'Le nom de votre entreprise', lab3_pair:'Duo typographique',
    lab3_p:'Tapez un nom et voyez apparaître une première direction : monogramme, palette, duo typographique. Rien ne quitte votre navigateur.',
    lab4_t:'Concierge WhatsApp', lab4_biz:'Café Lumière', lab4_status:'répond instantanément',
    lab4_p:'Ce que vivent vos clients avec notre suivi WhatsApp : des réponses immédiates, puis un humain quand c\'est important.',
    lab4_q1:'Vos horaires ?', lab4_q2:'Réserver une table', lab4_q3:'Parler à quelqu\'un',
    lab4_hi:'Bonjour ! Bienvenue au Café Lumière. Comment puis-je vous aider ?',
    lab4_a1:'Nous sommes ouverts tous les jours de 8 h à 23 h, le dimanche dès 10 h.',
    lab4_a2:'Avec plaisir. Pour combien de personnes, et à quelle heure ?',
    lab4_a3:'Bien sûr. Je vous passe Leyla, elle vous répond dans un instant.',

    price_eyebrow:'Offres', price_h2:'Trois offres. Rien de caché.',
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

    cfg_eyebrow:'Consultation privée', cfg_h2:'Créons ensemble quelque chose d\'extraordinaire.',
    cfg_p:'Six étapes courtes. À la fin, vous obtenez un brief clair à nous envoyer sur WhatsApp ou par e-mail.',
    cfg_r1:'Type', cfg_r2:'Objectifs', cfg_r3:'Budget', cfg_r4:'Délai', cfg_r5:'Contact', cfg_r6:'Résumé',
    cfg_step:'Étape {{n}} sur 6',
    cfg_q1:'Que créons-nous ensemble ?', cfg_q2:'Qu\'est-ce que cela doit apporter à votre activité ?', cfg_q3:'Quel budget vous semble juste ?',
    cfg_q4:'Quand souhaitez-vous lancer ?', cfg_q5:'Comment vous joindre ?', cfg_q6:'Votre projet, en une page.',
    t_website:'Site web', t_ecommerce:'E-commerce', t_app:'Application mobile', t_brand:'Identité de marque', t_ai:'Automatisation IA', t_other:'Autre',
    cfg_other_label:'Dites-le-nous en quelques mots', cfg_other_ph:'Ex. Une plateforme de réservation pour ma clinique',
    cfg_multi:'Un ou plusieurs choix.',
    g_clients:'Attirer plus de clients', g_premium:'Paraître plus haut de gamme', g_sell:'Vendre en ligne', g_time:'Gagner du temps grâce à l\'automatisation', g_launch:'Lancer une nouvelle marque', g_google:'Être trouvé sur Google',
    cfg_details_label:'Autre chose à savoir ?', cfg_details_ph:'Votre activité, votre clientèle, les sites que vous aimez…', form_optional:'facultatif',
    form_budget_1:'200 $ – 500 $', form_budget_2:'500 $ – 1 000 $', form_budget_3:'1 000 $ et plus', form_budget_0:'Pas encore défini',
    cfg_budget_note:'Chaque projet est confirmé avec un prix fixe dans un devis écrit.',
    tl_asap:'Dès que possible', tl_month:'D\'ici un mois', tl_quarter:'Dans 2 à 3 mois', tl_flex:'Je suis flexible',
    form_name_label:'Nom', form_name_ph:'Votre nom complet', form_biz_label:'Nom de l\'entreprise', form_biz_ph:'Ex. Café Lumière',
    form_email_label:'E-mail', form_phone_label:'WhatsApp / téléphone',
    cfg_contact_hint:'Votre nom et un e-mail ou un numéro suffisent.',
    cfg_send_wa:'Envoyer sur WhatsApp', cfg_send_mail:'Envoyer par e-mail', cfg_copy:'Copier le brief', cfg_copied:'Brief copié',
    form_note:'Rien n\'est envoyé tant que vous n\'appuyez pas sur envoyer dans WhatsApp ou votre messagerie.',
    cfg_back:'Retour', cfg_next:'Continuer', cfg_finish:'Voir mon brief', cfg_restart:'Recommencer',
    cfg_brief:'Votre brief', cfg_brief_empty:'Vos choix s\'affichent ici au fil des étapes.', cfg_direct:'Envie d\'en parler tout de suite ?',
    cfg_err_type:'Choisissez ce que nous créons.', cfg_err_other:'Dites-nous en quelques mots ce que vous imaginez.',
    cfg_err_goals:'Choisissez au moins un objectif.', cfg_err_budget:'Choisissez un budget, ou « Pas encore défini ».', cfg_err_timeline:'Choisissez un délai.',
    cfg_err_name:'Merci d\'indiquer votre nom.', cfg_err_contact:'Ajoutez un e-mail ou un numéro pour que nous puissions vous répondre.', cfg_err_email:'Cette adresse e-mail semble incomplète.',
    k_type:'Projet', k_goals:'Objectifs', k_details:'Détails', k_budget:'Budget', k_timeline:'Lancement', k_name:'Nom', k_business:'Entreprise', k_email:'E-mail', k_phone:'Téléphone', k_plan:'Offre',
    cfg_subject:'Brief de projet : {{type}}',
    cfg_message:'Bonjour TIMBI AI,\n\nVoici le brief de mon projet.\n\n{{lines}}\n\nEnvoyé depuis timbiai.com',

    footer_tagline:'Studio de création technologique à Istanbul. Sites web, marques et automatisation IA.',
    footer_nav:'Navigation', footer_legal:'Légal',
    footer_ig:'TIMBI AI sur Instagram (nouvel onglet)', footer_mail:'Écrire à TIMBI AI par e-mail',
    m_cta:'WhatsApp',

    wa_quick:'Bonjour TIMBI AI, je voudrais parler d\'un projet pour mon activité.',
    wa_quick_plan:'Bonjour TIMBI AI, l\'offre « {{plan}} » m\'intéresse. Pouvons-nous parler de mon projet ?',
    wa_empty:'Non précisé',
  },

  /* ─── TÜRKÇE ─── */
  tr: {
    skip:'İçeriğe geç', lang_label:'Dili değiştir', menu_label:'Menüyü aç', scroll_cue:'Dünyamızı keşfedin', play_video:'Videoyu oynat',
    nav_services:'Hizmetler', nav_work:'Projeler', nav_labs:'Labs', nav_packages:'Paketler', nav_contact:'Proje başlat',
    cat_eyebrow:'Dünyamızı keşfedin', cat_h2:'Beş dünya. Nereden başlayacağınızı seçin.',
    w1_t:'Neler Yapıyoruz', w2_t:'Seçili İşler', w3_t:'TIMBI Labs', w4_t:'Paketler', w5_t:'Özel Danışmanlık',
    back_showroom:'Showroom’a dön', next_world:'Sonraki dünya',

    hero_eyebrow:'Yaratıcı teknoloji stüdyosu',
    hero_h1a:'Siz hayal edin.', hero_h1b:'Biz gerçeğe dönüştürelim.',
    hero_sub:'Vizyonunuz, olağanüstü dijital deneyimlere dönüşüyor.',
    hero_cta:'Projenizi başlatın', hero_cta2:'Çalışmalarımızı keşfedin',
    meta_k1:'Stüdyo', meta_k2:'İlk konsept', meta_k3:'Web siteleri',
    trust_1:'İstanbul', trust_2:'Brifinizden 48 saat sonra', trust_3:'7.500 TL\'den',

    svc_eyebrow:'Neler yapıyoruz', svc_h2:'Beş zanaat. Tek standart.',
    svc_p:'Her hizmet anlatılmıyor, gösteriliyor. Bir işletme için ne yaptığını izleyin.',
    s1_t:'Web Geliştirme', s1_p:'İnsanların daha aramadan size güvenmesini sağlayan bir web sitesi.',
    s1_b1:'Ziyaretçileri talebe dönüştürmek için tasarlanır', s1_b2:'Her telefonda hızlı, Google\'da bulunur', s1_b3:'48 saatte ilk ana sayfa konsepti', s1_cap:'Gerçek zamanlı kurulum',
    s2_t:'Marka Kimliği', s2_p:'Akılda kalan bir isim, sokağın karşısından tanınan bir görünüm.',
    s2_b1:'Yalnızca size ait logo, renkler ve tipografi', s2_b2:'Tabelada, sosyal medyada ve sitede tutarlı bir imaj', s2_b3:'Kullanıma hazır bir marka kılavuzuyla teslim', s2_cap:'Şekillerden bir imzaya',
    s3_t:'Yapay Zekâ Otomasyonu', s3_p:'Müşterileriniz, siz uyurken bile saniyeler içinde yanıt alır.',
    s3_b1:'Sık sorulan WhatsApp soruları anında yanıtlanır', s3_b2:'Her talep sizin için toplanır ve düzenlenir', s3_b3:'Önemli an geldiğinde bir insan devralır', s3_cap:'Siz uyurken çalışır',
    s3_n1:'Müşteri', s3_n2:'Yanıt', s3_n3:'Rezervasyon', s3_n4:'Siz',
    s3_q:'Pazar günü açık mısınız?', s3_a:'Evet, 10:00 – 17:00 arası. Size bir masa ayırayım mı?',
    s4_t:'Uygulama Geliştirme', s4_p:'İşletmeniz müşterilerinizin cebinde, bir dokunuş uzağında.',
    s4_b1:'Rezervasyon, sipariş ve sadakat tek yerde', s4_b2:'iPhone ve Android\'de doğal his', s4_b3:'Geliştirmeden önce elinizde bir prototip', s4_cap:'Dokun, ayırt, bitti',
    s4_hi:'İyi akşamlar', s4_ok:'Ayrıldı · 20:30',
    s5_t:'E-ticaret', s5_p:'Ürünlerinizi bir butik gibi sunan ve siz dinlenirken satış yapan bir mağaza.',
    s5_b1:'Ürünler en çekici hâliyle sunulur', s5_b2:'Mobil öncelikli, sürtünmesiz ödeme', s5_b3:'Siparişler ve stok bir bakışta takip edilir', s5_cap:'Arzudan siparişe',
    s5_add:'Sepete ekle', s5_done:'Sipariş onaylandı',

    work_eyebrow:'Seçili projeler', work_h2:'Yayındaki sitelerden bir sergi.',
    work_p:'Gerçek müşteriler, bugün yayında. Gerçek siteleri kaydırarak gezin, sonra kendiniz açın.',
    c1_tag:'Para transferi · Konakri', c1_alt:'Thiallou Services: para transferi acentesi web sitesi, Konakri',
    c1_p:'Konakri\'de yetkili bir para transferi acentesinin internette de gişedeki kadar güven vermesi gerekiyordu. Müşteri daha kapıdan girmeden her soruyu yanıtlayan bir site tasarladık.',
    c1_f1:'Sekiz transfer ağı tek sayfada', c1_f2:'Acentenin saatlerine göre canlı açık / kapalı durumu', c1_f3:'Tek dokunuşla WhatsApp, arama veya yol tarifi', c1_f4:'Gine\'ye giren ve çıkan parayı gösteren animasyonlu küre',
    c2_tag:'Özel konsiyerj · İstanbul', c2_alt:'Lifestyle Concierge by Sarah: özel konsiyerj web sitesi, İstanbul',
    c2_p:'İstanbul\'da villa, yat, restoran ve transfer için özel bir konsiyerj. Site, hizmetin kendisi kadar zarif ve ölçülü olmalıydı.',
    c2_f1:'Canlı parçacıklarla çizilmiş İstanbul silueti', c2_f2:'İki dilli: Fransızca ve İngilizce', c2_f3:'Canlı İstanbul saati ve anında WhatsApp iletişimi', c2_f4:'Pembe altın vurgulu editoryal serif tipografi',
    view_site:'Canlı siteyi ziyaret edin',
    c3_tag:'Sizin projeniz', c3_title:'Bu sergideki bir sonraki eser sizin siteniz olabilir.', c3_cta:'Sohbeti başlatın',

    labs_h2:'Hayal gücünün teknolojiyle buluştuğu yer.',
    labs_p:'Araştırma alanımız. Aşağıdaki her deney tarayıcınızda canlı çalışır. Dokunun, gerçekler.',
    lab_live:'Canlı · WebGL', lab_live_type:'Canlı · Değişken yazı tipi', lab_proto_rule:'Prototip · kural tabanlı, yapay zekâ yok', lab_proto_script:'Prototip · senaryolu demo',
    lab1_t:'Sıvı Altın', lab1_aria:'Etkileşimli sıvı altın yüzeyi',
    lab1_p:'İmlecinize veya parmağınıza tepki veren gerçek zamanlı bir shader. Kimsede olmayan bir arka plan isteyen markalar için.',
    lab2_t:'Kinetik Tipografi', lab2_p:'Yaklaştıkça nefes alan harfler. Akılda kalan başlıklar için arayüz olarak tipografi.',
    lab3_t:'Marka Taslağı', lab3_label:'İşletmenizin adı', lab3_pair:'Yazı tipi eşleşmesi',
    lab3_p:'Bir isim yazın ve ilk yönün belirdiğini görün: monogram, palet, yazı tipi eşleşmesi. Hiçbir şey tarayıcınızdan çıkmaz.',
    lab4_t:'WhatsApp Konsiyerj', lab4_biz:'Café Lumière', lab4_status:'anında yanıt verir',
    lab4_p:'WhatsApp takibimiz müşterileriniz için nasıl hissettirir: anında yanıtlar, önemli olduğunda bir insan.',
    lab4_q1:'Çalışma saatleri?', lab4_q2:'Masa ayırt', lab4_q3:'Biriyle konuşmak istiyorum',
    lab4_hi:'Merhaba! Café Lumière\'e hoş geldiniz. Nasıl yardımcı olabilirim?',
    lab4_a1:'Her gün 08:00 – 23:00 arası, pazar günleri 10:00\'dan itibaren açığız.',
    lab4_a2:'Memnuniyetle. Kaç kişi ve saat kaçta?',
    lab4_a3:'Tabii. Sizi şimdi Leyla\'ya aktarıyorum, birazdan yanıt verecek.',

    price_eyebrow:'Paketler', price_h2:'Üç paket. Gizli hiçbir şey yok.',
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

    cfg_eyebrow:'Özel görüşme', cfg_h2:'Birlikte olağanüstü bir şey yaratalım.',
    cfg_p:'Altı kısa adım. Sonunda bize WhatsApp\'tan veya e-postayla gönderebileceğiniz net bir brif elde edersiniz.',
    cfg_r1:'Tür', cfg_r2:'Hedefler', cfg_r3:'Bütçe', cfg_r4:'Zaman', cfg_r5:'İletişim', cfg_r6:'Özet',
    cfg_step:'Adım {{n}} / 6',
    cfg_q1:'Birlikte ne yaratıyoruz?', cfg_q2:'İşiniz için ne başarmalı?', cfg_q3:'Hangi bütçe size uygun?',
    cfg_q4:'Ne zaman yayına almak istersiniz?', cfg_q5:'Size nasıl ulaşalım?', cfg_q6:'Projeniz, tek sayfada.',
    t_website:'Web sitesi', t_ecommerce:'E-ticaret', t_app:'Mobil uygulama', t_brand:'Marka kimliği', t_ai:'Yapay zekâ otomasyonu', t_other:'Diğer',
    cfg_other_label:'Birkaç kelimeyle anlatın', cfg_other_ph:'Örn. Kliniğim için bir randevu platformu',
    cfg_multi:'Bir veya birden fazla seçin.',
    g_clients:'Daha fazla müşteri çekmek', g_premium:'Daha prestijli görünmek', g_sell:'Online satış yapmak', g_time:'Otomasyonla zaman kazanmak', g_launch:'Yeni bir marka başlatmak', g_google:'Google\'da bulunmak',
    cfg_details_label:'Bilmemiz gereken başka bir şey var mı?', cfg_details_ph:'İşiniz, kitleniz, beğendiğiniz siteler…', form_optional:'isteğe bağlı',
    form_budget_1:'7.500 – 20.000 TL', form_budget_2:'20.000 – 45.000 TL', form_budget_3:'45.000 TL ve üzeri', form_budget_0:'Henüz belirlenmedi',
    cfg_budget_note:'Her proje yazılı bir teklifte sabit fiyatla onaylanır.',
    tl_asap:'Mümkün olan en kısa sürede', tl_month:'Bir ay içinde', tl_quarter:'2 – 3 ay içinde', tl_flex:'Esneğim',
    form_name_label:'Ad', form_name_ph:'Adınız soyadınız', form_biz_label:'İşletme adı', form_biz_ph:'Örn. Café Lumière',
    form_email_label:'E-posta', form_phone_label:'WhatsApp / telefon',
    cfg_contact_hint:'Adınız ve bir e-posta veya telefon numarası yeterli.',
    cfg_send_wa:'WhatsApp\'tan gönder', cfg_send_mail:'E-postayla gönder', cfg_copy:'Brifi kopyala', cfg_copied:'Brif kopyalandı',
    form_note:'WhatsApp\'ta veya e-posta uygulamanızda gönder\'e basana kadar hiçbir şey gönderilmez.',
    cfg_back:'Geri', cfg_next:'Devam', cfg_finish:'Brifimi gör', cfg_restart:'Baştan başla',
    cfg_brief:'Brifiniz', cfg_brief_empty:'Seçimleriniz ilerledikçe burada görünür.', cfg_direct:'Hemen konuşmak mı istersiniz?',
    cfg_err_type:'Ne yarattığımızı seçin.', cfg_err_other:'Aklınızdakini birkaç kelimeyle anlatın.',
    cfg_err_goals:'En az bir hedef seçin.', cfg_err_budget:'Bir bütçe veya "Henüz belirlenmedi" seçin.', cfg_err_timeline:'Bir zaman aralığı seçin.',
    cfg_err_name:'Lütfen adınızı yazın.', cfg_err_contact:'Size yanıt verebilmemiz için bir e-posta veya telefon ekleyin.', cfg_err_email:'Bu e-posta adresi eksik görünüyor.',
    k_type:'Proje', k_goals:'Hedefler', k_details:'Detaylar', k_budget:'Bütçe', k_timeline:'Yayın', k_name:'Ad', k_business:'İşletme', k_email:'E-posta', k_phone:'Telefon', k_plan:'Paket',
    cfg_subject:'Proje brifi: {{type}}',
    cfg_message:'Merhaba TIMBI AI,\n\nProje brifim aşağıda.\n\n{{lines}}\n\ntimbiai.com\'dan gönderildi',

    footer_tagline:'İstanbul\'da yaratıcı teknoloji stüdyosu. Web siteleri, markalar ve yapay zekâ otomasyonu.',
    footer_nav:'Gezinme', footer_legal:'Yasal',
    footer_ig:'Instagram\'da TIMBI AI (yeni sekmede açılır)', footer_mail:'TIMBI AI\'ye e-posta gönder',
    m_cta:'WhatsApp',

    wa_quick:'Merhaba TIMBI AI, işletmem için bir proje hakkında konuşmak istiyorum.',
    wa_quick_plan:'Merhaba TIMBI AI, "{{plan}}" paketiyle ilgileniyorum. Projem hakkında konuşabilir miyiz?',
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
  // A static language URL (/fr/..., /tr/...) always wins, so crawlers and visitors see the language of the address.
  const fromPath = (location.pathname.match(/^\/(fr|tr)\//) || [])[1];
  if (fromPath) return fromPath;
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

/* Public API used by js/main.js */
window.getCurrentLang = () => currentLang;
window.getTranslation = key => (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || '';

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
      // Go to the static URL of that language when the page has one (the Turkish home /tr/ is a separate
      // landing page, so on the home page Turkish is still switched in place).
      const alt = document.querySelector(`link[rel="alternate"][hreflang="${btn.dataset.lang}"]`);
      if (alt && new URL(alt.href).pathname !== '/tr/' && new URL(alt.href).pathname !== location.pathname) {
        store(STORAGE_KEY, btn.dataset.lang);
        location.href = new URL(alt.href).pathname + location.search;
        return;
      }
      applyTranslations(btn.dataset.lang);
      store(STORAGE_KEY, btn.dataset.lang);
      close();
      toggle?.focus();
    });
  });
});
