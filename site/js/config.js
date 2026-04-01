// ╔══════════════════════════════════════════════════════════════╗
// ║         YOUR PERSON ABROAD — WEBSITE DASHBOARD              ║
// ║                                                              ║
// ║  📋  This file controls ALL content on your website.         ║
// ║  ✏️  Edit text between "quotes" and save the file.           ║
// ║  🌐  Content is provided in EN, ES, PT (Brazil) and FR.      ║
// ║                                                              ║
// ║  ⚠️  RULES:                                                  ║
// ║   • Keep commas at the end of lines                          ║
// ║   • Keep curly braces { } and square brackets [ ]            ║
// ║   • Keep text inside "quotation marks"                       ║
// ║   • To add items, copy an existing block and paste below     ║
// ╚══════════════════════════════════════════════════════════════╝

const CONFIG = {

  // ─────────────────────────────────────────
  //  🔧  GENERAL SETTINGS
  // ─────────────────────────────────────────
  site: {
    name: "Your Person Abroad",
    acronym: "YPA",
    slogan: {
      en: "There is always a way",
      es: "Siempre hay un camino",
      pt: "Sempre há um caminho",
      fr: "Il y a toujours un chemin",
    },
    // Your contact email (shown on the website)
    email: "hello@yourpersonabroad.com",
    // Calendly link for booking calls
    calendlyUrl: "https://calendly.com/yourpersonabroad/discovery",
    // Social media links
    instagram: "https://instagram.com/yourpersonabroad",
    // Default language shown when the site loads ("en" or "es")
    defaultLang: "en",
  },

  // ─────────────────────────────────────────
  //  🏷️  SERVICE NAV LABELS & DESTINATIONS
  //  Used for the quick-access service dropdowns
  // ─────────────────────────────────────────
  serviceLabels: {
    en: { migrate: "Migrate",      study: "Study",    settle: "Settle",        travel: "Travel" },
    es: { migrate: "Migrar",       study: "Estudiar", settle: "Establecerse",   travel: "Viajar" },
    pt: { migrate: "Imigrar",      study: "Estudar",  settle: "Estabelecer",    travel: "Viajar" },
    fr: { migrate: "Immigrer",     study: "Étudier",  settle: "S'Installer",   travel: "Voyager" },
  },

  serviceDestinations: {
    study: {
      en: [
        { label: "Germany 🇩🇪",     link: "study-germany.html" },
        { label: "Netherlands 🇳🇱",  link: "study-netherlands.html" },
        { label: "Belgium 🇧🇪",     link: "study-belgium.html" },
        { label: "Romania 🇷🇴",     link: "study-romania.html" },
      ],
      es: [
        { label: "Alemania 🇩🇪",    link: "study-germany.html" },
        { label: "Países Bajos 🇳🇱", link: "study-netherlands.html" },
        { label: "Bélgica 🇧🇪",     link: "study-belgium.html" },
        { label: "Rumanía 🇷🇴",     link: "study-romania.html" },
      ],
      pt: [
        { label: "Alemanha 🇩🇪",    link: "study-germany.html" },
        { label: "Países Baixos 🇳🇱",link: "study-netherlands.html" },
        { label: "Bélgica 🇧🇪",     link: "study-belgium.html" },
        { label: "Romênia 🇷🇴",     link: "study-romania.html" },
      ],
      fr: [
        { label: "Allemagne 🇩🇪",   link: "study-germany.html" },
        { label: "Pays-Bas 🇳🇱",    link: "study-netherlands.html" },
        { label: "Belgique 🇧🇪",    link: "study-belgium.html" },
        { label: "Roumanie 🇷🇴",    link: "study-romania.html" },
      ],
    },
    migrate: {
      en: [
        { label: "Germany 🇩🇪",      link: "migrate-germany.html" },
        { label: "Belgium 🇧🇪",     link: "migrate-belgium.html" },
        { label: "Netherlands 🇳🇱",  link: "migrate-netherlands.html" },
        { label: "Italy 🇮🇹",        link: "migrate-italy.html" },
        { label: "Ecuador 🇪🇨",      link: "migrate-ecuador.html" },
        { label: "Bahrain 🇧🇭",      link: "migrate-bahrain.html" },
      ],
      es: [
        { label: "Alemania 🇩🇪",     link: "migrate-germany.html" },
        { label: "Bélgica 🇧🇪",      link: "migrate-belgium.html" },
        { label: "Países Bajos 🇳🇱",  link: "migrate-netherlands.html" },
        { label: "Italia 🇮🇹",        link: "migrate-italy.html" },
        { label: "Ecuador 🇪🇨",       link: "migrate-ecuador.html" },
        { label: "Baréin 🇧🇭",        link: "migrate-bahrain.html" },
      ],
      pt: [
        { label: "Alemanha 🇩🇪",     link: "migrate-germany.html" },
        { label: "Bélgica 🇧🇪",      link: "migrate-belgium.html" },
        { label: "Países Baixos 🇳🇱", link: "migrate-netherlands.html" },
        { label: "Itália 🇮🇹",        link: "migrate-italy.html" },
        { label: "Equador 🇪🇨",       link: "migrate-ecuador.html" },
        { label: "Bahrein 🇧🇭",       link: "migrate-bahrain.html" },
      ],
      fr: [
        { label: "Allemagne 🇩🇪",    link: "migrate-germany.html" },
        { label: "Belgique 🇧🇪",     link: "migrate-belgium.html" },
        { label: "Pays-Bas 🇳🇱",     link: "migrate-netherlands.html" },
        { label: "Italie 🇮🇹",        link: "migrate-italy.html" },
        { label: "Équateur 🇪🇨",      link: "migrate-ecuador.html" },
        { label: "Bahreïn 🇧🇭",       link: "migrate-bahrain.html" },
      ],
    },
    settle: {
      en: [
        { label: "Berlin 🇩🇪",      link: "settle-berlin.html" },
        { label: "Hamburg 🇩🇪",     link: "settle-hamburg.html" },
        { label: "Freiburg 🇩🇪",    link: "settle-freiburg.html" },
        { label: "Frankfurt 🇩🇪",   link: "settle-frankfurt.html" },
        { label: "Quito 🇪🇨",       link: "settle-quito.html" },
        { label: "Rome 🇮🇹",        link: "settle-rome.html" },
        { label: "Brussels 🇧🇪",    link: "settle-brussels.html" },
        { label: "Amsterdam 🇳🇱",   link: "settle-amsterdam.html" },
      ],
      es: [
        { label: "Berlín 🇩🇪",      link: "settle-berlin.html" },
        { label: "Hamburgo 🇩🇪",    link: "settle-hamburg.html" },
        { label: "Freiburgo 🇩🇪",   link: "settle-freiburg.html" },
        { label: "Fráncfort 🇩🇪",   link: "settle-frankfurt.html" },
        { label: "Quito 🇪🇨",       link: "settle-quito.html" },
        { label: "Roma 🇮🇹",        link: "settle-rome.html" },
        { label: "Bruselas 🇧🇪",    link: "settle-brussels.html" },
        { label: "Ámsterdam 🇳🇱",   link: "settle-amsterdam.html" },
      ],
      pt: [
        { label: "Berlim 🇩🇪",      link: "settle-berlin.html" },
        { label: "Hamburgo 🇩🇪",    link: "settle-hamburg.html" },
        { label: "Freiburgo 🇩🇪",   link: "settle-freiburg.html" },
        { label: "Frankfurt 🇩🇪",   link: "settle-frankfurt.html" },
        { label: "Quito 🇪🇨",       link: "settle-quito.html" },
        { label: "Roma 🇮🇹",        link: "settle-rome.html" },
        { label: "Bruxelas 🇧🇪",    link: "settle-brussels.html" },
        { label: "Amsterdã 🇳🇱",    link: "settle-amsterdam.html" },
      ],
      fr: [
        { label: "Berlin 🇩🇪",      link: "settle-berlin.html" },
        { label: "Hambourg 🇩🇪",    link: "settle-hamburg.html" },
        { label: "Fribourg 🇩🇪",    link: "settle-freiburg.html" },
        { label: "Francfort 🇩🇪",   link: "settle-frankfurt.html" },
        { label: "Quito 🇪🇨",       link: "settle-quito.html" },
        { label: "Rome 🇮🇹",        link: "settle-rome.html" },
        { label: "Bruxelles 🇧🇪",   link: "settle-brussels.html" },
        { label: "Amsterdam 🇳🇱",   link: "settle-amsterdam.html" },
      ],
    },
  },

  // ─────────────────────────────────────────
  //  🔤  UI STRINGS (buttons, labels used in JS)
  // ─────────────────────────────────────────
  ui: {
    en: {
      learnMore: "Learn More",
      youllReceive: "You'll Receive",
      bookCall: "Book a Free Discovery Call",
      bookStrategy: "Book a Strategy Session",
      scheduleCall: "Schedule Your Free Discovery Call",
      openScheduling: "Open Scheduling Page",
      scheduleHint: "Click the button below to choose a time that works for you.",
      calendlyTip: "💡 Tip: Replace this section with your Calendly inline widget code.",
      included: "What's Included",
      ctaTitle: "Ready to Take the Next Step?",
      ctaSubtitle: "Because there is always a way. Book a free discovery call and let's map out your journey together.",
      ctaButton: "Book Your Free Call",
      faqTitle: "Frequently Asked Questions",
      faqSubtitle: "Everything you need to know before getting started",
      servicesTitle: "What We Offer",
      servicesSubtitle: "Comprehensive support packages for every stage of your international journey",
      aboutCta: "Let's Work Together",
      aboutCtaSubtitle: "Ready to start your journey? We'd love to hear your story. There is always a way.",
      testimonialsTitle: "What Our Clients Say",
      blogTitle: "Blog",
      blogSubtitle: "Stories, tips, and insights for your international journey",
      blogComingSoon: "We're working on insightful articles to help you on your journey. Stay tuned!",
      readMore: "Read More",
    },
    es: {
      learnMore: "Saber Más",
      youllReceive: "Recibirás",
      bookCall: "Reserva tu Llamada Gratuita",
      bookStrategy: "Reserva una Sesión",
      scheduleCall: "Agenda Tu Llamada Gratuita",
      openScheduling: "Abrir Página de Agenda",
      scheduleHint: "Haz clic en el botón de abajo para elegir un horario que te funcione.",
      calendlyTip: "💡 Consejo: Reemplaza esta sección con tu código de widget inline de Calendly.",
      included: "Qué Incluye",
      ctaTitle: "¿Listo Para Dar el Siguiente Paso?",
      ctaSubtitle: "Porque siempre hay un camino. Reserva una llamada gratuita y tracemos tu camino juntos.",
      ctaButton: "Reserva Tu Llamada Gratuita",
      faqTitle: "Preguntas Frecuentes",
      faqSubtitle: "Todo lo que necesitas saber antes de comenzar",
      servicesTitle: "Lo Que Ofrecemos",
      servicesSubtitle: "Paquetes de apoyo integral para cada etapa de tu camino internacional",
      aboutCta: "Trabajemos Juntos",
      aboutCtaSubtitle: "¿Listo para comenzar tu camino? Nos encantaría escuchar tu historia. Siempre hay un camino.",
      testimonialsTitle: "Lo Que Dicen Nuestros Clientes",
      blogTitle: "Blog",
      blogSubtitle: "Historias, consejos y perspectivas para tu camino internacional",
      blogComingSoon: "Estamos trabajando en artículos para ayudarte en tu camino. ¡Estén atentos!",
      readMore: "Leer Más",
    },
    pt: {
      learnMore: "Saiba Mais",
      youllReceive: "Você Receberá",
      bookCall: "Agende sua Chamada Gratuita",
      bookStrategy: "Agende uma Sessão",
      scheduleCall: "Agende sua Chamada Gratuita",
      openScheduling: "Abrir Página de Agendamento",
      scheduleHint: "Clique no botão abaixo para escolher um horário que funcione para você.",
      calendlyTip: "💡 Dica: Substitua esta seção pelo código do widget inline do Calendly.",
      included: "O que está Incluído",
      ctaTitle: "Pronto Para Dar o Próximo Passo?",
      ctaSubtitle: "Porque sempre há um caminho. Agende uma chamada gratuita e vamos traçar sua jornada juntos.",
      ctaButton: "Agende sua Chamada Gratuita",
      faqTitle: "Perguntas Frequentes",
      faqSubtitle: "Tudo que você precisa saber antes de começar",
      servicesTitle: "O Que Oferecemos",
      servicesSubtitle: "Pacotes de suporte completo para cada etapa da sua jornada internacional",
      aboutCta: "Vamos Trabalhar Juntos",
      aboutCtaSubtitle: "Pronto para começar sua jornada? Adoraríamos ouvir sua história. Sempre há um caminho.",
      testimonialsTitle: "O Que Nossos Clientes Dizem",
      blogTitle: "Blog",
      blogSubtitle: "Histórias, dicas e perspectivas para sua jornada internacional",
      blogComingSoon: "Estamos preparando artigos para ajudá-lo em sua jornada. Fique atento!",
      readMore: "Leia Mais",
    },
    fr: {
      learnMore: "En Savoir Plus",
      youllReceive: "Vous Recevrez",
      bookCall: "Réserver votre Appel Gratuit",
      bookStrategy: "Réserver une Session",
      scheduleCall: "Planifier votre Appel Gratuit",
      openScheduling: "Ouvrir la Page de Réservation",
      scheduleHint: "Cliquez sur le bouton ci-dessous pour choisir un créneau qui vous convient.",
      calendlyTip: "💡 Astuce : Remplacez cette section par votre code de widget inline Calendly.",
      included: "Ce qui est Inclus",
      ctaTitle: "Prêt à Passer à l'Étape Suivante ?",
      ctaSubtitle: "Parce qu'il y a toujours un chemin. Réservez un appel découverte gratuit et traçons votre parcours ensemble.",
      ctaButton: "Réserver votre Appel Gratuit",
      faqTitle: "Questions Fréquentes",
      faqSubtitle: "Tout ce que vous devez savoir avant de commencer",
      servicesTitle: "Ce Que Nous Proposons",
      servicesSubtitle: "Packages de soutien complets pour chaque étape de votre parcours international",
      aboutCta: "Travaillons Ensemble",
      aboutCtaSubtitle: "Prêt à commencer votre parcours ? Nous adorerions entendre votre histoire. Il y a toujours un chemin.",
      testimonialsTitle: "Ce Que Disent Nos Clients",
      blogTitle: "Blog",
      blogSubtitle: "Histoires, conseils et perspectives pour votre parcours international",
      blogComingSoon: "Nous préparons des articles pour vous accompagner dans votre parcours. Restez à l'écoute !",
      readMore: "Lire la Suite",
    },
  },

  // ─────────────────────────────────────────
  //  🧭  NAVIGATION MENU
  // ─────────────────────────────────────────
  nav: {
    en: {
      home: "Home",
      about: "About",
      study: "Study",
      settle: "Settle",
      migrate: "Migrate",
      travel: "Travel",
      blog: "Blog",
      contact: "Contact",
    },
    es: {
      home: "Inicio",
      about: "Nosotros",
      study: "Estudiar",
      settle: "Establecerse",
      migrate: "Migrar",
      travel: "Viajar",
      blog: "Blog",
      contact: "Contacto",
    },
    pt: {
      home: "Início",
      about: "Sobre",
      study: "Estudar",
      settle: "Estabelecer",
      migrate: "Imigrar",
      travel: "Viajar",
      blog: "Blog",
      contact: "Contato",
    },
    fr: {
      home: "Accueil",
      about: "À Propos",
      study: "Étudier",
      settle: "S'Installer",
      migrate: "Immigrer",
      travel: "Voyager",
      blog: "Blog",
      contact: "Contact",
    },
  },

  // ─────────────────────────────────────────
  //  🏠  HOME PAGE — HERO SECTION
  // ─────────────────────────────────────────
  hero: {
    en: {
      title: "Your trusted guide through every international transition",
      subtitle: "Study abroad, migrate, settle, or travel — with a team that's been there. At YPA (Your Person Abroad), we combine practical roadmaps, cultural translation, and emotional support.",
      cta1: "Book a Free Discovery Call",
      cta2: "Explore What We Offer",
    },
    es: {
      title: "Tu guía de confianza en cada transición internacional",
      subtitle: "Estudia en el extranjero, migra, establécete o viaja — con un equipo que ya lo vivió. En YPA (Your Person Abroad), combinamos hojas de ruta prácticas, traducción cultural y apoyo emocional.",
      cta1: "Reserva tu Llamada Gratuita",
      cta2: "Explora Lo Que Ofrecemos",
    },    pt: {
      title: "Seu guia de confiança em cada transição internacional",
      subtitle: "Estude no exterior, emigre, se estabeleça ou viaje — com uma equipe que já viveu isso. Na YPA (Your Person Abroad), combinamos roteiros práticos, tradução cultural e apoio emocional.",
      cta1: "Agende uma Chamada Gratuita",
      cta2: "Explore O Que Oferecemos",
    },
    fr: {
      title: "Votre guide de confiance pour chaque transition internationale",
      subtitle: "Étudier à l'étranger, émigrer, s'installer ou voyager — avec une équipe qui l'a vécu. Chez YPA (Your Person Abroad), nous allions feuilles de route pratiques, traduction culturelle et soutien émotionnel.",
      cta1: "Réserver un Appel Gratuit",
      cta2: "Explorer Ce Que Nous Proposons",
    },  },

  // ─────────────────────────────────────────
  //  📊  TRUST STATS (shown below the hero)
  // ─────────────────────────────────────────
  stats: [
    { number: "6+",  emoji: "🌍", en: "Languages Spoken",   es: "Idiomas",                pt: "Idiomas Falados",          fr: "Langues Parlées" },
    { number: "60+", emoji: "🧭",  en: "Countries Visited",  es: "Países Visitados",       pt: "Países Visitados",         fr: "Pays Visités" },
    { number: "10+", emoji: "📅", en: "Years Living Abroad", es: "Años en el Extranjero", pt: "Anos no Exterior",          fr: "Ans à l'Étranger" },
    { number: "100%",emoji: "💛", en: "Independent Advice",  es: "Asesoría Independiente",pt: "Consultoria Independente",  fr: "Conseil Indépendant" },
  ],

  // ─────────────────────────────────────────
  //  🎯  SERVICES OVERVIEW (Home page cards)
  // ─────────────────────────────────────────
  servicesOverview: {
    en: {
      sectionTitle: "How Can We Help You?",
      sectionSubtitle: "Four areas of support for your international journey",
    },
    es: {
      sectionTitle: "¿Cómo Podemos Ayudarte?",
      sectionSubtitle: "Cuatro áreas de apoyo para tu camino internacional",
    },
    pt: {
      sectionTitle: "Como Podemos Ajudar?",
      sectionSubtitle: "Quatro áreas de suporte para sua jornada internacional",
    },
    fr: {
      sectionTitle: "Comment Pouvons-Nous Vous Aider ?",
      sectionSubtitle: "Quatre axes de soutien pour votre parcours international",
    },
  },

  services: [
    {
      id: "study",
      emoji: "🎓",
      color: "#4F46E5",
      price: "€800 – €1,200",
      en: {
        title: "Study in Germany",
        shortDesc: "From program selection to your first day on campus. Full application support for international students.",
        longDesc: "Applicants struggle with university and program selection, Uni-Assist, document requirements, translations, motivation letters, and timelines. We guide you through every step.",
        modules: [
          "Profile Assessment — goals, strengths, budget, language plan",
          "Program & University Mapping — public vs private, English vs German, career alignment",
          "Application System Navigation — Uni-Assist setup, document checklist, deadline planning",
          "Narrative & Positioning — CV structuring, motivation letter, scholarship orientation (DAAD)",
          "Pre-Arrival Readiness — visa checklist, housing strategy, insurance, adaptation preparation",
        ],
        deliverables: [
          "Personalized roadmap PDF",
          "Document checklist",
          "Application timeline",
          "Reviewed CV & motivation letter",
        ],
        duration: "3–6 months of support",
      },
      es: {
        title: "Estudiar en Alemania",
        shortDesc: "Desde la selección del programa hasta tu primer día en el campus. Apoyo completo para estudiantes internacionales.",
        longDesc: "Los solicitantes tienen dificultades con la selección de universidades, Uni-Assist, requisitos de documentos, traducciones, cartas de motivación y plazos. Te guiamos en cada paso.",
        modules: [
          "Evaluación de Perfil — objetivos, fortalezas, presupuesto, plan de idiomas",
          "Mapeo de Programas y Universidades — pública vs privada, inglés vs alemán, alineación profesional",
          "Navegación del Sistema de Aplicación — configuración Uni-Assist, checklist de documentos, planificación de plazos",
          "Narrativa y Posicionamiento — estructuración de CV, carta de motivación, orientación de becas (DAAD)",
          "Preparación Pre-Llegada — checklist de visa, estrategia de vivienda, seguro, preparación para la adaptación",
        ],
        deliverables: [
          "Hoja de ruta personalizada (PDF)",
          "Checklist de documentos",
          "Cronograma de aplicación",
          "CV y carta de motivación revisados",
        ],
        duration: "3–6 meses de acompañamiento",
      },
      pt: {
        title: "Estudar na Alemanha",
        shortDesc: "Da seleção do programa ao seu primeiro dia no campus. Suporte completo para estudantes internacionais.",
        longDesc: "Os candidatos enfrentam dificuldades com a seleção de universidades, Uni-Assist, requisitos de documentos, traduções, cartas de motivação e prazos. Nós te guiamos em cada etapa.",
        modules: [
          "Avaliação de Perfil — objetivos, pontos fortes, orçamento, plano de idiomas",
          "Mapeamento de Programas e Universidades — pública vs privada, inglês vs alemão, alinhamento de carreira",
          "Navegação do Sistema de Candidatura — configuração Uni-Assist, checklist de documentos, planejamento de prazos",
          "Narrativa e Posicionamento — estruturação de CV, carta de motivação, orientação de bolsas (DAAD)",
          "Preparação Pré-Chegada — checklist de visto, estratégia de moradia, seguro, preparação para adaptação",
        ],
        deliverables: [
          "PDF de roteiro personalizado",
          "Checklist de documentos",
          "Cronograma de candidatura",
          "CV e carta de motivação revisados",
        ],
        duration: "3–6 meses de suporte",
      },
      fr: {
        title: "Étudier en Allemagne",
        shortDesc: "De la sélection du programme à votre premier jour sur le campus. Soutien complet pour les étudiants internationaux.",
        longDesc: "Les candidats rencontrent des difficultés avec la sélection des universités, Uni-Assist, les exigences documentaires, les traductions et les lettres de motivation. Nous vous guidons à chaque étape.",
        modules: [
          "Évaluation du Profil — objectifs, points forts, budget, plan linguistique",
          "Cartographie des Programmes et Universités — public vs privé, anglais vs allemand, adéquation professionnelle",
          "Navigation du Système de Candidature — configuration Uni-Assist, checklist de documents, planification des délais",
          "Narration et Positionnement — structuration du CV, lettre de motivation, orientation bourses (DAAD)",
          "Préparation Pré-Arrivée — checklist de visa, stratégie logement, assurance, préparation à l'adaptation",
        ],
        deliverables: [
          "PDF de feuille de route personnalisée",
          "Checklist de documents",
          "Calendrier de candidature",
          "CV et lettre de motivation révisés",
        ],
        duration: "3–6 mois de soutien",
      },
    },
    {
      id: "settle",
      emoji: "🏡",
      color: "#10B981",
      price: "€500 – €900",
      en: {
        title: "Settle in Germany",
        shortDesc: "Already arrived? Navigate bureaucracy, find housing, build your life — without the overwhelm.",
        longDesc: "People arrive and get stuck in bureaucracy and emotional overwhelm. We help you stabilize faster with clear steps and local knowledge.",
        modules: [
          "Arrival Checklist — Anmeldung, SIM, transport, basic systems",
          "Bureaucracy Roadmap — Tax ID, Rundfunkbeitrag, residence permit, common pitfalls",
          "Systems Navigation — health insurance, doctors, banks, driver's license",
          "Housing & Financial Orientation — WG culture, scam prevention, budget planning",
          "Integration Support — language pathways, social strategies, communities, city tips",
        ],
        deliverables: [
          "Settlement roadmap PDF",
          "Checklist & timeline",
          "Local integration suggestions",
        ],
        duration: "1–3 months of support",
      },
      es: {
        title: "Establecerse en Alemania",
        shortDesc: "¿Ya llegaste? Navega la burocracia, encuentra vivienda, construye tu vida — sin agobio.",
        longDesc: "Las personas llegan y se quedan atrapadas en la burocracia y el agobio emocional. Te ayudamos a estabilizarte más rápido con pasos claros y conocimiento local.",
        modules: [
          "Checklist de Llegada — Anmeldung, SIM, transporte, sistemas básicos",
          "Hoja de Ruta Burocrática — Tax ID, Rundfunkbeitrag, permiso de residencia, errores comunes",
          "Navegación de Sistemas — seguro médico, doctores, bancos, licencia de conducir",
          "Orientación de Vivienda y Finanzas — cultura WG, prevención de estafas, planificación de presupuesto",
          "Apoyo de Integración — caminos de idioma, estrategias sociales, comunidades, tips de la ciudad",
        ],
        deliverables: [
          "Hoja de ruta de establecimiento (PDF)",
          "Checklist y cronograma",
          "Sugerencias de integración local",
        ],
        duration: "1–3 meses de acompañamiento",
      },
      pt: {
        title: "Se Estabelecer na Alemanha",
        shortDesc: "Já chegou? Navegue pela burocracia, encontre moradia, construa sua vida — sem sobrecarga.",
        longDesc: "As pessoas chegam e ficam presas na burocracia e sobrecarga emocional. Nós te ajudamos a se estabilizar mais rápido com passos claros e conhecimento local.",
        modules: [
          "Checklist de Chegada — Anmeldung, SIM, transporte, sistemas básicos",
          "Roteiro Burocático — Tax ID, Rundfunkbeitrag, perm. de residência, armadilhas comuns",
          "Navegação de Sistemas — plano de saúde, médicos, bancos, carteira de motorista",
          "Orientação de Moradia e Finanças — cultura WG, prevenção de golpes, planejamento de orçamento",
          "Suporte de Integração — caminhos de idioma, estratégias sociais, comunidades, dicas da cidade",
        ],
        deliverables: [
          "PDF de roteiro de estabelecimento",
          "Checklist e cronograma",
          "Sugestões de integração local",
        ],
        duration: "1–3 meses de suporte",
      },
      fr: {
        title: "S'Installer en Allemagne",
        shortDesc: "Déjà arrivé ? Naviguez la bureaucratie, trouvez un logement, construisez votre vie — sans vous sentir dépassé.",
        longDesc: "Les gens arrivent et se retrouvent bloqués dans la bureaucratie et une surcharge émotionnelle. Nous vous aidons à vous stabiliser plus rapidement avec des étapes claires et une connaissance locale.",
        modules: [
          "Checklist d'Arrivée — Anmeldung, SIM, transport, systèmes de base",
          "Feuille de Route Bureaucratique — Tax ID, Rundfunkbeitrag, permis de séjour, pièges courants",
          "Navigation des Systèmes — assurance maladie, médecins, banques, permis de conduire",
          "Orientation Logement et Finances — culture WG, prévention des arnaques, planification budgétaire",
          "Soutien à l'Intégration — apprentissage de la langue, stratégies sociales, communautés, conseils sur la ville",
        ],
        deliverables: [
          "PDF de feuille de route d'installation",
          "Checklist et calendrier",
          "Suggestions d'intégration locale",
        ],
        duration: "1–3 mois de soutien",
      },
    },
    {
      id: "migrate",
      emoji: "💼",
      color: "#F59E0B",
      price: "€900 – €1,500",
      en: {
        title: "Migrate to Germany",
        shortDesc: "Skilled professionals: know if Germany is feasible and what pathway makes sense — before you risk a move.",
        longDesc: "Professionals need to know if Germany is feasible and what pathway makes sense — before risking a move. We provide strategic clarity.",
        modules: [
          "Feasibility Assessment — profile review, skills demand, salary & lifestyle costs",
          "Visa Pathway Mapping — Chancenkarte, EU Blue Card, skilled migration routes, reunification",
          "Qualification Recognition (Anerkennung) — steps, timeline, sector-specific guidance",
          "Job Market Strategy — CV adaptation, job search plan, networking strategy",
          "Family & Long-Term Planning — reunification, PR/citizenship pathways, financial scenarios",
        ],
        deliverables: [
          "Strategy report (PDF)",
          "Decision tree: best pathway + next steps",
          "Timeline and checklist",
        ],
        duration: "Varies by complexity",
      },
      es: {
        title: "Migrar a Alemania",
        shortDesc: "Profesionales calificados: sabe si Alemania es viable y qué camino tiene sentido — antes de arriesgar una mudanza.",
        longDesc: "Los profesionales necesitan saber si Alemania es viable y qué camino tiene sentido. Proporcionamos claridad estratégica.",
        modules: [
          "Evaluación de Viabilidad — revisión de perfil, demanda de habilidades, salario y costo de vida",
          "Mapeo de Rutas de Visa — Chancenkarte, EU Blue Card, rutas de migración calificada, reunificación",
          "Reconocimiento de Cualificaciones (Anerkennung) — pasos, cronograma, orientación sectorial",
          "Estrategia del Mercado Laboral — adaptación de CV, plan de búsqueda, estrategia de networking",
          "Planificación Familiar y a Largo Plazo — reunificación, residencia permanente/ciudadanía, escenarios financieros",
        ],
        deliverables: [
          "Informe estratégico (PDF)",
          "Árbol de decisiones: mejor camino + próximos pasos",
          "Cronograma y checklist",
        ],
        duration: "Varía según complejidad",
      },
      pt: {
        title: "Imigrar para a Alemanha",
        shortDesc: "Profissionais qualificados: saiba se a Alemanha é viável e qual caminho faz sentido — antes de arriscar uma mudança.",
        longDesc: "Os profissionais precisam saber se a Alemanha é viável e qual caminho faz sentido. Fornecemos clareza estratégica.",
        modules: [
          "Avaliação de Viabilidade — revisão de perfil, demanda por habilidades, salário e custo de vida",
          "Mapeamento de Rota de Visto — Chancenkarte, EU Blue Card, rotas de imigração qualificada, reunião familiar",
          "Reconhecimento de Qualificações (Anerkennung) — etapas, cronograma, orientação setorial",
          "Estratégia do Mercado de Trabalho — adaptação de CV, plano de busca, estratégia de networking",
          "Planejamento Familiar e de Longo Prazo — reunião familiar, resid. permanente/cidadania, cenários financeiros",
        ],
        deliverables: [
          "Relatório estratégico (PDF)",
          "Árvore de decisão: melhor caminho + próximos passos",
          "Cronograma e checklist",
        ],
        duration: "Varia conforme a complexidade",
      },
      fr: {
        title: "Immigrer en Allemagne",
        shortDesc: "Professionnels qualifiés : découvrez si l'Allemagne est faisable et quelle voie a du sens — avant de risquer un déménagement.",
        longDesc: "Les professionnels ont besoin de savoir si l'Allemagne est envisageable et quelle voie a du sens — avant de risquer un déménagement. Nous fournissons une clarté stratégique.",
        modules: [
          "Évaluation de Faisabilité — analyse du profil, demande de compétences, salaires et coût de la vie",
          "Cartographie des Voies de Visa — Chancenkarte, EU Blue Card, voies de migration qualifiée, regroupement familial",
          "Reconnaissance des Qualifications (Anerkennung) — étapes, calendrier, conseils sectoriels",
          "Stratégie du Marché du Travail — adaptation du CV, plan de recherche d'emploi, stratégie réseau",
          "Planification Familiale et à Long Terme — regroupement familial, résidence permanente/citoyenneté, scénarios financiers",
        ],
        deliverables: [
          "Rapport stratégique (PDF)",
          "Arbre de décision : meilleure voie + prochaines étapes",
          "Calendrier et checklist",
        ],
        duration: "Variable selon la complexité",
      },
    },
    {
      id: "travel",
      emoji: "🗺️",
      color: "#F97316",
      price: "€120 – €600",
      en: {
        title: "Travel Planning",
        shortDesc: "Personalized Europe & Ecuador itineraries — including accessibility, family trips, and adventure routes.",
        longDesc: "People want meaningful trips without overwhelm, with special needs considered. We design trips tailored to your real needs.",
        modules: [
          "Personalized itinerary design",
          "Logistics planning — transport, hotels, time pacing",
          "Accessibility planning — seniors, mobility needs",
          "Specialized travel — biking, outdoor, family trips",
          "Cultural framing — how to truly experience the place",
          "Safety and practical tips",
        ],
        deliverables: [
          "Day-by-day itinerary PDF",
          "Maps & bookings checklist",
          "Budget plan",
          "Accessibility notes & alternatives",
        ],
        duration: "1–4 weeks planning",
      },
      es: {
        title: "Planificación de Viajes",
        shortDesc: "Itinerarios personalizados por Europa y Ecuador — incluyendo accesibilidad, viajes familiares y rutas de aventura.",
        longDesc: "Las personas quieren viajes significativos sin agobio, con necesidades especiales consideradas. Diseñamos viajes adaptados a tus necesidades reales.",
        modules: [
          "Diseño de itinerario personalizado",
          "Planificación logística — transporte, hoteles, ritmo de tiempo",
          "Planificación de accesibilidad — adultos mayores, necesidades de movilidad",
          "Viajes especializados — ciclismo, aire libre, viajes familiares",
          "Marco cultural — cómo vivir realmente el lugar",
          "Consejos de seguridad y prácticos",
        ],
        deliverables: [
          "Itinerario día a día (PDF)",
          "Checklist de mapas y reservas",
          "Plan de presupuesto",
          "Notas de accesibilidad y alternativas",
        ],
        duration: "1–4 semanas de planificación",
      },
      pt: {
        title: "Planejamento de Viagens",
        shortDesc: "Roteiros personalizados pela Europa e Equador — incluindo acessibilidade, viagens em família e rotas de aventura.",
        longDesc: "As pessoas querem viagens significativas sem sobrecarga, com necessidades especiais consideradas. Nós projetamos viagens adaptadas às suas necessidades reais.",
        modules: [
          "Design de itinerário personalizado",
          "Planejamento logístico — transporte, hotéis, ritmo do tempo",
          "Planejamento de acessibilidade — idosos, necessidades de mobilidade",
          "Viagens especializadas — ciclismo, ao ar livre, viagens em família",
          "Enquadramento cultural — como realmente vivenciar o lugar",
          "Dicas de segurança e práticas",
        ],
        deliverables: [
          "PDF de itinerário dia a dia",
          "Checklist de mapas e reservas",
          "Plano de orçamento",
          "Notas de acessibilidade e alternativas",
        ],
        duration: "1–4 semanas de planejamento",
      },
      fr: {
        title: "Planification de Voyages",
        shortDesc: "Itinéraires personnalisés en Europe et en Équateur — incluant l'accessibilité, les voyages en famille et les routes d'aventure.",
        longDesc: "Les gens veulent des voyages significatifs sans surcharge, avec les besoins spéciaux pris en compte. Nous concevons des voyages adaptés à vos besoins réels.",
        modules: [
          "Conception d'itinéraire personnalisé",
          "Planification logistique — transport, hôtels, rythme du voyage",
          "Planification de l'accessibilité — seniors, besoins de mobilité",
          "Voyages spécialisés — vélo, plein air, voyages en famille",
          "Cadrage culturel — comment vraiment vivre le lieu",
          "Conseils de sécurité et pratiques",
        ],
        deliverables: [
          "PDF d'itinéraire jour par jour",
          "Checklist cartes et réservations",
          "Plan de budget",
          "Notes d'accessibilité et alternatives",
        ],
        duration: "1–4 semaines de planification",
      },
    },
  ],

  // ─────────────────────────────────────────
  //  🔄  HOW IT WORKS (Home page steps)
  // ─────────────────────────────────────────
  howItWorks: {
    en: {
      sectionTitle: "How It Works",
      steps: [
        { emoji: "📞", title: "Free Discovery Call", desc: "We meet for 20–25 minutes. You share your situation, we listen and assess how we can help." },
        { emoji: "📋", title: "Your Personalized Roadmap", desc: "We recommend a package tailored to your needs, with clear scope, timeline, and pricing." },
        { emoji: "🚀", title: "Guided Support", desc: "We work together step-by-step. You get roadmaps, checklists, reviewed documents, and ongoing guidance." },
      ],
    },
    es: {
      sectionTitle: "¿Cómo Funciona?",
      steps: [
        { emoji: "📞", title: "Llamada Gratuita", desc: "Nos reunimos 20–25 minutos. Compartes tu situación, escuchamos y evaluamos cómo podemos ayudarte." },
        { emoji: "📋", title: "Tu Hoja de Ruta Personalizada", desc: "Te recomendamos un paquete adaptado a tus necesidades, con alcance, cronograma y precio claros." },
        { emoji: "🚀", title: "Acompañamiento Guiado", desc: "Trabajamos juntos paso a paso. Recibes hojas de ruta, checklists, documentos revisados y orientación continua." },
      ],
    },
    pt: {
      sectionTitle: "Como Funciona",
      steps: [
        { emoji: "📞", title: "Chamada de Descoberta Gratuita", desc: "Nos encontramos por 20–25 minutos. Você compartilha sua situação, nós ouvimos e avaliamos como podemos ajudar." },
        { emoji: "📋", title: "Seu Roteiro Personalizado", desc: "Recomendamos um pacote adaptado às suas necessidades, com escopo, cronograma e preço claros." },
        { emoji: "🚀", title: "Suporte Guiado", desc: "Trabalhamos juntos passo a passo. Você recebe roteiros, checklists, documentos revisados e orientação contínua." },
      ],
    },
    fr: {
      sectionTitle: "Comment Ça Marche",
      steps: [
        { emoji: "📞", title: "Appel Découverte Gratuit", desc: "Nous nous retrouvons pendant 20–25 minutes. Vous partagez votre situation, nous écoutons et évaluons comment nous pouvons vous aider." },
        { emoji: "📋", title: "Votre Feuille de Route Personnalisée", desc: "Nous vous recommandons un package adapté à vos besoins, avec un scope, calendrier et prix clairs." },
        { emoji: "🚀", title: "Soutien Guidé", desc: "Nous travaillons ensemble étape par étape. Vous recevez des feuilles de route, des checklists, des documents révisés et un accompagnement continu." },
      ],
    },
  },

  // ─────────────────────────────────────────
  //  💬  TESTIMONIALS
  //  To add a new one, copy a block and paste below
  // ─────────────────────────────────────────
  testimonials: [
    {
      name: "María L.",
      emoji: "🇪🇨",
      en: {
        context: "Student from Ecuador → Germany",
        quote: "Paula didn't just help me with my application — she helped me believe I could actually do this. Her roadmap was so clear that I never felt lost. I got accepted into my top-choice program!",
      },
      es: {
        context: "Estudiante de Ecuador → Alemania",
        quote: "Paula no solo me ayudó con mi aplicación — me ayudó a creer que realmente podía hacerlo. Su hoja de ruta fue tan clara que nunca me sentí perdida. ¡Fui aceptada en mi programa favorito!",
      },
      pt: {
        context: "Estudante do Equador → Alemanha",
        quote: "Paula não apenas me ajudou com minha candidatura — ela me ajudou a acreditar que eu realmente podia fazer isso. Seu roteiro foi tão claro que nunca me senti perdida. Fui aceita no meu programa preferido!",
      },
      fr: {
        context: "Étudiante d'Équateur → Allemagne",
        quote: "Paula ne m'a pas seulement aidée avec ma candidature — elle m'a aidée à croire que je pouvais vraiment le faire. Sa feuille de route était si claire que je ne me suis jamais sentie perdue. J'ai été acceptée dans mon programme de premier choix !",
      },
    },
    {
      name: "Carlos R.",
      emoji: "🇨🇴",
      en: {
        context: "Professional relocating to Hamburg",
        quote: "The settlement support was incredible. In two weeks I had my Anmeldung, bank account, and health insurance sorted. Without Paula, it would have taken me months of frustration.",
      },
      es: {
        context: "Profesional reubicándose en Hamburgo",
        quote: "El apoyo de establecimiento fue increíble. En dos semanas tenía mi Anmeldung, cuenta bancaria y seguro médico resueltos. Sin Paula, me habría tomado meses de frustración.",
      },
      pt: {
        context: "Profissional se mudando para Hamburgo",
        quote: "O suporte de estabelecimento foi incrível. Em duas semanas eu tinha meu Anmeldung, conta bancária e seguro de saúde resolvidos. Sem Paula, teria me levado meses de frustração.",
      },
      fr: {
        context: "Professionnel s'installant à Hambourg",
        quote: "Le soutien à l'installation était incroyable. En deux semaines, j'avais mon Anmeldung, mon compte bancaire et mon assurance maladie réglés. Sans Paula, cela m'aurait pris des mois de frustration.",
      },
    },
    {
      name: "Ana & Diego",
      emoji: "🇲🇽",
      en: {
        context: "Family travel — Europe itinerary",
        quote: "We had three kids and a grandmother to plan around. Paula designed a 3-week Italy + France trip that worked for everyone — even the accessibility needs. Truly personalized.",
      },
      es: {
        context: "Viaje familiar — Itinerario por Europa",
        quote: "Teníamos tres niños y una abuela para planificar. Paula diseñó un viaje de 3 semanas por Italia + Francia que funcionó para todos — incluso las necesidades de accesibilidad. Verdaderamente personalizado.",
      },
      pt: {
        context: "Viagem em família — Itinérario pela Europa",
        quote: "Tínhamos três filhos e uma avó para planejar. Paula desenhou uma viagem de 3 semanas pela Itália + França que funcionou para todos — inclusive as necessidades de acessibilidade. Verdadeiramente personalizado.",
      },
      fr: {
        context: "Voyage en famille — Itinéraire en Europe",
        quote: "Nous avions trois enfants et une grand-mère à prendre en compte. Paula a conçu un voyage de 3 semaines en Italie + France qui a fonctionné pour tout le monde — même les besoins d'accessibilité. Vraiment personnalisé.",
      },
    },
  ],

  // ─────────────────────────────────────────
  //  ❓  FREQUENTLY ASKED QUESTIONS
  //  To add a new question, copy a block and paste below
  // ─────────────────────────────────────────
  faq: [
    {
      en: { q: "Is this legal advice?", a: "No. We provide advisory and orientation services based on lived experience and research. For legal representation or formal legal opinions, we will always recommend a qualified lawyer." },
      es: { q: "¿Esto es asesoría legal?", a: "No. Ofrecemos servicios de orientación basados en experiencia vivida e investigación. Para representación legal u opiniones legales formales, siempre recomendaremos un abogado calificado." },
      pt: { q: "Isso é assessoria jurídica?", a: "Não. Oferecemos serviços de orientação baseados em experiência vivida e pesquisa. Para representação jurídica ou opiniões legais formais, sempre recomendaremos um advogado qualificado." },
      fr: { q: "Est-ce un conseil juridique ?", a: "Non. Nous fournissons des services d'orientation basés sur l'expérience vécue et des recherches. Pour la représentation légale ou des avis juridiques formels, nous recommandons toujours un avocat qualifié." },
    },
    {
      en: { q: "What languages do you work in?", a: "We offer services in Spanish, English, French, Portuguese, Italian, and German. Most sessions are in Spanish or English, depending on your preference." },
      es: { q: "¿En qué idiomas trabajan?", a: "Ofrecemos servicios en español, inglés, francés, portugués, italiano y alemán. La mayoría de sesiones son en español o inglés, según tu preferencia." },
      pt: { q: "Em quais idiomas vocês trabalham?", a: "Oferecemos serviços em português, espanhol, inglês, francês, italiano e alemão. A maioria das sessões é em português, espanhol, inglês ou francês, conforme sua preferência." },
      fr: { q: "Dans quelles langues travaillez-vous ?", a: "Nous proposons des services en français, espagnol, anglais, portugais, italien et allemand. La plupart des sessions se déroulent selon votre préférence." },
    },
    {
      en: { q: "How much does it cost?", a: "It depends on the service. Strategy sessions start at €120–150 for 90 minutes. Full packages range from €500 to €1,500 depending on complexity and duration. We also offer a limited number of solidarity discounts." },
      es: { q: "¿Cuánto cuesta?", a: "Depende del servicio. Las sesiones de estrategia empiezan en €120–150 por 90 minutos. Los paquetes completos van de €500 a €1,500 según complejidad y duración. También ofrecemos un número limitado de descuentos solidarios." },
      pt: { q: "Quanto custa?", a: "Depende do serviço. As sessões de estratégia começam em €120–150 por 90 minutos. Os pacotes completos variam de €500 a €1.500 dependendo da complexidade e duração. Também oferecemos um número limitado de descontos solidários." },
      fr: { q: "Combien ça coûte ?", a: "Cela dépend du service. Les sessions stratégiques commencent à 120–150 € pour 90 minutes. Les forfaits complets vont de 500 € à 1 500 € selon la complexité et la durée. Nous offrons également un nombre limité de réductions solidaires." },
    },
    {
      en: { q: "Can you guarantee my visa or admission?", a: "No one can guarantee outcomes from governments or universities. What we guarantee is a thorough, structured, and professional process that maximizes your chances and minimizes mistakes." },
      es: { q: "¿Pueden garantizar mi visa o admisión?", a: "Nadie puede garantizar resultados de gobiernos o universidades. Lo que garantizamos es un proceso exhaustivo, estructurado y profesional que maximiza tus posibilidades y minimiza errores." },
      pt: { q: "Vocês podem garantir meu visto ou admissão?", a: "Ninguém pode garantir resultados de governos ou universidades. O que garantimos é um processo completo, estruturado e profissional que maximiza suas chances e minimiza erros." },
      fr: { q: "Pouvez-vous garantir mon visa ou mon admission ?", a: "Personne ne peut garantir les résultats des gouvernements ou des universités. Ce que nous garantissons, c'est un processus approfondi, structuré et professionnel qui maximise vos chances et minimise les erreurs." },
    },
    {
      en: { q: "Do you offer refunds?", a: "Because services are personalized and begin immediately after booking, we don't offer full refunds. However, if something isn't working, let's talk — we care about your experience." },
      es: { q: "¿Ofrecen reembolsos?", a: "Como los servicios son personalizados y comienzan inmediatamente después de reservar, no ofrecemos reembolsos completos. Sin embargo, si algo no funciona, hablemos — nos importa tu experiencia." },
      pt: { q: "Vocês oferecem reembolsos?", a: "Como os serviços são personalizados e começam imediatamente após a reserva, não oferecemos reembolsos completos. No entanto, se algo não está funcionando, vamos conversar — nos preocupamos com sua experiência." },
      fr: { q: "Offrez-vous des remboursements ?", a: "Parce que les services sont personnalisés et commencent immédiatement après la réservation, nous n'offrons pas de remboursements complets. Cependant, si quelque chose ne fonctionne pas, parlons-en — votre expérience compte pour nous." },
    },
    {
      en: { q: "How do sessions work?", a: "Sessions take place via Zoom or Google Meet. You'll also receive written deliverables (roadmaps, checklists, reviewed documents) through Google Drive. Communication between sessions is via email." },
      es: { q: "¿Cómo funcionan las sesiones?", a: "Las sesiones son por Zoom o Google Meet. También recibirás entregables escritos (hojas de ruta, checklists, documentos revisados) a través de Google Drive. La comunicación entre sesiones es por email." },
      pt: { q: "Como funcionam as sessões?", a: "As sessões acontecem pelo Zoom ou Google Meet. Você também receberá entregáveis escritos (roteiros, checklists, documentos revisados) pelo Google Drive. A comunicação entre sessões é por e-mail." },
      fr: { q: "Comment fonctionnent les sessions ?", a: "Les sessions se déroulent via Zoom ou Google Meet. Vous recevrez également des livrables écrits (feuilles de route, checklists, documents révisés) via Google Drive. La communication entre les sessions se fait par e-mail." },
    },
    {
      en: { q: "What is a discovery call?", a: "It's a free 20–25 minute video call where you share your situation and goals. We listen, ask questions, and let you know how we can help — with no pressure or obligation." },
      es: { q: "¿Qué es una llamada de descubrimiento?", a: "Es una videollamada gratuita de 20–25 minutos donde compartes tu situación y objetivos. Yo escucho, hago preguntas, y te cuento cómo puedo ayudarte — sin presión ni obligación." },
      pt: { q: "O que é uma chamada de descoberta?", a: "É uma videochamada gratuita de 20–25 minutos onde você compartilha sua situação e objetivos. Eu ouço, faço perguntas e te conto como posso ajudar — sem pressão ou obrigação." },
      fr: { q: "Qu'est-ce qu'un appel découverte ?", a: "C'est un appel vidéo gratuit de 20–25 minutes où vous partagez votre situation et vos objectifs. J'écoute, je pose des questions et vous explique comment je peux vous aider — sans pression ni obligation." },
    },
    {
      en: { q: "I can't afford the full price. Is there a discount?", a: "We offer a limited number of solidarity discounts based on financial need, motivation, and fit with our mission. Let's talk during the discovery call — we'll be transparent about what's possible." },
      es: { q: "No puedo pagar el precio completo. ¿Hay descuento?", a: "Ofrecemos un número limitado de descuentos solidarios basados en necesidad financiera, motivación y afinidad con nuestra misión. Hablemos en la llamada de descubrimiento — seremos transparentes sobre lo que es posible." },
      pt: { q: "Não posso pagar o preço total. Há desconto?", a: "Oferecemos um número limitado de descontos solidários com base em necessidade financeira, motivação e aderência à nossa missão. Vamos conversar durante a chamada de descoberta — seremos transparentes sobre o que é possível." },
      fr: { q: "Je n'arrive pas à payer le prix total. Y a-t-il une réduction ?", a: "Nous offrons un nombre limité de réductions solidaires basées sur les besoins financiers, la motivation et l'adéquation avec notre mission. Parlons-en lors de l'appel découverte — nous serons transparents sur ce qui est possible." },
    },
  ],

  // ─────────────────────────────────────────
  //  👩  ABOUT PAGE
  // ─────────────────────────────────────────
  about: {
    en: {
      heroTitle: "Meet the Team Behind YPA",
      heroSubtitle: "The people behind Your Person Abroad (YPA)",
      story: [
        "At 18, Paula left Ecuador for a one-year high school exchange in Belgium, learning French and experiencing her first major cultural transition. Over the following decade, she studied and worked across multiple countries and systems, building deep competence in navigating complex international transitions.",
        "She holds a BA in Economics, Politics and Social Thought (Bard College Berlin) and an MSc in Environmental Governance (University of Freiburg). Professionally, she works as an analyst at Climate & Company, coordinating international portfolios and managing multi-stakeholder projects.",
        "By 30, Paula has traveled to nearly 60 countries. This combination of lived migration journey, professional project management, and multilingual cultural fluency creates a rare positioning — a trusted team that can translate systems into step-by-step action with emotional intelligence.",
        "Your Person Abroad (YPA) exists because many people want to change their life — but don't have \"their person\" to guide them. We turn lived experience and professional capability into structured, ethical, and sustainable advisory — helping people move through fear into action, and through confusion into clarity. Because there is always a way.",
      ],
      valuesTitle: "Our Values",
      values: [
        { emoji: "💛", title: "Empathy with Structure", desc: "Supportive and friendly — but always with a clear plan." },
        { emoji: "🔍", title: "Transparency", desc: "Clear scope, clear pricing, no hidden incentives." },
        { emoji: "✅", title: "Practicality", desc: "Actionable steps, templates, checklists. No fluff." },
        { emoji: "🌎", title: "Cultural Respect", desc: "No judgment. Every context and background matters." },
        { emoji: "🛡️", title: "Independence", desc: "Advice not biased by commissions or partnerships." },
      ],
      languagesTitle: "Languages We Work In",
      languages: "Spanish • English • French • Portuguese • Italian • German",
    },
    es: {
      heroTitle: "Conoce al Equipo de YPA",
      heroSubtitle: "Las personas detrás de Your Person Abroad (YPA)",
      story: [
        "A los 18 años, Paula dejó Ecuador por un intercambio de un año en Bélgica, aprendiendo francés y viviendo su primera gran transición cultural. Durante la siguiente década, estudió y trabajó en múltiples países y sistemas, construyendo una profunda competencia en navegar transiciones internacionales complejas.",
        "Tiene una Licenciatura en Economía, Política y Pensamiento Social (Bard College Berlin) y una Maestría en Gobernanza Ambiental (Universidad de Freiburg). Profesionalmente, trabaja como analista en Climate & Company, coordinando portafolios internacionales y gestionando proyectos con múltiples actores.",
        "A los 30, Paula ha viajado a casi 60 países. Esta combinación de experiencia migratoria vivida, gestión profesional de proyectos y fluidez cultural multilingüe crea un posicionamiento único — un equipo de confianza que traduce sistemas en acción paso a paso con inteligencia emocional.",
        "Your Person Abroad (YPA) existe porque muchas personas quieren cambiar su vida — pero no tienen \"su persona\" para guiarlas. Convertimos la experiencia vivida y la capacidad profesional en asesoría estructurada, ética y sostenible — ayudando a las personas a pasar del miedo a la acción, y de la confusión a la claridad. Porque siempre hay un camino.",
      ],
      valuesTitle: "Nuestros Valores",
      values: [
        { emoji: "💛", title: "Empatía con Estructura", desc: "De apoyo y amigable — pero siempre con un plan claro." },
        { emoji: "🔍", title: "Transparencia", desc: "Alcance claro, precios claros, sin incentivos ocultos." },
        { emoji: "✅", title: "Practicidad", desc: "Pasos accionables, plantillas, checklists. Sin relleno." },
        { emoji: "🌎", title: "Respeto Cultural", desc: "Sin juicios. Cada contexto y origen importa." },
        { emoji: "🛡️", title: "Independencia", desc: "Asesoría no sesgada por comisiones o alianzas." },
      ],
      languagesTitle: "Idiomas en los que Trabajamos",
      languages: "Español • Inglés • Francés • Portugués • Italiano • Alemán",
    },
    pt: {
      heroTitle: "Conheça a Equipe da YPA",
      heroSubtitle: "As pessoas por trás do Your Person Abroad (YPA)",
      story: [
        "Aos 18 anos, Paula deixou o Equador para um intercâmbio de um ano na Bélgica, aprendendo francês e vivendo sua primeira grande transição cultural. Durante a década seguinte, estudou e trabalhou em múltiplos países e sistemas, construindo uma profunda competência em navegar transições internacionais complexas.",
        "Possui uma Licenciatura em Economia, Política e Pensamento Social (Bard College Berlin) e um Mestrado em Governança Ambiental (Universidade de Freiburg). Profissionalmente, trabalha como analista na Climate & Company, coordenando portfólios internacionais e gerenciando projetos com múltiplos stakeholders.",
        "Aos 30, Paula já viajou para quase 60 países. Esta combinação de experiência migratória vivida, gerenciamento profissional de projetos e fluência cultural multilíngue cria um posicionamento único — uma equipe de confiança que traduz sistemas em ação passo a passo com inteligência emocional.",
        "Your Person Abroad (YPA) existe porque muitas pessoas querem mudar sua vida — mas não têm 'sua pessoa' para guiá-las. Convertemos experiência vivida e capacidade profissional em consultoria estruturada, ética e sustentável — ajudando pessoas a passar do medo à ação, e da confusão à clareza. Porque sempre há um caminho.",
      ],
      valuesTitle: "Nossos Valores",
      values: [
        { emoji: "💛", title: "Empatia com Estrutura", desc: "Apoiadora e amigável — mas sempre com um plano claro." },
        { emoji: "🔍", title: "Transparência", desc: "Escopo claro, preços claros, sem incentivos ocultos." },
        { emoji: "✅", title: "Praticidade", desc: "Passos acionáveis, modelos, checklists. Sem rodeios." },
        { emoji: "🌎", title: "Respeito Cultural", desc: "Sem julgamentos. Cada contexto e origem importa." },
        { emoji: "🛡️", title: "Independência", desc: "Consultoria não tendenciosa por comissões ou parcerias." },
      ],
      languagesTitle: "Idiomas em que Trabalhamos",
      languages: "Português • Espanhol • Inglês • Francês • Italiano • Alemão",
    },
    fr: {
      heroTitle: "Rencontrez l'Équipe YPA",
      heroSubtitle: "Les personnes derrière Your Person Abroad (YPA)",
      story: [
        "À 18 ans, Paula a quitté l'Équateur pour un échange scolaire d'un an en Belgique, apprenant le français et vivant sa première grande transition culturelle. Au cours de la décennie suivante, elle a étudié et travaillé dans plusieurs pays et systèmes, développant une profonde compétence pour naviguer dans des transitions internationales complexes.",
        "Elle est titulaire d'une licence en Économie, Politique et Pensée Sociale (Bard College Berlin) et d'un Master en Gouvernance Environnementale (Université de Fribourg). Professionnellement, elle travaille comme analyste chez Climate & Company, coordonnant des portfolios internationaux et gérant des projets multi-parties prenantes.",
        "À 30 ans, Paula a voyagé dans près de 60 pays. Cette combinaison de parcours migratoire vécu, de gestion de projets professionnels et de fluidité culturelle multilingue crée un positionnement unique — une équipe de confiance qui traduit les systèmes en action étape par étape avec intelligence émotionnelle.",
        "Your Person Abroad (YPA) existe parce que beaucoup de gens veulent changer leur vie — mais n'ont pas 'leur personne' pour les guider. Nous transformons l'expérience vécue et la capacité professionnelle en conseil structuré, éthique et durable — aidant les gens à passer de la peur à l'action, et de la confusion à la clarté. Parce qu'il y a toujours un chemin.",
      ],
      valuesTitle: "Nos Valeurs",
      values: [
        { emoji: "💛", title: "Empathie avec Structure", desc: "Bienveillante et amicale — mais toujours avec un plan clair." },
        { emoji: "🔍", title: "Transparence", desc: "Périmètre clair, prix clairs, sans incitatifs cachés." },
        { emoji: "✅", title: "Praticité", desc: "Étapes actionnables, modèles, checklists. Sans superflu." },
        { emoji: "🌎", title: "Respect Culturel", desc: "Sans jugement. Chaque contexte et origine compte." },
        { emoji: "🛡️", title: "Indépendance", desc: "Conseil non biaisé par des commissions ou partenariats." },
      ],
      languagesTitle: "Langues dans lesquelles nous Travaillons",
      languages: "Français • Espagnol • Anglais • Portugais • Italien • Allemand",
    },
  },

  // ─────────────────────────────────────────
  //  📝  STRATEGY SESSION (standalone product)
  // ─────────────────────────────────────────
  strategySession: {
    price: "€120 – €150",
    en: {
      title: "Strategy Session",
      desc: "A focused 90-minute deep-dive into your situation. You'll leave with clarity, a roadmap, and concrete next steps — delivered as a written summary.",
      features: ["90-minute video call", "Written summary with next steps", "No ongoing commitment required"],
    },
    es: {
      title: "Sesión de Estrategia",
      desc: "Una sesión enfocada de 90 minutos sobre tu situación. Saldrás con claridad, una hoja de ruta y próximos pasos concretos — entregados como resumen escrito.",
      features: ["Videollamada de 90 minutos", "Resumen escrito con próximos pasos", "Sin compromiso continuo requerido"],
    },
    pt: {
      title: "Sessão de Estratégia",
      desc: "Uma sessão aprofundada de 90 minutos sobre sua situação. Você sairá com clareza, um roteiro e próximos passos concretos — entregues como resumo escrito.",
      features: ["Videochamada de 90 minutos", "Resumo escrito com próximos passos", "Sem compromisso contínuo necessário"],
    },
    fr: {
      title: "Session Stratégique",
      desc: "Une session approfondie de 90 minutes sur votre situation. Vous repartirez avec de la clarté, une feuille de route et des prochaines étapes concrètes — livrées sous forme de résumé écrit.",
      features: ["Appel vidéo de 90 minutes", "Résumé écrit avec prochaines étapes", "Aucun engagement continu requis"],
    },
  },

  // ─────────────────────────────────────────
  //  📬  CONTACT PAGE
  // ─────────────────────────────────────────
  contact: {
    en: {
      heroTitle: "Let's Talk",
      heroSubtitle: "Book a free 20–25 minute discovery call. No pressure, no obligation — just a conversation about your goals.",
      emailLabel: "Or email me directly:",
      socialLabel: "Find me on social media:",
      disclaimer: "This is an advisory service, not legal representation. For formal legal matters, I will recommend qualified professionals.",
    },
    es: {
      heroTitle: "Hablemos",
      heroSubtitle: "Reserva una llamada de descubrimiento gratuita de 20–25 minutos. Sin presión, sin obligación — solo una conversación sobre tus metas.",
      emailLabel: "O escríbeme directamente:",
      socialLabel: "Encuéntrame en redes sociales:",
      disclaimer: "Este es un servicio de asesoría, no representación legal. Para asuntos legales formales, recomendaremos profesionales calificados.",
    },
    pt: {
      heroTitle: "Vamos Conversar",
      heroSubtitle: "Agende uma chamada de descoberta gratuita de 20–25 minutos. Sem pressão, sem obrigação — apenas uma conversa sobre seus objetivos.",
      emailLabel: "Ou me envie um e-mail diretamente:",
      socialLabel: "Me encontre nas redes sociais:",
      disclaimer: "Este é um serviço de consultoria, não representação jurídica. Para assuntos legais formais, recomendaremos profissionais qualificados.",
    },
    fr: {
      heroTitle: "Parlons",
      heroSubtitle: "Réservez un appel découverte gratuit de 20–25 minutes. Sans pression, sans obligation — juste une conversation sur vos objectifs.",
      emailLabel: "Ou envoyez-moi un e-mail directement :",
      socialLabel: "Retrouvez-moi sur les réseaux sociaux :",
      disclaimer: "Il s'agit d'un service de conseil, pas d'une représentation juridique. Pour les questions juridiques formelles, nous recommanderons des professionnels qualifiés.",
    },
  },

  // ─────────────────────────────────────────
  //  🦶  FOOTER
  // ─────────────────────────────────────────
  footer: {
    en: {
      tagline: "Guiding you through international transitions with clarity, confidence, and care. There is always a way.",
      links: "Quick Links",
      social: "Follow Along",
      copyright: "© 2026 Your Person Abroad (YPA). All rights reserved.",
      disclaimer: "Advisory service — not legal representation.",
    },
    es: {
      tagline: "Guiándote a través de transiciones internacionales con claridad, confianza y cuidado. Siempre hay un camino.",
      links: "Enlaces Rápidos",
      social: "Síguenos",
      copyright: "© 2026 Your Person Abroad (YPA). Todos los derechos reservados.",
      disclaimer: "Servicio de asesoría — no representación legal.",
    },
    pt: {
      tagline: "Guiando você em transições internacionais com clareza, confiança e cuidado. Sempre há um caminho.",
      links: "Links Rápidos",
      social: "Nos Siga",
      copyright: "© 2026 Your Person Abroad (YPA). Todos os direitos reservados.",
      disclaimer: "Serviço de consultoria — não representação jurídica.",
    },
    fr: {
      tagline: "Vous guidant à travers les transitions internationales avec clarté, confiance et soin. Il y a toujours un chemin.",
      links: "Liens Rapides",
      social: "Nous Suivre",
      copyright: "© 2026 Your Person Abroad (YPA). Tous droits réservés.",
      disclaimer: "Service de conseil — pas de représentation juridique.",
    },
  },

  // ─────────────────────────────────────────
  //  📰  BLOG POSTS (optional — add when ready)
  //  To add a post: copy a block below and fill in
  // ─────────────────────────────────────────
  blogPosts: [
    {
      slug: "anmeldung-hamburg",
      date: "2026-03-31",
      en: {
        title: "Anmeldung in Germany: Your First Step in Hamburg",
        tag: "",
        excerpt: "What is this famous Anmeldung that basically every bureaucratic process in Germany will ask you for? Here is your free, practical guide to getting registered in Hamburg — from booking your appointment to what happens after.",
        content: '<p>So... what is this famous <strong>Anmeldung</strong> that basically every bureaucratic process in Germany will ask you for?</p><p><em>Anmeldung</em> translates to <strong>Registration</strong>, and if you have just moved to Hamburg, one of the very first things you must do is register your address (the famous Anmeldung in a nutshell). In Germany this is very important, since most bureaucratic procedures (and you will have many at the beginning!) are still done via post, so you need to be found.</p><p>Furthermore, without it, you cannot open a bank account, get a tax ID, sign up for health insurance, or even get many contracts such as internet and mobile (again, because they need to be able to reach out to you, and your address is where they will reach out to). By law, every resident in Germany must register their main address at their local <strong>Bürgeramt</strong> (citizens office) within two weeks of moving in.</p><p>However, if you are past these 2 weeks, do not worry too much — as far as our experience goes, this is not enforced very strictly, but for everyone\'s good, make sure to make this step a priority!</p><h3>Where to Register in Hamburg</h3><p>In Hamburg, you register at your local <strong>Hamburg Service</strong>, also called <em>Bürgeramt</em>. There are several around the city, and the good news is that you do not have to go to the one closest to you. You can book any available appointment.</p><p>Appointments can be reserved online on the Hamburg city website (click where it says &ldquo;Jetzt einen Termin machen&rdquo;) and cancellations appear regularly if you check often.</p><p><strong>Pro tip:</strong> If you are in a hurry, refresh the city\'s website a few times a day — the odds of finding an appointment will be quite high. Stay flexible and be willing to travel a bit around the city, and your chances of getting an appointment faster will be even higher!</p><h3>Documents You Need</h3><ul><li><strong>Valid passport or ID card</strong> — If you are registering your family, each person needs to bring theirs.</li><li><strong>Wohnungsgeberbestätigung</strong> (confirmation of residency) — A written confirmation from your landlord that you have moved in. This form is mandatory and without it the registration cannot be completed. Sometimes you might get this directly from your landlord, renting company, or student housing provider (Studierendenwerk), but if you have not received one, make sure you request it. The rental contract alone is not enough.</li><li><strong>Rental contract</strong> — Sometimes the clerk may also ask to see it, so bring it with you.</li><li><strong>Marriage and birth certificates</strong> — If you are registering together with your spouse or children.</li><li><strong>Registration form</strong> — You can fill this out online in advance or on paper at the Bürgeramt.</li></ul><p>The cost of Anmeldung in Hamburg is currently <strong>&euro;13 per adult</strong>. You usually pay directly on-site, either in cash or by card.</p><h3>How Does the Process Go?</h3><p>Once you arrive, you will probably be called by your number (through a screen), so make sure to be on time and pay attention. If you are there late and your number has passed (or for some reason you did not notice), you might need to make a new appointment.</p><p>At the appointment itself, you will go to the counter at your assigned time, hand over your documents, and the clerk will enter your information into the system. At the end you will receive a printed <strong>Meldebestätigung</strong> (registration certificate) — scan this, copy this, keep it in an accessible place, because you will need it quite a lot at the beginning for opening a bank account, signing up for health insurance, or for the tax office.</p><p>After the Anmeldung, you will receive your personal <strong>tax ID (Steuer-ID)</strong> by post within a few weeks (you do not have to do anything for this, just wait until the magic happens). You can now also open a German bank account and take care of other formalities like health insurance.</p><p>If you move within Hamburg later, you need to do an <strong>Ummeldung</strong> (re-registration), which is a change of address registration. If you leave Germany permanently, you need to file an <strong>Abmeldung</strong> (de-registration).</p><h3>Common Mistakes to Avoid</h3><ul><li>Do not show up without the <strong>Wohnungsgeberbestätigung</strong> — the registration will not be possible.</li><li>Do not wait too long for an appointment — if you miss the two-week deadline you could risk a fine.</li><li>Remember that everyone who lives in the apartment must register, including children.</li><li>When you eventually leave Germany for good, do not forget to deregister (<em>Abmeldung</em>), otherwise you may have problems later with taxes or future visa applications.</li></ul><h3>Want to Make It Completely Stress-Free?</h3><p>This free guide should get you through the basics of Anmeldung in Hamburg, but if you would like to make the process completely stress-free, we also created an <strong>&ldquo;Anmeldung Starter Pack&rdquo;</strong> that includes:</p><ul><li>A step-by-step checklist for before, during, and after the appointment (including more pro tips!)</li><li>A German&ndash;English Wohnungsgeberbestätigung template ready for your landlord to sign</li><li>A mini phrasebook with what to say at the Bürgeramt desk in German with translations</li><li>A printable quick guide you can keep together with your documents</li></ul><p>It is a small pack that can save you hours of stress and give you the exact words and forms you will need.</p><p>If you would like us to come to the appointment with you, or take a person you care about that is not yet independent, you can <a href="contact.html">request so here</a>. We will do our best to support this process as well.</p>',
      },
      es: {
        title: "Anmeldung en Alemania: Tu Primer Paso en Hamburgo",
        tag: "",
        excerpt: "¿Qué es este famoso Anmeldung que básicamente todo proceso burocrático en Alemania te va a pedir? Aquí está tu guía práctica y gratuita para registrarte en Hamburgo.",
      },
      pt: {
        title: "Anmeldung na Alemanha: Seu Primeiro Passo em Hamburgo",
        tag: "",
        excerpt: "O que é este famoso Anmeldung que basicamente todo processo burocrático na Alemanha vai te pedir? Aqui está seu guia prático e gratuito para se registrar em Hamburgo.",
      },
      fr: {
        title: "Anmeldung en Allemagne : Votre Premier Pas à Hambourg",
        tag: "",
        excerpt: "Qu'est-ce que ce fameux Anmeldung que pratiquement chaque processus bureaucratique en Allemagne va vous demander ? Voici votre guide pratique et gratuit pour vous enregistrer à Hambourg.",
      },
    },
    {
      slug: "residence-permit-germany",
      date: "2026-03-31",
      en: {
        title: "How to Survive (and Actually Get) Your Residence Permit as a Student in Germany",
        tag: "",
        excerpt: "So, you've decided to study in Germany. One of your first big challenges will be getting your residence permit (Aufenthaltserlaubnis). Here's your practical guide to making it through the process.",
        content: '<p>So, you\'ve decided to study in Germany. Great choice! Welcome to a land of affordable education, bread for dinner, potatoes in all its forms and… bureaucracy that might just test your patience more than your exams.</p><p>One of your first big challenges will be getting your <strong>residence permit (Aufenthaltserlaubnis)</strong>. Don\'t worry, it\'s not impossible and it should not be hard. Thousands of students do it every year. With the right info (and maybe a few deep breaths), you\'ll make it through.</p><h3>What is this residence permit thing?</h3><p>Basically, if you\'re from outside the EU and plan to stay longer than 90 days, you need a residence permit. It\'s your golden ticket to live and study here legally.</p><h3>Two types of arrivals: Which one are you?</h3><p><strong>1. The "Visa Club"</strong> — You applied at your local German embassy, got your student visa (type D), and now you\'re in Germany with an official sticker in your passport. Congrats! You\'re halfway there. But yes, you still need to swap that visa for the residence permit.</p><p><strong>2. The "Visa-Free Lucky Ones"</strong> — Your passport lets you enter Germany without a visa (or just a short Schengen visa). Feels nice, right? But don\'t celebrate too much; you\'ll still need to apply for the residence permit within your first 90 days.</p><p>No matter how you entered, you\'ll end up at the same place: the <strong>Ausländerbehörde</strong> (immigration office).</p><h3>The Papers: Germany\'s Love Language</h3><p>Here\'s the classic student residence permit checklist (2025 edition). Pack all of these, plus patience:</p><ul><li><strong>Passport</strong> (needs to be valid. TIP: move to Germany with the newest version of your passport as possible)</li><li><strong>Biometric passport photos</strong> (Germany is picky)</li><li><strong>University admission or enrollment certificate</strong></li><li><strong>Proof of finances:</strong> about €11,904 per year (2025 data). Options include a blocked account, scholarship, or financial support from parents</li><li><strong>Health insurance</strong> valid in Germany</li><li><strong>Proof of address</strong> (Anmeldung, plus the landlord\'s confirmation letter)</li><li><strong>Application form</strong></li><li><strong>Around €100 for fees</strong></li></ul><h3>Tips for Your Documents</h3><ul><li>Bring originals AND copies. They like to admire the original, but they\'ll keep the copy.</li><li>Digital PDFs on your phone won\'t fly. Print everything.</li><li>If your documents aren\'t in German or English, get them translated by a certified translator.</li></ul><h3>Health Insurance: The Non-Negotiable</h3><p>If you\'re under 30, you\'ll usually get student health insurance with a statutory provider like TK, AOK, or Barmer. Prepare to pay around €120/month. If you\'re over 30, welcome to the wild west of private insurance…</p><h3>Hamburg: Welcome Center</h3><ol><li>Register your address (Anmeldung).</li><li>Book an appointment via the Welcome Center.</li><li>Hand in your paperwork.</li><li>Wait a few weeks. You may get a temporary permit (Fiktionsbescheinigung) while your shiny new card is made.</li></ol><p>Useful link: <a href="https://welcome.hamburg.com/entry-and-residence/residence-permit/students-17520" target="_blank">Hamburg Welcome Center</a></p><h3>Berlin: Bring Snacks</h3><p>In Berlin, the authority is called the <strong>Landesamt für Einwanderung (LEA)</strong>. It\'s legendary among expats for… let\'s just say, testing your patience.</p><ol><li>Register your address at the Bürgeramt.</li><li>Book an appointment online (like scoring tickets for a Taylor Swift concert — they disappear fast).</li><li>Print all documents (seriously, all of them).</li><li>Go to Friedrich-Krause-Ufer 24, Berlin.</li><li>Pay ~€100, smile politely, and cross your fingers.</li></ol><p>Useful link: <a href="https://service.berlin.de/dienstleistung/305244/en/" target="_blank">Berlin LEA</a></p><h3>Parent Section: What They Should Know</h3><ul><li>You may need to prove income or provide a formal declaration of support.</li><li>Be ready to send notarized bank statements.</li><li>Students under 30 get affordable insurance. Over 30, not so much.</li><li>German law limits student work hours to 120 full days or 240 half days per year.</li></ul><h3>Pro Tips & Survival Hacks</h3><ul><li>Book your appointment as soon as possible.</li><li>Always carry extra passport photos.</li><li>Don\'t wait until the last week of your visa-free stay.</li><li>If you\'re nervous, bring a friend. If you want professional backup, you can reach out to us via our <a href="contact.html">contact form</a>.</li></ul><p>So yes, Germany\'s paperwork can feel like a marathon. But once you hold that little plastic residence card in your hands, you\'ll feel like a champion. And then you can finally get back to what matters: starting your studies, meeting new people, and figuring out your new life here.</p>',
      },
      es: {
        title: "Cómo Sobrevivir (y Realmente Obtener) tu Permiso de Residencia como Estudiante en Alemania",
        tag: "",
        excerpt: "Así que has decidido estudiar en Alemania. Uno de tus primeros grandes desafíos será obtener tu permiso de residencia (Aufenthaltserlaubnis). Aquí tienes tu guía práctica.",
      },
      pt: {
        title: "Como Sobreviver (e Realmente Obter) Seu Visto de Residência como Estudante na Alemanha",
        tag: "",
        excerpt: "Então, você decidiu estudar na Alemanha. Um dos seus primeiros grandes desafios será obter sua autorização de residência (Aufenthaltserlaubnis). Aqui está seu guia prático.",
      },
      fr: {
        title: "Comment Survivre (et Vraiment Obtenir) Votre Permis de Séjour en tant qu'Étudiant en Allemagne",
        tag: "",
        excerpt: "Vous avez décidé d'étudier en Allemagne. L'un de vos premiers grands défis sera d'obtenir votre permis de séjour (Aufenthaltserlaubnis). Voici votre guide pratique.",
      },
    },
    {
      slug: "visa-germany-2025",
      date: "2026-03-31",
      en: {
        title: "Moving to Germany: Do You Need a Visa? (2025 Update)",
        tag: "",
        excerpt: "Relocating to Germany — whether to study, work, or explore opportunities — starts with one crucial question: Do you need a visa? This guide explains the basics, including Germany's new Chancenkarte.",
        content: '<p>Relocating to Germany — whether to study, work, or explore opportunities — starts with one crucial question: <strong>Do you need to get a visa before you leave your home country, or can you enter visa-free and sort things out later?</strong></p><p>Visa rules depend on your nationality, length of stay, and purpose. This guide explains the basics, highlights what students need to know, and introduces Germany\'s new <strong>Chancenkarte (Opportunity Card)</strong>.</p><h3>✈️ 1. Who Never Needs a Visa: EU / EEA / Switzerland</h3><p>Citizens of the EU, EEA (Iceland, Liechtenstein, Norway), and Switzerland enjoy free movement. You can enter, live, study, and work in Germany with just your passport/ID. No residence permit or entry visa is required.</p><h3>🛂 2. Visa Waiver Countries — Short Visits Without a Visa</h3><p>If your country is on the Schengen visa-waiver list, you can enter Germany for up to 90 days within any 180-day period without a visa for tourism, business, or visiting family/friends.</p><p><strong>Examples:</strong> United States, Canada, Australia, Japan, South Korea, New Zealand, Brazil, Argentina, Chile, Singapore, Israel.</p><p>⚠️ <strong>Important:</strong> Visa-free entry usually does not let you start a degree program or full-time job. For stays longer than 90 days, you\'ll need a national visa (D visa) or a residence permit.</p><h3>🎓 3. Students: What You Must Know</h3><ul><li>If your passport is not visa-exempt (e.g., India, China, Nigeria, Turkey), you <strong>must</strong> apply for a student visa from your home country before traveling.</li><li>Even if you\'re from a visa-free country, you often still need to convert your status into a residence permit for studies within 90 days of arrival.</li><li>Applying early is key: processing can take weeks to months.</li><li>Common requirements: admission letter, proof of financial means (blocked account), health insurance, valid passport, language skills.</li></ul><p><strong>Tip:</strong> Entering on a tourist status and then trying to switch to a student permit can be risky and is sometimes refused — it\'s safer to arrive with the correct visa.</p><h3>💼 4. Working in Germany — National Visas & Residence Permits</h3><p>If you plan to work for more than 90 days and you\'re not from the EU/EEA/Switzerland:</p><ul><li>You typically need a national visa (D visa) before entering.</li><li>Highly skilled professionals can apply for the <strong>EU Blue Card</strong> if they have a job offer meeting salary thresholds.</li><li>Some nationalities (e.g., Australia, Canada, Japan) may use working holiday visas or other special permits.</li></ul><h3>🆕 5. The Chancenkarte (Opportunity Card) — New in 2025</h3><p>Germany launched the <strong>Chancenkarte</strong> to help skilled non-EU citizens come to Germany to look for a job — even without a contract.</p><ul><li><strong>Points-based:</strong> Based on qualification, work experience, German/English skills, age, ties to Germany.</li><li><strong>Duration:</strong> Lets you stay up to 1 year to look for work; you may work part-time (up to 20 h/week).</li><li><strong>Transition:</strong> Convert to a full work residence permit once hired.</li><li><strong>Application:</strong> Must be done from your home country at a German embassy/consulate.</li></ul><p>Official info: <a href="https://www.make-it-in-germany.com/en/visa-residence/types/chancenkarte" target="_blank">make-it-in-germany.com</a></p><h3>🌎 6. Quick Reference Table</h3><table style="width:100%;border-collapse:collapse;margin:1rem 0;"><tr style="background:var(--primary);color:white;"><th style="padding:0.5rem;text-align:left;">Category</th><th style="padding:0.5rem;text-align:left;">Example Countries</th><th style="padding:0.5rem;text-align:left;">Key Notes</th></tr><tr style="border-bottom:1px solid #ddd;"><td style="padding:0.5rem;">Visa waiver (≤90 days)</td><td style="padding:0.5rem;">US, Canada, Australia, Japan, Brazil, Argentina</td><td style="padding:0.5rem;">No visa for short visits; long stays need permit</td></tr><tr style="border-bottom:1px solid #ddd;"><td style="padding:0.5rem;">EU/EEA/Switzerland</td><td style="padding:0.5rem;">Germany, France, Spain, Italy, Sweden, Norway</td><td style="padding:0.5rem;">Full right to live, work, study</td></tr><tr><td style="padding:0.5rem;">Visa required</td><td style="padding:0.5rem;">India, China, Nigeria, Turkey, Vietnam, Philippines</td><td style="padding:0.5rem;">Must get visa before travel</td></tr></table><h3>✅ 7. Final Tips</h3><ul><li>Check your embassy: Rules differ by nationality and change frequently.</li><li>Apply early: Processing for student/work visas can take months.</li><li>Have your documents ready: Admission letters, finances, insurance, and translations.</li><li>Avoid last-minute switches: Entering on tourist status and trying to convert can lead to refusals.</li></ul><h3>💎 Premium Guide Available!</h3><p>Want the full country-by-country list, step-by-step checklists, Chancenkarte scoring guide, insider tips on blocked accounts & health insurance, and real migrant case studies? Check out our <strong>Premium Guide to Moving & Studying in Germany</strong>.</p>',
      },
      es: {
        title: "Mudarse a Alemania: ¿Necesitas Visa? (Actualización 2025)",
        tag: "",
        excerpt: "Mudarse a Alemania — ya sea para estudiar, trabajar o explorar oportunidades — comienza con una pregunta crucial: ¿Necesitas visa? Esta guía explica lo básico, incluyendo la nueva Chancenkarte.",
      },
      pt: {
        title: "Mudança para a Alemanha: Você Precisa de Visto? (Atualização 2025)",
        tag: "",
        excerpt: "Mudar para a Alemanha — seja para estudar, trabalhar ou explorar oportunidades — começa com uma pergunta crucial: Você precisa de visto? Este guia explica o básico, incluindo a nova Chancenkarte.",
      },
      fr: {
        title: "S'installer en Allemagne : Avez-vous Besoin d'un Visa ? (Mise à jour 2025)",
        tag: "",
        excerpt: "S'installer en Allemagne — que ce soit pour étudier, travailler ou explorer des opportunités — commence par une question cruciale : Avez-vous besoin d'un visa ? Ce guide explique les bases, y compris la nouvelle Chancenkarte.",
      },
    },
  ],

  // ─────────────────────────────────────────
  //  🌐  CONTENT PAGE TRANSLATIONS
  //  Used to translate section labels, CTAs, and
  //  hero text on all content/destination pages
  // ─────────────────────────────────────────
  pageLabels: {
    en: { study: "Study", settle: "Settle", migrate: "Migrate", travel: "Travel", blog: "Blog" },
    es: { study: "Estudiar", settle: "Establecerse", migrate: "Migrar", travel: "Viajar", blog: "Blog" },
    pt: { study: "Estudar", settle: "Estabelecer", migrate: "Imigrar", travel: "Viajar", blog: "Blog" },
    fr: { study: "Étudier", settle: "S'Installer", migrate: "Immigrer", travel: "Voyager", blog: "Blog" },
  },
  pageCta: {
    en: { title: "Ready to Start Your Journey?", subtitle: "There is always a way — let us help you find yours.", button: "Get in Touch →" },
    es: { title: "¿Listo Para Comenzar Tu Camino?", subtitle: "Siempre hay un camino — déjanos ayudarte a encontrar el tuyo.", button: "Contáctanos →" },
    pt: { title: "Pronto Para Começar Sua Jornada?", subtitle: "Sempre há um caminho — deixe-nos ajudá-lo a encontrar o seu.", button: "Entre em Contato →" },
    fr: { title: "Prêt à Commencer Votre Parcours ?", subtitle: "Il y a toujours un chemin — laissez-nous vous aider à trouver le vôtre.", button: "Contactez-nous →" },
  },
  blogCta: {
    en: { title: "Have a Story to Share?", subtitle: "We'd love to hear about your international journey. There is always a way.", button: "Get in Touch →" },
    es: { title: "¿Tienes una Historia que Compartir?", subtitle: "Nos encantaría conocer tu camino internacional. Siempre hay un camino.", button: "Contáctanos →" },
    pt: { title: "Tem uma História para Compartilhar?", subtitle: "Adoraríamos ouvir sobre sua jornada internacional. Sempre há um caminho.", button: "Entre em Contato →" },
    fr: { title: "Une Histoire à Partager ?", subtitle: "Nous adorerions entendre parler de votre parcours international. Il y a toujours un chemin.", button: "Contactez-nous →" },
  },
  blogPostNav: {
    en: { back: "← Back to Blog" },
    es: { back: "← Volver al Blog" },
    pt: { back: "← Voltar ao Blog" },
    fr: { back: "← Retour au Blog" },
  },
  blogPostCta: {
    en: { title: "Need Help With Your Move?", subtitle: "There is always a way — let us help you find yours.", button: "Get in Touch →" },
    es: { title: "¿Necesitas Ayuda con tu Mudanza?", subtitle: "Siempre hay un camino — déjanos ayudarte a encontrar el tuyo.", button: "Contáctanos →" },
    pt: { title: "Precisa de Ajuda com sua Mudança?", subtitle: "Sempre há um caminho — deixe-nos ajudá-lo a encontrar o seu.", button: "Entre em Contato →" },
    fr: { title: "Besoin d'Aide pour Votre Déménagement ?", subtitle: "Il y a toujours un chemin — laissez-nous vous aider à trouver le vôtre.", button: "Contactez-nous →" },
  },

  // ─────────────────────────────────────────
  //  🌐  CONTENT PAGE TRANSLATIONS
  //  Titles, subtitles, section headings, fact labels
  //  for all migrate / study / settle / travel pages
  // ─────────────────────────────────────────
  contentTranslations: {
    "migrate-germany": {
      en: { title: "Migrate to Germany", subtitle: "Your comprehensive guide to building a new life in Germany", headings: ["📋 Visa Pathways","💼 Job Market","📜 Qualification Recognition (Anerkennung)","💰 Cost of Living"], facts: ["Population","Average professional salary","Visa pathways for skilled workers","Largest economy in the EU"], highlight: "<strong>How YPA helps:</strong> We assess your profile, identify the strongest visa pathway, help with qualification recognition, guide your job search strategy, and plan your relocation step by step. There is always a way." },
      es: { title: "Migrar a Alemania", subtitle: "Tu guía completa para construir una nueva vida en Alemania", headings: ["📋 Vías de Visa","💼 Mercado Laboral","📜 Reconocimiento de Cualificaciones (Anerkennung)","💰 Costo de Vida"], facts: ["Población","Salario profesional promedio","Vías de visa para trabajadores cualificados","Mayor economía de la UE"], highlight: "<strong>Cómo ayuda YPA:</strong> Evaluamos tu perfil, identificamos la mejor vía de visa, ayudamos con el reconocimiento de cualificaciones, guiamos tu estrategia de búsqueda de empleo y planificamos tu reubicación paso a paso. Siempre hay un camino." },
      pt: { title: "Imigrar para a Alemanha", subtitle: "Seu guia completo para construir uma nova vida na Alemanha", headings: ["📋 Vias de Visto","💼 Mercado de Trabalho","📜 Reconhecimento de Qualificações (Anerkennung)","💰 Custo de Vida"], facts: ["População","Salário profissional médio","Vias de visto para trabalhadores qualificados","Maior economia da UE"], highlight: "<strong>Como a YPA ajuda:</strong> Avaliamos seu perfil, identificamos a melhor via de visto, ajudamos com o reconhecimento de qualificações, guiamos sua estratégia de busca de emprego e planejamos sua mudança passo a passo. Sempre há um caminho." },
      fr: { title: "Immigrer en Allemagne", subtitle: "Votre guide complet pour construire une nouvelle vie en Allemagne", headings: ["📋 Voies de Visa","💼 Marché du Travail","📜 Reconnaissance des Qualifications (Anerkennung)","💰 Coût de la Vie"], facts: ["Population","Salaire professionnel moyen","Voies de visa pour travailleurs qualifiés","Plus grande économie de l'UE"], highlight: "<strong>Comment YPA aide :</strong> Nous évaluons votre profil, identifions la meilleure voie de visa, aidons à la reconnaissance des qualifications, guidons votre stratégie de recherche d'emploi et planifions votre déménagement étape par étape. Il y a toujours un chemin." },
    },
    "migrate-belgium": {
      en: { title: "Migrate to Belgium", subtitle: "Your comprehensive guide to building a new life in Belgium", headings: ["📋 Visa & Residence Pathways","💼 Job Market","💰 Cost of Living"], facts: ["Population","Average professional salary","Official languages","Heart of European institutions"], highlight: "<strong>How YPA helps:</strong> We guide you through Belgium's multi-regional system, help identify the right visa pathway, assist with job market strategy, and support your transition. There is always a way." },
      es: { title: "Migrar a Bélgica", subtitle: "Tu guía completa para construir una nueva vida en Bélgica", headings: ["📋 Vías de Visa y Residencia","💼 Mercado Laboral","💰 Costo de Vida"], facts: ["Población","Salario profesional promedio","Idiomas oficiales","Corazón de las instituciones europeas"], highlight: "<strong>Cómo ayuda YPA:</strong> Te guiamos a través del sistema multiregional de Bélgica, ayudamos a identificar la vía de visa correcta, asistimos con la estrategia del mercado laboral y apoyamos tu transición. Siempre hay un camino." },
      pt: { title: "Imigrar para a Bélgica", subtitle: "Seu guia completo para construir uma nova vida na Bélgica", headings: ["📋 Vias de Visto e Residência","💼 Mercado de Trabalho","💰 Custo de Vida"], facts: ["População","Salário profissional médio","Idiomas oficiais","Coração das instituições europeias"], highlight: "<strong>Como a YPA ajuda:</strong> Guiamos você pelo sistema multirregional da Bélgica, ajudamos a identificar a melhor via de visto, assistimos com a estratégia do mercado de trabalho e apoiamos sua transição. Sempre há um caminho." },
      fr: { title: "Immigrer en Belgique", subtitle: "Votre guide complet pour construire une nouvelle vie en Belgique", headings: ["📋 Voies de Visa et Résidence","💼 Marché du Travail","💰 Coût de la Vie"], facts: ["Population","Salaire professionnel moyen","Langues officielles","Cœur des institutions européennes"], highlight: "<strong>Comment YPA aide :</strong> Nous vous guidons à travers le système multirégional de la Belgique, aidons à identifier la bonne voie de visa, assistons avec la stratégie du marché du travail et soutenons votre transition. Il y a toujours un chemin." },
    },
    "migrate-netherlands": {
      en: { title: "Migrate to the Netherlands", subtitle: "Your comprehensive guide to building a new life in the Netherlands", headings: ["📋 Visa & Residence Pathways","💼 Job Market","💰 Cost of Living & 30% Ruling"], facts: ["Population","Average professional salary","Tax ruling for expats","English proficiency worldwide"], highlight: "<strong>How YPA helps:</strong> We help you identify the best visa pathway, understand the 30% ruling, prepare your application, and plan your move. There is always a way." },
      es: { title: "Migrar a los Países Bajos", subtitle: "Tu guía completa para construir una nueva vida en los Países Bajos", headings: ["📋 Vías de Visa y Residencia","💼 Mercado Laboral","💰 Costo de Vida y Regla del 30%"], facts: ["Población","Salario profesional promedio","Regla fiscal para expatriados","Dominio del inglés a nivel mundial"], highlight: "<strong>Cómo ayuda YPA:</strong> Te ayudamos a identificar la mejor vía de visa, entender la regla del 30%, preparar tu solicitud y planificar tu mudanza. Siempre hay un camino." },
      pt: { title: "Imigrar para os Países Baixos", subtitle: "Seu guia completo para construir uma nova vida nos Países Baixos", headings: ["📋 Vias de Visto e Residência","💼 Mercado de Trabalho","💰 Custo de Vida e Regra dos 30%"], facts: ["População","Salário profissional médio","Regra fiscal para expatriados","Proficiência em inglês no mundo"], highlight: "<strong>Como a YPA ajuda:</strong> Ajudamos você a identificar a melhor via de visto, entender a regra dos 30%, preparar sua candidatura e planejar sua mudança. Sempre há um caminho." },
      fr: { title: "Immigrer aux Pays-Bas", subtitle: "Votre guide complet pour construire une nouvelle vie aux Pays-Bas", headings: ["📋 Voies de Visa et Résidence","💼 Marché du Travail","💰 Coût de la Vie et Règle des 30%"], facts: ["Population","Salaire professionnel moyen","Règle fiscale pour expatriés","Maîtrise de l'anglais mondiale"], highlight: "<strong>Comment YPA aide :</strong> Nous vous aidons à identifier la meilleure voie de visa, comprendre la règle des 30%, préparer votre demande et planifier votre déménagement. Il y a toujours un chemin." },
    },
    "migrate-italy": {
      en: { title: "Migrate to Italy", subtitle: "Your comprehensive guide to building a new life in Italy", headings: ["📋 Visa & Residence Pathways","💼 Job Market","💰 Cost of Living"], facts: ["Population","Average professional salary","Unmatched quality of life","Full EU rights & mobility"], highlight: "<strong>How YPA helps:</strong> We help you navigate Italy's bureaucratic processes (Codice Fiscale, Permesso di Soggiorno, Anagrafe), identify the right visa pathway, and plan your integration. There is always a way." },
      es: { title: "Migrar a Italia", subtitle: "Tu guía completa para construir una nueva vida en Italia", headings: ["📋 Vías de Visa y Residencia","💼 Mercado Laboral","💰 Costo de Vida"], facts: ["Población","Salario profesional promedio","Calidad de vida inigualable","Plenos derechos y movilidad UE"], highlight: "<strong>Cómo ayuda YPA:</strong> Te ayudamos a navegar los procesos burocráticos de Italia (Codice Fiscale, Permesso di Soggiorno, Anagrafe), identificar la vía de visa correcta y planificar tu integración. Siempre hay un camino." },
      pt: { title: "Imigrar para a Itália", subtitle: "Seu guia completo para construir uma nova vida na Itália", headings: ["📋 Vias de Visto e Residência","💼 Mercado de Trabalho","💰 Custo de Vida"], facts: ["População","Salário profissional médio","Qualidade de vida incomparável","Plenos direitos e mobilidade UE"], highlight: "<strong>Como a YPA ajuda:</strong> Ajudamos você a navegar os processos burocráticos da Itália (Codice Fiscale, Permesso di Soggiorno, Anagrafe), identificar a via de visto correta e planejar sua integração. Sempre há um caminho." },
      fr: { title: "Immigrer en Italie", subtitle: "Votre guide complet pour construire une nouvelle vie en Italie", headings: ["📋 Voies de Visa et Résidence","💼 Marché du Travail","💰 Coût de la Vie"], facts: ["Population","Salaire professionnel moyen","Qualité de vie inégalée","Pleins droits et mobilité UE"], highlight: "<strong>Comment YPA aide :</strong> Nous vous aidons à naviguer les processus bureaucratiques italiens (Codice Fiscale, Permesso di Soggiorno, Anagrafe), identifier la bonne voie de visa et planifier votre intégration. Il y a toujours un chemin." },
    },
    "migrate-ecuador": {
      en: { title: "Migrate to Ecuador", subtitle: "Your comprehensive guide to building a new life in Ecuador", headings: ["📋 Visa & Residence Pathways","🌎 Where to Live","💰 Cost of Living"], facts: ["Population","Dollarized economy","Monthly cost of living","Coast, Highlands, Amazon, Galápagos"], highlight: "<strong>How YPA helps:</strong> We help you choose the right visa category, understand the Cédula process, find housing, and plan your integration. There is always a way." },
      es: { title: "Migrar a Ecuador", subtitle: "Tu guía completa para construir una nueva vida en Ecuador", headings: ["📋 Vías de Visa y Residencia","🌎 Dónde Vivir","💰 Costo de Vida"], facts: ["Población","Economía dolarizada","Costo de vida mensual","Costa, Sierra, Amazonía, Galápagos"], highlight: "<strong>Cómo ayuda YPA:</strong> Te ayudamos a elegir la categoría de visa correcta, entender el proceso de Cédula, encontrar vivienda y planificar tu integración. Siempre hay un camino." },
      pt: { title: "Imigrar para o Equador", subtitle: "Seu guia completo para construir uma nova vida no Equador", headings: ["📋 Vias de Visto e Residência","🌎 Onde Morar","💰 Custo de Vida"], facts: ["População","Economia dolarizada","Custo de vida mensal","Costa, Serra, Amazônia, Galápagos"], highlight: "<strong>Como a YPA ajuda:</strong> Ajudamos você a escolher a categoria de visto correta, entender o processo de Cédula, encontrar moradia e planejar sua integração. Sempre há um caminho." },
      fr: { title: "Immigrer en Équateur", subtitle: "Votre guide complet pour construire une nouvelle vie en Équateur", headings: ["📋 Voies de Visa et Résidence","🌎 Où Vivre","💰 Coût de la Vie"], facts: ["Population","Économie dollarisée","Coût de vie mensuel","Côte, Hauts plateaux, Amazonie, Galápagos"], highlight: "<strong>Comment YPA aide :</strong> Nous vous aidons à choisir la bonne catégorie de visa, comprendre le processus de Cédula, trouver un logement et planifier votre intégration. Il y a toujours un chemin." },
    },
    "migrate-bahrain": {
      en: { title: "Migrate to Bahrain", subtitle: "Your comprehensive guide to building a new life in Bahrain", headings: ["📋 Visa & Residence Pathways","💼 Job Market","💰 Cost of Living & Tax Benefits","🏠 Living in Bahrain"], facts: ["Population","Personal income tax","Average professional salary","Expat population"], highlight: "<strong>How YPA helps:</strong> We help you navigate Bahrain's visa and residence system, understand cultural expectations, plan your housing and logistics, and support your integration. There is always a way." },
      es: { title: "Migrar a Baréin", subtitle: "Tu guía completa para construir una nueva vida en Baréin", headings: ["📋 Vías de Visa y Residencia","💼 Mercado Laboral","💰 Costo de Vida y Beneficios Fiscales","🏠 Vivir en Baréin"], facts: ["Población","Impuesto sobre la renta","Salario profesional promedio","Población expatriada"], highlight: "<strong>Cómo ayuda YPA:</strong> Te ayudamos a navegar el sistema de visa y residencia de Baréin, entender las expectativas culturales, planificar tu vivienda y logística, y apoyar tu integración. Siempre hay un camino." },
      pt: { title: "Imigrar para o Bahrein", subtitle: "Seu guia completo para construir uma nova vida no Bahrein", headings: ["📋 Vias de Visto e Residência","💼 Mercado de Trabalho","💰 Custo de Vida e Benefícios Fiscais","🏠 Morar no Bahrein"], facts: ["População","Imposto de renda pessoal","Salário profissional médio","População expatriada"], highlight: "<strong>Como a YPA ajuda:</strong> Ajudamos você a navegar o sistema de visto e residência do Bahrein, entender as expectativas culturais, planejar sua moradia e logística, e apoiar sua integração. Sempre há um caminho." },
      fr: { title: "Immigrer à Bahreïn", subtitle: "Votre guide complet pour construire une nouvelle vie à Bahreïn", headings: ["📋 Voies de Visa et Résidence","💼 Marché du Travail","💰 Coût de la Vie et Avantages Fiscaux","🏠 Vivre à Bahreïn"], facts: ["Population","Impôt sur le revenu","Salaire professionnel moyen","Population expatriée"], highlight: "<strong>Comment YPA aide :</strong> Nous vous aidons à naviguer le système de visa et résidence de Bahreïn, comprendre les attentes culturelles, planifier votre logement et logistique, et soutenir votre intégration. Il y a toujours un chemin." },
    },
    "study-germany": {
      en: {
        title: "Study in Germany",
        subtitle: "Your guide to studying in Germany — programs, applications, and campus life",
        headings: ["🎓 The German Higher Education System","📋 Application Process","🌍 Language Requirements","🏠 Student Life & Cost of Living","📄 Visa & Residence Permit"],
        facts: ["Tuition at public universities","Universities & colleges","International students","English-taught programs"],
      },
      es: {
        title: "Estudiar en Alemania",
        subtitle: "Tu guía para estudiar en Alemania — programas, solicitudes y vida universitaria",
        headings: ["🎓 El Sistema de Educación Superior Alemán","📋 Proceso de Solicitud","🌍 Requisitos de Idioma","🏠 Vida Estudiantil y Costo de Vida","📄 Visa y Permiso de Residencia"],
        facts: ["Matrícula en universidades públicas","Universidades y colegios","Estudiantes internacionales","Programas en inglés"],
        intro: "Alemania es uno de los destinos más populares para estudiantes internacionales en todo el mundo — y con razón. Con universidades públicas sin matrícula, investigación de primer nivel y una economía fuerte que acoge a graduados cualificados, ofrece una combinación única de excelencia académica y accesibilidad económica. En YPA, te ayudamos a navegar cada paso desde la solicitud hasta la llegada.",
        sections: [
          [
            "El panorama de la educación superior en Alemania incluye universidades de investigación (<em>Universitäten</em>), universidades de ciencias aplicadas (<em>Fachhochschulen</em>) y academias de arte o música. Las universidades públicas cobran solo una pequeña contribución semestral (normalmente €150–350) que cubre un abono de transporte estudiantil, el sindicato de estudiantes y tasas administrativas — sin matrícula.",
            "Los programas se ofrecen en alemán y cada vez más en inglés, especialmente a nivel de Máster. Ya sea que estudies ingeniería, ciencias sociales, ciencias naturales o artes, el sistema alemán se basa en rigurosos estándares académicos con un fuerte componente práctico."
          ],
          [
            "Solicitar plaza en universidades alemanas puede parecer complejo, pero con la orientación adecuada, siempre hay un camino. Esto es lo que necesitas saber:"
          ],
          [
            "Para programas en alemán, normalmente necesitarás un nivel B2 o C1 de alemán (TestDaF o DSH). Para programas en inglés, IELTS 6.0–6.5 o TOEFL 80–95 es lo estándar. Muchos estudiantes comienzan con un Máster en inglés mientras aprenden alemán en paralelo — una estrategia que abre puertas tanto para el éxito académico como para el empleo tras la graduación."
          ],
          [
            "Alemania es asequible en comparación con otros países de Europa Occidental. Los gastos mensuales oscilan entre €850 y €1.200 según la ciudad, cubriendo alquiler, alimentación, transporte y seguro médico. Ciudades como Friburgo, Leipzig y Dresde ofrecen costos más bajos, mientras que Múnich y Fráncfort están en el extremo más alto."
          ],
          [
            "Los estudiantes de fuera de la UE necesitan un visado de estudiante antes de llegar y deben convertirlo en un permiso de residencia tras la matriculación. Los requisitos clave incluyen prueba de admisión, una cuenta bloqueada (Sperrkonto) con ~€11.904 para el año y un seguro médico válido. Te guiamos a través de todo el proceso de visa paso a paso."
          ]
        ],
        lists: [
          [
            "<strong>Uni-Assist:</strong> Muchas universidades requieren que los solicitantes internacionales presenten documentos a través de Uni-Assist, un servicio de evaluación centralizado. Te ayudamos a navegar la plataforma, preparar tus documentos y cumplir los plazos.",
            "<strong>Solicitudes directas:</strong> Algunas universidades aceptan solicitudes directas a través de sus propios portales. Te ayudamos a identificar qué ruta se aplica a los programas que has elegido.",
            "<strong>Requisitos de documentación:</strong> Traducciones certificadas, expedientes académicos, prueba de competencia lingüística (TestDaF, DSH, IELTS o TOEFL) y una carta de motivación.",
            "<strong>Plazos:</strong> Semestre de invierno (inicio en octubre) — solicitar antes del 15 de julio. Semestre de verano (inicio en abril) — solicitar antes del 15 de enero. Planificar con antelación es esencial."
          ]
        ],
        infoCards: [
          { title: "Vivienda", text: "Residencias estudiantiles (Studierendenwerk), pisos compartidos (WG) o apartamentos privados. Solicita residencia pronto — las listas de espera pueden ser largas." },
          { title: "Seguro Médico", text: "Obligatorio para todos los estudiantes. El seguro público (p. ej., TK, AOK) cuesta ~€110/mes para estudiantes menores de 30 años." },
          { title: "Trabajo a Tiempo Parcial", text: "Los estudiantes internacionales pueden trabajar hasta 120 días completos o 240 medios días al año junto con sus estudios." },
          { title: "Abono Semestral", text: "La mayoría de las universidades incluyen un abono de transporte regional en tu cuota semestral — viajes ilimitados en autobús, tranvía y tren." }
        ],
        highlight: "<strong>Cómo ayuda YPA:</strong> Desde seleccionar la universidad y el programa adecuados hasta preparar tu solicitud de Uni-Assist, redactar tu carta de motivación, planificar tus documentos de visa y prepararte para la vida en Alemania — te acompañamos durante todo el viaje. Porque siempre hay un camino.",
      },
      pt: {
        title: "Estudar na Alemanha",
        subtitle: "Seu guia para estudar na Alemanha — programas, candidaturas e vida no campus",
        headings: ["🎓 O Sistema de Ensino Superior Alemão","📋 Processo de Candidatura","🌍 Requisitos de Idioma","🏠 Vida Estudantil e Custo de Vida","📄 Visto e Autorização de Residência"],
        facts: ["Mensalidade em universidades públicas","Universidades e faculdades","Estudantes internacionais","Programas em inglês"],
        intro: "A Alemanha é um dos destinos mais populares para estudantes internacionais em todo o mundo — e com razão. Com universidades públicas sem mensalidade, pesquisa de classe mundial e uma economia forte que acolhe graduados qualificados, oferece uma combinação rara de excelência acadêmica e acessibilidade. Na YPA, ajudamos você a navegar cada etapa, desde a candidatura até a chegada.",
        sections: [
          [
            "O panorama do ensino superior na Alemanha inclui universidades de pesquisa (<em>Universitäten</em>), universidades de ciências aplicadas (<em>Fachhochschulen</em>) e academias de arte ou música. As universidades públicas cobram apenas uma pequena contribuição semestral (normalmente €150–350) que cobre um passe de transporte estudantil, o grêmio estudantil e taxas administrativas — sem mensalidade.",
            "Os programas são oferecidos em alemão e cada vez mais em inglês, especialmente no nível de Mestrado. Seja engenharia, ciências sociais, ciências naturais ou artes, o sistema alemão é construído sobre rigorosos padrões acadêmicos com um forte componente prático."
          ],
          [
            "Candidatar-se a universidades alemãs pode parecer complexo, mas com a orientação certa, sempre há um caminho. Aqui está o que você precisa saber:"
          ],
          [
            "Para programas em alemão, normalmente será necessário um nível B2 ou C1 de alemão (TestDaF ou DSH). Para programas em inglês, IELTS 6.0–6.5 ou TOEFL 80–95 é o padrão. Muitos estudantes começam com um Mestrado em inglês enquanto aprendem alemão paralelamente — uma estratégia que abre portas tanto para o sucesso acadêmico quanto para o emprego após a graduação."
          ],
          [
            "A Alemanha é acessível em comparação com outros países da Europa Ocidental. As despesas mensais variam de €850 a €1.200 dependendo da cidade, cobrindo aluguel, alimentação, transporte e seguro de saúde. Cidades como Friburgo, Leipzig e Dresden oferecem custos mais baixos, enquanto Munique e Frankfurt estão no extremo mais alto."
          ],
          [
            "Estudantes de fora da UE precisam de um visto de estudante antes de chegar e devem convertê-lo em uma autorização de residência após a matrícula. Os requisitos principais incluem comprovante de admissão, uma conta bloqueada (Sperrkonto) com ~€11.904 para o ano e seguro de saúde válido. Guiamos você por todo o processo de visto passo a passo."
          ]
        ],
        lists: [
          [
            "<strong>Uni-Assist:</strong> Muitas universidades exigem que candidatos internacionais enviem documentos através do Uni-Assist, um serviço de avaliação centralizado. Ajudamos você a navegar a plataforma, preparar seus documentos e cumprir os prazos.",
            "<strong>Candidaturas diretas:</strong> Algumas universidades aceitam candidaturas diretas através de seus próprios portais. Ajudamos você a identificar qual caminho se aplica aos programas escolhidos.",
            "<strong>Requisitos de documentação:</strong> Traduções certificadas, históricos acadêmicos, comprovante de proficiência linguística (TestDaF, DSH, IELTS ou TOEFL) e uma carta de motivação.",
            "<strong>Prazos:</strong> Semestre de inverno (início em outubro) — candidatar-se até 15 de julho. Semestre de verão (início em abril) — candidatar-se até 15 de janeiro. Planejar com antecedência é essencial."
          ]
        ],
        infoCards: [
          { title: "Moradia", text: "Dormitórios estudantis (Studierendenwerk), apartamentos compartilhados (WG) ou apartamentos privados. Candidate-se aos dormitórios cedo — as listas de espera podem ser longas." },
          { title: "Seguro de Saúde", text: "Obrigatório para todos os estudantes. O seguro público (ex.: TK, AOK) custa ~€110/mês para estudantes com menos de 30 anos." },
          { title: "Trabalho em Meio Período", text: "Estudantes internacionais podem trabalhar até 120 dias inteiros ou 240 meios dias por ano junto com os estudos." },
          { title: "Passe Semestral", text: "A maioria das universidades inclui um passe de transporte regional na taxa semestral — viagens ilimitadas de ônibus, bonde e trem." }
        ],
        highlight: "<strong>Como a YPA ajuda:</strong> Desde selecionar a universidade e o programa certos até preparar sua candidatura no Uni-Assist, redigir sua carta de motivação, planejar seus documentos de visto e preparar-se para a vida na Alemanha — caminhamos com você durante toda a jornada. Porque sempre há um caminho.",
      },
      fr: {
        title: "Étudier en Allemagne",
        subtitle: "Votre guide pour étudier en Allemagne — programmes, candidatures et vie sur le campus",
        headings: ["🎓 Le Système d'Enseignement Supérieur Allemand","📋 Processus de Candidature","🌍 Exigences Linguistiques","🏠 Vie Étudiante et Coût de la Vie","📄 Visa et Permis de Séjour"],
        facts: ["Frais de scolarité universités publiques","Universités et écoles","Étudiants internationaux","Programmes en anglais"],
        intro: "L'Allemagne est l'une des destinations les plus populaires pour les étudiants internationaux dans le monde — et pour de bonnes raisons. Avec des universités publiques sans frais de scolarité, une recherche de classe mondiale et une économie forte qui accueille les diplômés qualifiés, elle offre une combinaison rare d'excellence académique et d'accessibilité. Chez YPA, nous vous accompagnons à chaque étape, de la candidature à l'arrivée.",
        sections: [
          [
            "Le paysage de l'enseignement supérieur en Allemagne comprend des universités de recherche (<em>Universitäten</em>), des universités de sciences appliquées (<em>Fachhochschulen</em>) et des académies d'art ou de musique. Les universités publiques ne facturent qu'une petite contribution semestrielle (généralement €150–350) couvrant un abonnement de transport étudiant, le syndicat étudiant et les frais administratifs — pas de frais de scolarité.",
            "Les programmes sont proposés en allemand et de plus en plus en anglais, surtout au niveau du Master. Que vous poursuiviez l'ingénierie, les sciences sociales, les sciences naturelles ou les arts, le système allemand repose sur des normes académiques rigoureuses avec une forte composante pratique."
          ],
          [
            "Postuler dans les universités allemandes peut sembler complexe, mais avec les bons conseils, il y a toujours un chemin. Voici ce que vous devez savoir :"
          ],
          [
            "Pour les programmes en allemand, vous aurez généralement besoin d'un niveau B2 ou C1 en allemand (TestDaF ou DSH). Pour les programmes en anglais, IELTS 6.0–6.5 ou TOEFL 80–95 est la norme. De nombreux étudiants commencent par un Master en anglais tout en apprenant l'allemand en parallèle — une stratégie qui ouvre des portes tant pour la réussite académique que pour l'emploi après l'obtention du diplôme."
          ],
          [
            "L'Allemagne est abordable par rapport aux autres pays d'Europe occidentale. Les dépenses mensuelles varient de €850 à €1 200 selon la ville, couvrant le loyer, la nourriture, les transports et l'assurance maladie. Des villes comme Fribourg, Leipzig et Dresde offrent des coûts plus bas, tandis que Munich et Francfort sont dans la tranche supérieure."
          ],
          [
            "Les étudiants hors UE ont besoin d'un visa étudiant avant d'arriver et doivent le convertir en permis de séjour après l'inscription. Les exigences clés comprennent une preuve d'admission, un compte bloqué (Sperrkonto) avec ~€11 904 pour l'année et une assurance maladie valide. Nous vous guidons à travers l'ensemble du processus de visa étape par étape."
          ]
        ],
        lists: [
          [
            "<strong>Uni-Assist :</strong> De nombreuses universités exigent que les candidats internationaux soumettent leurs documents via Uni-Assist, un service d'évaluation centralisé. Nous vous aidons à naviguer la plateforme, préparer vos documents et respecter les délais.",
            "<strong>Candidatures directes :</strong> Certaines universités acceptent les candidatures directes via leurs propres portails. Nous vous aidons à identifier quelle voie s'applique à vos programmes choisis.",
            "<strong>Exigences documentaires :</strong> Traductions certifiées, relevés de notes, preuve de compétence linguistique (TestDaF, DSH, IELTS ou TOEFL) et une lettre de motivation.",
            "<strong>Délais :</strong> Semestre d'hiver (début en octobre) — postuler avant le 15 juillet. Semestre d'été (début en avril) — postuler avant le 15 janvier. Planifier à l'avance est essentiel."
          ]
        ],
        infoCards: [
          { title: "Logement", text: "Résidences étudiantes (Studierendenwerk), colocations (WG) ou appartements privés. Postulez tôt pour les résidences — les listes d'attente peuvent être longues." },
          { title: "Assurance Maladie", text: "Obligatoire pour tous les étudiants. L'assurance publique (ex. : TK, AOK) coûte ~€110/mois pour les étudiants de moins de 30 ans." },
          { title: "Travail à Temps Partiel", text: "Les étudiants internationaux peuvent travailler jusqu'à 120 jours complets ou 240 demi-journées par an en parallèle de leurs études." },
          { title: "Abonnement Semestriel", text: "La plupart des universités incluent un abonnement de transport régional dans vos frais de semestre — voyages illimités en bus, tramway et train." }
        ],
        highlight: "<strong>Comment YPA aide :</strong> Du choix de la bonne université et du bon programme à la préparation de votre candidature Uni-Assist, la rédaction de votre lettre de motivation, la planification de vos documents de visa et la préparation à la vie en Allemagne — nous vous accompagnons tout au long du parcours. Parce qu'il y a toujours un chemin.",
      },
    },
    "study-netherlands": {
      en: { title: "Study in the Netherlands", subtitle: "Your guide to studying in the Netherlands", headings: ["🎓 The Dutch Higher Education System","💰 Tuition & Finances","🏠 Student Life","📋 Application Process"], facts: ["English-taught programs","Research universities","International students","Non-English country for English programs"] },
      es: { title: "Estudiar en los Países Bajos", subtitle: "Tu guía para estudiar en los Países Bajos", headings: ["🎓 El Sistema de Educación Superior Neerlandés","💰 Matrícula y Finanzas","🏠 Vida Estudiantil","📋 Proceso de Solicitud"], facts: ["Programas en inglés","Universidades de investigación","Estudiantes internacionales","País no anglófono con programas en inglés"] },
      pt: { title: "Estudar nos Países Baixos", subtitle: "Seu guia para estudar nos Países Baixos", headings: ["🎓 O Sistema de Ensino Superior Holandês","💰 Mensalidade e Finanças","🏠 Vida Estudantil","📋 Processo de Candidatura"], facts: ["Programas em inglês","Universidades de pesquisa","Estudantes internacionais","País não anglófono com programas em inglês"] },
      fr: { title: "Étudier aux Pays-Bas", subtitle: "Votre guide pour étudier aux Pays-Bas", headings: ["🎓 Le Système d'Enseignement Supérieur Néerlandais","💰 Frais de Scolarité et Finances","🏠 Vie Étudiante","📋 Processus de Candidature"], facts: ["Programmes en anglais","Universités de recherche","Étudiants internationaux","Pays non anglophone pour programmes en anglais"] },
    },
    "study-belgium": {
      en: { title: "Study in Belgium", subtitle: "Your guide to studying in Belgium", headings: ["🎓 The Belgian Higher Education System","💰 Tuition & Cost of Living","🌍 Why Belgium?","📋 Application & Visa"], facts: ["Annual tuition (varies by community)","Language communities","International students","Brussels — hub of European politics"] },
      es: { title: "Estudiar en Bélgica", subtitle: "Tu guía para estudiar en Bélgica", headings: ["🎓 El Sistema de Educación Superior Belga","💰 Matrícula y Costo de Vida","🌍 ¿Por Qué Bélgica?","📋 Solicitud y Visa"], facts: ["Matrícula anual (varía por comunidad)","Comunidades lingüísticas","Estudiantes internacionales","Bruselas — centro de la política europea"] },
      pt: { title: "Estudar na Bélgica", subtitle: "Seu guia para estudar na Bélgica", headings: ["🎓 O Sistema de Ensino Superior Belga","💰 Mensalidade e Custo de Vida","🌍 Por Que a Bélgica?","📋 Candidatura e Visto"], facts: ["Mensalidade anual (varia por comunidade)","Comunidades linguísticas","Estudantes internacionais","Bruxelas — centro da política europeia"] },
      fr: { title: "Étudier en Belgique", subtitle: "Votre guide pour étudier en Belgique", headings: ["🎓 Le Système d'Enseignement Supérieur Belge","💰 Frais de Scolarité et Coût de la Vie","🌍 Pourquoi la Belgique ?","📋 Candidature et Visa"], facts: ["Frais annuels (varient par communauté)","Communautés linguistiques","Étudiants internationaux","Bruxelles — centre de la politique européenne"] },
    },
    "study-romania": {
      en: { title: "Study in Romania", subtitle: "Your guide to studying in Romania", headings: ["🎓 Why Study in Romania?","🏠 Student Life & Cost of Living","📋 Application & Visa","🩺 Medical Programs — A Special Highlight"], facts: ["Annual tuition for international students","Monthly cost of living","Full EU rights for graduates","Universities across the country"] },
      es: { title: "Estudiar en Rumanía", subtitle: "Tu guía para estudiar en Rumanía", headings: ["🎓 ¿Por Qué Estudiar en Rumanía?","🏠 Vida Estudiantil y Costo de Vida","📋 Solicitud y Visa","🩺 Programas de Medicina — Un Punto Destacado"], facts: ["Matrícula anual para estudiantes internacionales","Costo de vida mensual","Plenos derechos UE para graduados","Universidades en todo el país"] },
      pt: { title: "Estudar na Romênia", subtitle: "Seu guia para estudar na Romênia", headings: ["🎓 Por Que Estudar na Romênia?","🏠 Vida Estudantil e Custo de Vida","📋 Candidatura e Visto","🩺 Programas de Medicina — Um Destaque Especial"], facts: ["Mensalidade anual para estudantes internacionais","Custo de vida mensal","Plenos direitos UE para graduados","Universidades por todo o país"] },
      fr: { title: "Étudier en Roumanie", subtitle: "Votre guide pour étudier en Roumanie", headings: ["🎓 Pourquoi Étudier en Roumanie ?","🏠 Vie Étudiante et Coût de la Vie","📋 Candidature et Visa","🩺 Programmes Médicaux — Un Point Fort"], facts: ["Frais annuels pour étudiants internationaux","Coût de vie mensuel","Pleins droits UE pour diplômés","Universités dans tout le pays"] },
    },
    "settle-berlin": {
      en: { title: "Settle in Berlin", subtitle: "Your guide to settling in Berlin", headings: ["🏛️ Registration & Bureaucracy","🏠 Housing & Neighborhoods","🚇 Transport & Daily Life","🤝 Integration & Social Life"], facts: ["Population","Monthly rent (shared flat)","Nationalities","Deutschlandticket (public transport)"] },
      es: { title: "Establecerse en Berlín", subtitle: "Tu guía para establecerte en Berlín", headings: ["🏛️ Registro y Burocracia","🏠 Vivienda y Barrios","🚇 Transporte y Vida Diaria","🤝 Integración y Vida Social"], facts: ["Población","Alquiler mensual (piso compartido)","Nacionalidades","Deutschlandticket (transporte público)"] },
      pt: { title: "Estabelecer-se em Berlim", subtitle: "Seu guia para se estabelecer em Berlim", headings: ["🏛️ Registro e Burocracia","🏠 Moradia e Bairros","🚇 Transporte e Vida Diária","🤝 Integração e Vida Social"], facts: ["População","Aluguel mensal (apto compartilhado)","Nacionalidades","Deutschlandticket (transporte público)"] },
      fr: { title: "S'Installer à Berlin", subtitle: "Votre guide pour s'installer à Berlin", headings: ["🏛️ Inscription et Bureaucratie","🏠 Logement et Quartiers","🚇 Transport et Vie Quotidienne","🤝 Intégration et Vie Sociale"], facts: ["Population","Loyer mensuel (colocation)","Nationalités","Deutschlandticket (transport public)"] },
    },
    "settle-hamburg": {
      en: { title: "Settle in Hamburg", subtitle: "Your guide to settling in Hamburg", headings: ["🏛️ Registration & Bureaucracy","🏠 Housing & Neighborhoods","🚇 Transport & Daily Life","🤝 Integration & Social Life"], facts: ["Population","Monthly rent (shared flat)","Bridges (more than Venice)","Comprehensive public transport"] },
      es: { title: "Establecerse en Hamburgo", subtitle: "Tu guía para establecerte en Hamburgo", headings: ["🏛️ Registro y Burocracia","🏠 Vivienda y Barrios","🚇 Transporte y Vida Diaria","🤝 Integración y Vida Social"], facts: ["Población","Alquiler mensual (piso compartido)","Puentes (más que Venecia)","Transporte público completo"] },
      pt: { title: "Estabelecer-se em Hamburgo", subtitle: "Seu guia para se estabelecer em Hamburgo", headings: ["🏛️ Registro e Burocracia","🏠 Moradia e Bairros","🚇 Transporte e Vida Diária","🤝 Integração e Vida Social"], facts: ["População","Aluguel mensal (apto compartilhado)","Pontes (mais que Veneza)","Transporte público abrangente"] },
      fr: { title: "S'Installer à Hambourg", subtitle: "Votre guide pour s'installer à Hambourg", headings: ["🏛️ Inscription et Bureaucratie","🏠 Logement et Quartiers","🚇 Transport et Vie Quotidienne","🤝 Intégration et Vie Sociale"], facts: ["Population","Loyer mensuel (colocation)","Ponts (plus que Venise)","Transport public complet"] },
    },
    "settle-freiburg": {
      en: { title: "Settle in Freiburg", subtitle: "Your guide to settling in Freiburg", headings: ["🏛️ Registration & Bureaucracy","🏠 Housing & Life","🤝 Integration & Social Life"], facts: ["Population","University students","Sunniest city in Germany","Monthly rent (shared flat)"] },
      es: { title: "Establecerse en Friburgo", subtitle: "Tu guía para establecerte en Friburgo", headings: ["🏛️ Registro y Burocracia","🏠 Vivienda y Vida","🤝 Integración y Vida Social"], facts: ["Población","Estudiantes universitarios","Ciudad más soleada de Alemania","Alquiler mensual (piso compartido)"] },
      pt: { title: "Estabelecer-se em Friburgo", subtitle: "Seu guia para se estabelecer em Friburgo", headings: ["🏛️ Registro e Burocracia","🏠 Moradia e Vida","🤝 Integração e Vida Social"], facts: ["População","Estudantes universitários","Cidade mais ensolarada da Alemanha","Aluguel mensal (apto compartilhado)"] },
      fr: { title: "S'Installer à Fribourg", subtitle: "Votre guide pour s'installer à Fribourg", headings: ["🏛️ Inscription et Bureaucratie","🏠 Logement et Vie","🤝 Intégration et Vie Sociale"], facts: ["Population","Étudiants universitaires","Ville la plus ensoleillée d'Allemagne","Loyer mensuel (colocation)"] },
    },
    "settle-frankfurt": {
      en: { title: "Settle in Frankfurt", subtitle: "Your guide to settling in Frankfurt", headings: ["🏛️ Registration & Bureaucracy","🏠 Housing & Neighborhoods","🤝 Integration & Social Life"], facts: ["Population","Residents with migration background","Monthly rent (shared flat)","Extensive regional transport"] },
      es: { title: "Establecerse en Fráncfort", subtitle: "Tu guía para establecerte en Fráncfort", headings: ["🏛️ Registro y Burocracia","🏠 Vivienda y Barrios","🤝 Integración y Vida Social"], facts: ["Población","Residentes con origen migratorio","Alquiler mensual (piso compartido)","Transporte regional amplio"] },
      pt: { title: "Estabelecer-se em Frankfurt", subtitle: "Seu guia para se estabelecer em Frankfurt", headings: ["🏛️ Registro e Burocracia","🏠 Moradia e Bairros","🤝 Integração e Vida Social"], facts: ["População","Residentes com origem migratória","Aluguel mensal (apto compartilhado)","Transporte regional extenso"] },
      fr: { title: "S'Installer à Francfort", subtitle: "Votre guide pour s'installer à Francfort", headings: ["🏛️ Inscription et Bureaucratie","🏠 Logement et Quartiers","🤝 Intégration et Vie Sociale"], facts: ["Population","Résidents d'origine migratoire","Loyer mensuel (colocation)","Transport régional étendu"] },
    },
    "settle-quito": {
      en: { title: "Settle in Quito", subtitle: "Your guide to settling in Quito", headings: ["📋 Registration & Legal","🏠 Housing & Neighborhoods","🤝 Life in Quito"], facts: ["Metropolitan population","Monthly cost of living","Altitude above sea level","Eternal spring climate"] },
      es: { title: "Establecerse en Quito", subtitle: "Tu guía para establecerte en Quito", headings: ["📋 Registro y Trámites Legales","🏠 Vivienda y Barrios","🤝 Vida en Quito"], facts: ["Población metropolitana","Costo de vida mensual","Altitud sobre el nivel del mar","Clima de eterna primavera"] },
      pt: { title: "Estabelecer-se em Quito", subtitle: "Seu guia para se estabelecer em Quito", headings: ["📋 Registro e Questões Legais","🏠 Moradia e Bairros","🤝 Vida em Quito"], facts: ["População metropolitana","Custo de vida mensal","Altitude acima do nível do mar","Clima de eterna primavera"] },
      fr: { title: "S'Installer à Quito", subtitle: "Votre guide pour s'installer à Quito", headings: ["📋 Inscription et Formalités Légales","🏠 Logement et Quartiers","🤝 Vie à Quito"], facts: ["Population métropolitaine","Coût de vie mensuel","Altitude au-dessus du niveau de la mer","Climat de printemps éternel"] },
    },
    "settle-rome": {
      en: { title: "Settle in Rome", subtitle: "Your guide to settling in Rome", headings: ["📋 Registration & Bureaucracy","🏠 Housing & Neighborhoods","🤝 Life in Rome"], facts: ["Population","Monthly rent (shared flat)","2,700+ years of history","300+ sunny days per year"] },
      es: { title: "Establecerse en Roma", subtitle: "Tu guía para establecerte en Roma", headings: ["📋 Registro y Burocracia","🏠 Vivienda y Barrios","🤝 Vida en Roma"], facts: ["Población","Alquiler mensual (piso compartido)","Más de 2.700 años de historia","Más de 300 días soleados al año"] },
      pt: { title: "Estabelecer-se em Roma", subtitle: "Seu guia para se estabelecer em Roma", headings: ["📋 Registro e Burocracia","🏠 Moradia e Bairros","🤝 Vida em Roma"], facts: ["População","Aluguel mensal (apto compartilhado)","Mais de 2.700 anos de história","Mais de 300 dias de sol por ano"] },
      fr: { title: "S'Installer à Rome", subtitle: "Votre guide pour s'installer à Rome", headings: ["📋 Inscription et Bureaucratie","🏠 Logement et Quartiers","🤝 Vie à Rome"], facts: ["Population","Loyer mensuel (colocation)","Plus de 2 700 ans d'histoire","Plus de 300 jours de soleil par an"] },
    },
    "settle-brussels": {
      en: { title: "Settle in Brussels", subtitle: "Your guide to settling in Brussels", headings: ["📋 Registration & Bureaucracy","🏠 Housing & Neighborhoods","🤝 Life in Brussels"], facts: ["Population","Monthly rent (shared flat)","Nationalities represented","EU & NATO headquarters"] },
      es: { title: "Establecerse en Bruselas", subtitle: "Tu guía para establecerte en Bruselas", headings: ["📋 Registro y Burocracia","🏠 Vivienda y Barrios","🤝 Vida en Bruselas"], facts: ["Población","Alquiler mensual (piso compartido)","Nacionalidades representadas","Sede de la UE y la OTAN"] },
      pt: { title: "Estabelecer-se em Bruxelas", subtitle: "Seu guia para se estabelecer em Bruxelas", headings: ["📋 Registro e Burocracia","🏠 Moradia e Bairros","🤝 Vida em Bruxelas"], facts: ["População","Aluguel mensal (apto compartilhado)","Nacionalidades representadas","Sede da UE e da OTAN"] },
      fr: { title: "S'Installer à Bruxelles", subtitle: "Votre guide pour s'installer à Bruxelles", headings: ["📋 Inscription et Bureaucratie","🏠 Logement et Quartiers","🤝 Vie à Bruxelles"], facts: ["Population","Loyer mensuel (colocation)","Nationalités représentées","Siège de l'UE et de l'OTAN"] },
    },
    "settle-amsterdam": {
      en: { title: "Settle in Amsterdam", subtitle: "Your guide to settling in Amsterdam", headings: ["📋 Registration & Bureaucracy","🏠 Housing & Neighborhoods","🚲 Transport & Daily Life","🤝 Integration & Social Life"], facts: ["Population","Monthly rent (shared flat)","Nationalities","Trams, buses, metro & ferries"] },
      es: { title: "Establecerse en Ámsterdam", subtitle: "Tu guía para establecerte en Ámsterdam", headings: ["📋 Registro y Burocracia","🏠 Vivienda y Barrios","🚲 Transporte y Vida Diaria","🤝 Integración y Vida Social"], facts: ["Población","Alquiler mensual (piso compartido)","Nacionalidades","Tranvías, autobuses, metro y ferris"] },
      pt: { title: "Estabelecer-se em Amsterdã", subtitle: "Seu guia para se estabelecer em Amsterdã", headings: ["📋 Registro e Burocracia","🏠 Moradia e Bairros","🚲 Transporte e Vida Diária","🤝 Integração e Vida Social"], facts: ["População","Aluguel mensal (apto compartilhado)","Nacionalidades","Bondes, ônibus, metrô e balsas"] },
      fr: { title: "S'Installer à Amsterdam", subtitle: "Votre guide pour s'installer à Amsterdam", headings: ["📋 Inscription et Bureaucratie","🏠 Logement et Quartiers","🚲 Transport et Vie Quotidienne","🤝 Intégration et Vie Sociale"], facts: ["Population","Loyer mensuel (colocation)","Nationalités","Trams, bus, métro et ferries"] },
    },
    "travel": {
      en: { title: "Travel Planning", subtitle: "Personalized itineraries for Europe and beyond" },
      es: { title: "Planificación de Viajes", subtitle: "Itinerarios personalizados para Europa y más allá" },
      pt: { title: "Planejamento de Viagens", subtitle: "Roteiros personalizados para a Europa e além" },
      fr: { title: "Planification de Voyages", subtitle: "Itinéraires personnalisés pour l'Europe et au-delà" },
    },
  },
};
