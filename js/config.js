/* ============================================================================
   Electric Bike by Mohammed — Trottinettes & Vélos (Oujda)
   ----------------------------------------------------------------------------
   BUSINESS CONFIG — replace these values with the real shop details.
   Everything here is a clearly-marked placeholder; nothing is invented.
   ============================================================================ */

window.SHOP = {
  /* --- Identity (replaceable) --- */
  name: "Electric Bike by Mohammed",
  legalName: "Electric Bike by Mohammed — Trottinettes & Vélos",
  tagline: "Trottinettes & Vélos à Oujda",

  /* --- Contact --- */
  phoneDisplay: "07 07 09 14 72",          // displayed phone
  phoneTel: "+212707091472",               // tel: link
  whatsappNumber: "212707091472",          // international format, digits only, no "+"
  email: "contact@electricbikebymohammed.ma",            // REPLACE with real email

  /* --- Address --- */
  city: "Oujda",
  region: "Oriental",
  addressLine1: "M389+GW",
  addressLine2: "Oujda, Maroc",
  postalCode: "60000",

  /* --- Hours (placeholder) --- */
  hours: [
    { d: "Lun - Sam", h: "09h00 – 19h00" },
    { d: "Dimanche", h: "09h30 – 13h00" }
  ],

  /* --- Google Maps embed --- */
  mapsEmbed:
    "https://www.google.com/maps?q=M389%2BGW%20Oujda%20Morocco&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=M389%2BGW%20Oujda%20Morocco",

  /* --- Social --- */
  social: {
    instagram: "https://www.instagram.com/mohammed_bikes",
    tiktok: "https://www.tiktok.com/@mohammed_bikes",
    whatsapp: "https://wa.me/212707091472",
    facebook: "#"
  }
};

/* ============================================================================
   LANGUAGE CONTENT — French (fr) and Moroccan Darija (ar, Arabic script)
   ----------------------------------------------------------------------------
   Darija is written to sound natural to Moroccan customers (not word-for-word
   French). The site switches to RTL when "ar" is selected.
   ============================================================================ */

window.I18N = {
  fr: {
    /* Nav */
    nav_home: "Accueil",
    nav_products: "Produits",
    nav_services: "Services",
    nav_about: "À propos",
    nav_gallery: "Galerie",
    nav_location: "Localisation",
    nav_contact: "Contact",
    nav_cta: "Nous contacter",

    /* Hero */
    hero_kicker: "Electric Bike by Mohammed — Oujda",
    hero_title_1: "Fatigué de marcher",
    hero_title_2: "partout ?",
    hero_sub:
      "Trottinettes électriques, vélos électriques et vélos classiques — et un atelier qui répare tout ça. Déplacez-vous mieux, plus vite, dès aujourd'hui.",
    hero_cta_primary: "Découvrir nos produits",
    hero_cta_secondary: "Nos services",
    hero_scroll: "Défiler pour explorer",

    /* Problem strip */
    problem_kicker: "Le problème",
    problem_title: "Se déplacer en ville, c'est devenu une épreuve.",
    problem_1_title: "Toujours dans les embouteillages",
    problem_1_text:
      "Des heures perdues chaque semaine dans le trafic, alors qu'une trottinette file partout.",
    problem_2_title: "Se garer, un cauchemar",
    problem_2_text:
      "Fini le tour du quartier pour trouver une place. Une roue, et vous êtes arrivé.",
    problem_3_title: "De longues distances à pied",
    problem_3_text:
      "L'école, le marché, le travail — parfois trop loin pour marcher, trop près pour la voiture.",

    /* Intro */
    intro_kicker: "La solution",
    intro_title: "Voici Electric Bike by Mohammed.",
    intro_lead:
      "Un vrai magasin, un vrai atelier, au cœur d'Oujda. Nous vendons des trottinettes et des vélos, et nous les réparons — parce que la mobilité, ça se choisit, mais ça s'entretient aussi.",
    intro_text:
      "Que vous cherchiez une trottinette électrique pour vos trajets quotidiens, un vélo électrique pour vos balades, un vélo classique pour le sport, ou simplement un endroit de confiance pour réparer votre monture — nous sommes là.",
    intro_stat_1: "Catégories de produits",
    intro_stat_2: "Atelier & réparation",
    intro_stat_3: "Service de proximité",

    /* Products */
    products_kicker: "Nos produits",
    products_title: "Ce qu'on vous propose",
    products_sub:
      "Une sélection pensée pour la ville. Présentation catalogue — venez les essayer en magasin.",
    cat_scooters: "Trottinettes électriques",
    cat_scooters_desc:
      "Légères, rapides, repliables. Parfaites pour les trajets quotidiens en ville.",
    cat_ebikes: "Vélos électriques",
    cat_ebikes_desc:
      "Le confort de la pédale, la puissance du moteur. Idéals pour les balades et les distances.",
    cat_bikes: "Vélos classiques",
    cat_bikes_desc:
      "Vélos de ville, VTT et sportifs. Pour le plaisir, le sport et le quotidien.",
    cat_accessories: "Accessoires",
    cat_accessories_desc:
      "Casques, cadenas, éclairages, sacoches — tout pour rouler en sécurité.",
    product_cta: "Demander ce produit",
    products_whatsapp_cta: "Voir plus de produits sur WhatsApp",
    wa_message: "Bonjour, je suis intéressé par ce produit : {product}",
    wa_message_more: "Bonjour, je souhaite voir plus de produits",
    badge_new: "Nouveau",

    /* Product descriptions */
    prod_xiaomi_desc: "Autonomie 70 km · vitesse 25 km/h · repliable",
    prod_kukirin_desc: "Autonomie 60 km · vitesse 45 km/h · suspension",
    prod_segway_desc: "Autonomie 45 km · légère et pliable · idéale en ville",
    prod_moustache_desc: "Assistance 100 km · cadre confort · VTC électrique",
    prod_sparta_desc: "Autonomie 120 km · batterie longue durée · affichage digital",
    prod_phnholun_desc: "Autonomie 80 km · design sportif · 250W",
    prod_capriolo_desc: "Cadre acier · 21 vitesses · garde-boue",
    prod_canyon_desc: "Suspension · pneus tout-terrain · carbone",
    prod_rockrider_desc: "VTT robuste · 21 vitesses · noir rouge",
    prod_casque_desc: "Tailles adultes & enfants · certifié · protection complète",
    prod_chargeur_desc: "Compatible batteries vélos électriques · rapide",
    prod_sonnette_desc: "Vélo, trottinette et scooters · son puissant",

    /* Services */
    services_kicker: "L'atelier",
    services_title: "Réparation & entretien",
    services_sub:
      "Un atelier complet au service de votre mobilité. Nous réparons et entretenons ce que nous vendons.",
    service_1_title: "Réparation",
    service_1_text:
      "Pneus crevés, freins, batteries, moteurs… Nous diagnostiquons et réparons trottinettes et vélos.",
    service_2_title: "Entretien",
    service_2_text:
      "Révisions régulières, graissage, contrôle des freins et de la pression — pour rouler en confiance.",
    service_3_title: "Mise au point & fixation",
    service_3_text:
      "Réglages, serrage, petites fixations. On remet votre monture en parfait état de marche.",
    services_cta: "Prendre rendez-vous",

    /* Why choose us */
    why_kicker: "Pourquoi nous",
    why_title: "Un partenaire, pas juste un vendeur.",
    why_1_title: "Conseil honnête",
    why_1_text:
      "On vous oriente vers le bon produit selon votre usage — pas selon le plus cher.",
    why_2_title: "Atelier intégré",
    why_2_text:
      "Achetez ici, réparez ici. Un interlocuteur unique pour votre mobilité.",
    why_3_title: "Service de proximité",
    why_3_text:
      "Au cœur d'Oujda, disponibles pour vous accompagner après la vente.",
    why_4_title: "Qualité & sécurité",
    why_4_text:
      "Nous sélectionnons des produits fiables et nous assurons leur bon état.",

    /* Gallery */
    gallery_kicker: "Galerie",
    gallery_title: "Le magasin & l'atelier",
    gallery_sub: "Un aperçu de notre univers.",
    gallery_alt_1: "Trottinettes électriques exposées en magasin",
    gallery_alt_2: "Vélo électrique présenté au magasin",
    gallery_alt_3: "L'atelier de réparation Electric Bike by Mohammed",
    gallery_alt_4: "Accessoires et équipements en rayon",

    /* Location */
    location_kicker: "Localisation",
    location_title: "On vous attend à Oujda.",
    location_sub: "Passez nous voir — le magasin et l'atelier sont au même endroit.",
    location_address: "Adresse",
    location_hours: "Horaires",
    location_directions: "Itinéraire",

    /* Contact */
    contact_kicker: "Contact",
    contact_title: "Parlons de votre mobilité.",
    contact_sub: "Une question, un rendez-vous atelier ? Écrivez-nous.",
    contact_call: "Appelez-nous",
    contact_whatsapp: "WhatsApp",
    contact_email: "Email",
    contact_address: "Adresse",

    /* WhatsApp float */
    whatsapp_label: "Discuter sur WhatsApp",

    /* Footer */
    footer_about:
      "Trottinettes & vélos à Oujda — vente, accessoires, réparation et entretien.",
    footer_products: "Produits",
    footer_shop: "Le magasin",
    footer_rights: "Tous droits réservés.",
    footer_credit: "Créé par Mohamed Amine Mahra"
  },

  ar: {
    /* Nav */
    nav_home: "الرئيسية",
    nav_products: "المنتجات",
    nav_services: "الخدمات",
    nav_about: "من نحن",
    nav_gallery: "المعرض",
    nav_location: "الموقع",
    nav_contact: "اتصل بنا",
    nav_cta: "تواصل معنا",

    /* Hero */
    hero_kicker: "إلكتريك بايك باي محمد — وجدة",
    hero_title_1: "مليت من المشي",
    hero_title_2: "فين ما مشيتي؟",
    hero_sub:
      "تروتينات كهربائية، دراجات كهربائية ودراجات عادية — عندنا كل ماتحتاج. حرّك راسك أحسن وأسرع من اليوم.",
    hero_cta_primary: "شوف المنتجات ديالنا",
    hero_cta_secondary: "الخدمات ديالنا",
    hero_scroll: "نزّل باش تكتشف أكثر",

    /* Problem strip */
    problem_kicker: "المشكل",
    problem_title: "التنقل فالمدينة مبقاش ساهل.",
    problem_1_title: "دائماً فالزحام",
    problem_1_text:
      "ساعات ضائعة كل أسبوع فالطرق، بينما التروتينات كتدوز من أي مكان.",
    problem_2_title: "الباركينغ كابوس",
    problem_2_text:
      "خلاص من الدوران باش تلقا بلاصة. عجلة وحدة ووصلتي.",
    problem_3_title: "مسافات طويلة على رجليك",
    problem_3_text:
      "المدرسة، السوق، الخدمة — بعيد باش تمشي، قريب باش تاخد السيارة.",

    /* Intro */
    intro_kicker: "الحل",
    intro_title: "هنا إلكتريك بايك باي محمد.",
    intro_lead:
      "ممحل وورشة فقلب وجدة. كنبيعو التروتينات والدراجات، وكنصلحوهم حتى هما — حيت التنقل كتختارو، ولكن الصيانة ضرورية.",
    intro_text:
      "كتقلب على تروتينات كهربائية للمشوار ديال كل نهار، ولا دراجة كهربائية للتنقل، ولا دراجة عادية للرياضة، ولا بلاصة موثوقة باش تصلح دراجتك — حنا هنا.",
    intro_stat_1: "أنواع المنتجات",
    intro_stat_2: "ورشة وإصلاح",
    intro_stat_3: "خدمة قريبة منك",

    /* Products */
    products_kicker: "المنتجات ديالنا",
    products_title: "شنو كنعرضو عليك",
    products_sub:
      "انتقاء مناسب للمدينة. عرض كتالوج فقط — تعالا جربهم فالمحل.",
    cat_scooters: "تروتينات كهربائية",
    cat_scooters_desc:
      "خفاف، سريعين، قابلين للطي. مثاليين للمشوار اليومي فالمدينة.",
    cat_ebikes: "دراجات كهربائية",
    cat_ebikes_desc:
      "راحة الدواسة وقوة المحرك. مثاليين للتنزه والمسافات.",
    cat_bikes: "دراجات عادية",
    cat_bikes_desc:
      "دراجات المدينة والجبل والرياضة. للمتعة والرياضة واليومي.",
    cat_accessories: "إكسسوارات",
    cat_accessories_desc:
      "خوذات، أقفال، أضواء، حقائب — كلشي باش تمشي بأمان.",
    product_cta: "اطلب هذا المنتج",
    products_whatsapp_cta: "شوف منتجات أكتر فالواتساب",
    wa_message: "السلام عليكم، أنا مهتم بهاد المنتج : {product}",
    wa_message_more: "السلام عليكم، باغي نشوف منتجات أكتر",
    badge_new: "جديد",

    /* Product descriptions */
    prod_xiaomi_desc: "مدى 70 كم · سرعة 25 كم/ساعة · قابل للطي",
    prod_kukirin_desc: "مدى 60 كم · سرعة 45 كم/ساعة · معلقات",
    prod_segway_desc: "مدى 45 كم · خفيفة وقابلة للطي · مثالية للمدينة",
    prod_moustache_desc: "مساعدة 100 كم · هيكل مريح · دراجة كهربائية VTC",
    prod_sparta_desc: "مدى 120 كم · بطارية طويلة العمر · شاشة رقمية",
    prod_phnholun_desc: "مدى 80 كم · تصميم رياضي · 250 واط",
    prod_capriolo_desc: "هيكل فولاذي · 21 سرعة · حماية من الوحل",
    prod_canyon_desc: "نوابض · إطارات لكل التضاريس · كربون",
    prod_rockrider_desc: "VTT متين · 21 سرعة · أسود أحمر",
    prod_casque_desc: "مقاسات للكبار والصغار · معتمد · حماية كاملة",
    prod_chargeur_desc: "متوافق مع بطاريات الدراجات الكهربائية · سريع",
    prod_sonnette_desc: "للدراجات والتروتينات والسكوترات · صوت قوي",

    /* Services */
    services_kicker: "الورشة",
    services_title: "إصلاح وصيانة",
    services_sub:
      "ورشة كاملة فخدمة تحركك. كنصلحو وكنعاونو على صيانة اللي كنبيعوه.",
    service_1_title: "الإصلاح",
    service_1_text:
      "البوري، الفرامل، البطارية، المحرك… كنشخّصو وكنصلحو الترونطينات والدراجات.",
    service_2_title: "الصيانة",
    service_2_text:
      "مراجعات دورية، تشحيم، تفتيش الفرامل والضغط — باش تمشي مطمئن.",
    service_3_title: "الضبط والإصلاح",
    service_3_text:
      "تعديل، شد البراغي، إصلاحات صغيرة. كنرجعو دراجتك لخدمة كاملة.",
    services_cta: "حجز موعد",

    /* Why choose us */
    why_kicker: "علاش حنا",
    why_title: "شريك، مش غير بائع.",
    why_1_title: "نصيحة صادقة",
    why_1_text:
      "كنوجهوك للمنتج المناسب حسب الاستخدام ديالك — ماشي على حساب الغلا.",
    why_2_title: "ورشة مدمج",
    why_2_text:
      "تشرى هنا، تصلح هنا. شخص واحد لتحركك الكامل.",
    why_3_title: "خدمة قريبة",
    why_3_text:
      "فقلب وجدة، متوفرين باش نعاونوك من بعد البيع.",
    why_4_title: "جودة وأمان",
    why_4_text:
      "كنختارو منتجات موثوقة وكنتأكدو من حالتها.",

    /* Gallery */
    gallery_kicker: "المعرض",
    gallery_title: "المحل والورشة",
    gallery_sub: "لمحة على عالمنا.",
    gallery_alt_1: "تروتينات كهربائية معروضة فالمحل",
    gallery_alt_2: "دراجة كهربائية معروضة فالمحل",
    gallery_alt_3: "ورشة التصليح ديال إلكتريك بايك باي محمد",
    gallery_alt_4: "إكسسوارات ومعدات فالرفوف",

    /* Location */
    location_kicker: "الموقع",
    location_title: "كنستناوك فوجدة.",
    location_sub: "تعالا شوفنا — المحل والورشة فبلاصة وحدة.",
    location_address: "العنوان",
    location_hours: "الأوقات",
    location_directions: "الطريق",

    /* Contact */
    contact_kicker: "اتصال",
    contact_title: "هضرو معانا على التحرك ديالكم.",
    contact_sub: "سؤال ولا حجز للورشة؟ كتبولنا.",
    contact_call: "اتصل بينا",
    contact_whatsapp: "واتساب",
    contact_email: "الإيميل",
    contact_address: "العنوان",

    /* WhatsApp float */
    whatsapp_label: "هضر معانا فواتساب",

    /* Footer */
    footer_about:
      "تروتينات ودراجات فوجدة — بيع، إكسسوارات، إصلاح وصيانة.",
    footer_products: "المنتجات",
    footer_shop: "المحل",
    footer_rights: "جميع الحقوق محفوظة.",
    footer_credit: "تصميم وتطوير: محمد أمين مهرة"
  }
};
