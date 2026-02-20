/* ============================================
   PORTFOLIO — Loann | Data & AI Engineer
   ============================================ */

// ==========================================
// I18N — Bilingual FR/EN
// ==========================================
const translations = {
  en: {
    'loader.text': 'Initializing...',
    // Nav PRO
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    // Hero PRO
    'hero.badge': 'In position — Open to opportunities',
    'hero.greeting': "Hello, I'm",
    'hero.scroll': 'Scroll to explore',
    // Terminal
    'terminal.welcome': 'Available commands:',
    // About
    'about.title': 'About Me',
    'about.text': "<strong>Data & AI Engineer</strong> with hands-on experience across <strong>4 sectors</strong> — sports analytics, banking security, military healthcare, and digital tourism. Currently pursuing a <strong>Master's in Big Data & AI</strong> at Sup de Vinci while building <strong>data pipelines</strong> and <strong>ML solutions</strong> at My Destination (Bordeaux).",
    'about.stat1': 'Years in Tech',
    'about.stat2': 'Projects Delivered',
    'about.stat3': 'Diplomas',
    'about.stat4': 'Sectors',
    'about.cv': 'Download CV',
    // Pipeline
    'pipeline.title': 'What I Do',
    'pipeline.s1': 'Raw Data',
    'pipeline.s2': 'Ingestion',
    'pipeline.s3': 'Transform',
    'pipeline.s4': 'ML Model',
    'pipeline.s5': 'Insights',
    'pipeline.s6': 'Dashboard',
    // Skills
    'skills.title': 'Skills & Expertise',
    'skills.cat1': 'Data Engineering',
    'skills.cat2': 'Machine Learning / AI',
    'skills.cat3': 'LLM & GenAI',
    'skills.cat4': 'DevOps & Cloud',
    'skills.cat6': 'Software Engineering',
    // Projects
    'projects.title': 'Featured Projects',
    'projects.all': 'All',
    'projects.fullstack': 'Full Stack',
    'projects.pro': 'Professional',
    'projects.caseStudy': 'Case Study',
    'projects.soon': 'Coming Soon',
    'projects.proprietary': 'Proprietary',
    'projects.currentSite': 'Current Site',
    'projects.investai.desc': 'AI-powered multi-asset investment platform with predictive analytics, real-time portfolio tracking, and automated reporting.',
    'projects.budget.desc': 'Personal budget management application with expense tracking and category analytics.',
    'projects.mlai': 'ML / AI',
    'projects.thumalien.desc': 'Fake news detection on Bluesky with emotional analysis, NLP classification (XLM-RoBERTa) and Green IT tracking.',
    'projects.aiacode.desc': 'Statistical analysis software for professional rugby teams — automated BI reports and performance indicators.',
    'projects.positivia.desc': 'AI-powered tool helping users generate engaging social media posts with intelligent content suggestions and tone adaptation.',
    'projects.reporting.desc': 'Client-facing analytics dashboard providing real-time social media performance metrics, engagement tracking and automated reporting.',
    'projects.showMore': 'Show more',
    'projects.showLess': 'Show less',
    'projects.asbad87.desc': 'Full redesign of a badminton club website — modern UI, member management and online registration.',
    // Experience
    'experience.title': 'Experience',
    'exp.role1': 'Data & AI Engineer',
    'exp.company1': 'My Destination — Bordeaux',
    'exp.desc1': "Design and implementation of AI-powered data solutions for the digital tourism sector. Building data pipelines and deploying ML models.",
    'exp.role2': 'Full Stack Developer',
    'exp.company2': 'AIA Sports — Bidart',
    'exp.desc2': 'Development of statistical software for professional rugby teams (BI reports, performance indicators). Built Power BI dashboards and automated statistical computations.',
    'exp.role3': 'C# / SQL Developer',
    'exp.company3': 'Crédit Agricole — Limoges',
    'exp.desc3': 'Implementation of encryption and security measures for sensitive banking data. Database management and structuring.',
    'exp.role4': 'C++ Developer',
    'exp.company4': 'Hôpital des Armées Laveran — Marseille',
    'exp.desc4': 'Development of a secure application for a clean station, ensuring data confidentiality in a military medical environment.',
    // GitHub
    'github.title': 'GitHub Activity',
    'github.repos': 'Public Repos',
    'github.stars': 'Stars Earned',
    'github.forks': 'Forks',
    // Contact
    'contact.title': 'Get in Touch',
    'contact.tagline': "Let's build something amazing together.",
    'contact.name': 'Your Name',
    'contact.email': 'Your Email',
    'contact.message': 'Your Message',
    'contact.send': 'Send Message',
    'contact.sent': 'Sent!',
    'footer.text': 'Designed & built with passion.',
    // Validation
    'validation.nameRequired': 'Please enter your name.',
    'validation.emailRequired': 'Please enter your email.',
    'validation.emailInvalid': 'Please enter a valid email.',
    'validation.messageRequired': 'Please enter a message.',
    'validation.messageShort': 'Message must be at least 10 characters.',
    // Shortcuts
    'shortcuts.title': 'Keyboard Shortcuts',
    'shortcuts.navigation': 'Navigation',
    'shortcuts.about': 'About',
    'shortcuts.pipeline': 'What I Do',
    'shortcuts.skills': 'Skills',
    'shortcuts.projects': 'Projects',
    'shortcuts.experience': 'Experience',
    'shortcuts.actions': 'Actions',
    'shortcuts.theme': 'Toggle theme',
    'shortcuts.lang': 'Toggle language',
    'shortcuts.help': 'This help',
    'shortcuts.close': 'Close modal',
  },
  fr: {
    'loader.text': 'Chargement...',
    'nav.about': 'À propos',
    'nav.skills': 'Compétences',
    'nav.projects': 'Projets',
    'nav.experience': 'Expérience',
    'nav.contact': 'Contact',
    'hero.badge': 'En poste — Ouvert aux opportunités',
    'hero.greeting': 'Bonjour, je suis',
    'hero.scroll': 'Défilez pour explorer',
    'terminal.welcome': 'Commandes disponibles :',
    'about.title': 'À propos',
    'about.text': "<strong>Ingénieur Data & IA</strong> avec une expérience terrain dans <strong>4 secteurs</strong> — analytics sportif, sécurité bancaire, santé militaire et tourisme digital. Actuellement en <strong>Mastère Big Data & IA</strong> à Sup de Vinci, je construis des <strong>pipelines de données</strong> et des <strong>solutions ML</strong> chez My Destination (Bordeaux).",
    'about.stat1': 'Années en tech',
    'about.stat2': 'Projets livrés',
    'about.stat3': 'Diplômes',
    'about.stat4': 'Secteurs',
    'about.cv': 'Télécharger le CV',
    'pipeline.title': 'Ce que je fais',
    'pipeline.s1': 'Données brutes',
    'pipeline.s2': 'Ingestion',
    'pipeline.s3': 'Transformation',
    'pipeline.s4': 'Modèle ML',
    'pipeline.s5': 'Insights',
    'pipeline.s6': 'Dashboard',
    'skills.title': 'Compétences & Expertise',
    'skills.cat1': 'Data Engineering',
    'skills.cat2': 'Machine Learning / IA',
    'skills.cat3': 'LLM & IA Générative',
    'skills.cat4': 'DevOps & Cloud',
    'skills.cat6': 'Ingénierie Logicielle',
    'projects.title': 'Projets phares',
    'projects.all': 'Tous',
    'projects.fullstack': 'Full Stack',
    'projects.pro': 'Professionnel',
    'projects.caseStudy': 'Étude de cas',
    'projects.soon': 'Bientôt',
    'projects.proprietary': 'Propriétaire',
    'projects.currentSite': 'Site actuel',
    'projects.investai.desc': "Plateforme d'investissement multi-actifs alimentée par l'IA avec analyses prédictives, suivi de portefeuille en temps réel et reporting automatisé.",
    'projects.budget.desc': "Application de gestion budgétaire personnelle avec suivi des dépenses et analytique par catégorie.",
    'projects.mlai': 'ML / IA',
    'projects.thumalien.desc': "Détection de fake news sur Bluesky avec analyse émotionnelle, classification NLP (XLM-RoBERTa) et suivi Green IT.",
    'projects.aiacode.desc': "Logiciel d'analyse statistique pour des équipes de rugby professionnel — rapports BI automatisés et indicateurs de performance.",
    'projects.positivia.desc': "Outil IA aidant les utilisateurs à générer des posts engageants sur les réseaux sociaux avec suggestions de contenu intelligentes et adaptation du ton.",
    'projects.reporting.desc': "Dashboard analytique client offrant des métriques de performance réseaux sociaux en temps réel, suivi d'engagement et reporting automatisé.",
    'projects.showMore': 'Voir plus',
    'projects.showLess': 'Voir moins',
    'projects.asbad87.desc': "Refonte complète du site web d'un club de badminton — UI moderne, gestion des adhérents et inscription en ligne.",
    'experience.title': 'Expérience',
    'exp.role1': 'Ingénieur Data & IA',
    'exp.company1': 'My Destination — Bordeaux',
    'exp.desc1': "Conception et implémentation de solutions data alimentées par l'IA dans le secteur du tourisme digital. Construction de pipelines de données et déploiement de modèles ML.",
    'exp.role2': 'Développeur Full Stack',
    'exp.company2': 'AIA Sports — Bidart',
    'exp.desc2': "Développement de logiciels statistiques pour des équipes de rugby professionnelles (rapports BI, indicateurs de performance). Création de tableaux de bord Power BI et automatisation de calculs statistiques.",
    'exp.role3': 'Développeur C# / SQL',
    'exp.company3': 'Crédit Agricole — Limoges',
    'exp.desc3': "Mise en place du chiffrement et de la sécurisation des données bancaires sensibles. Gestion et structuration de bases de données.",
    'exp.role4': 'Développeur C++',
    'exp.company4': 'Hôpital des Armées Laveran — Marseille',
    'exp.desc4': "Développement d'une application sécurisée pour station blanche, garantissant la confidentialité des données en milieu médical militaire.",
    'github.title': 'Activité GitHub',
    'github.repos': 'Repos publics',
    'github.stars': 'Étoiles reçues',
    'github.contributions': 'Contributions',
    'contact.title': 'Me contacter',
    'contact.tagline': "Construisons quelque chose d'incroyable ensemble.",
    'contact.name': 'Votre nom',
    'contact.email': 'Votre email',
    'contact.message': 'Votre message',
    'contact.send': 'Envoyer',
    'contact.sent': 'Envoyé !',
    'footer.text': 'Conçu & développé avec passion.',
    'validation.nameRequired': 'Veuillez entrer votre nom.',
    'validation.emailRequired': 'Veuillez entrer votre email.',
    'validation.emailInvalid': 'Veuillez entrer un email valide.',
    'validation.messageRequired': 'Veuillez entrer un message.',
    'validation.messageShort': 'Le message doit contenir au moins 10 caractères.',
    // Shortcuts
    'shortcuts.title': 'Raccourcis clavier',
    'shortcuts.navigation': 'Navigation',
    'shortcuts.about': 'À propos',
    'shortcuts.pipeline': 'Ce que je fais',
    'shortcuts.skills': 'Compétences',
    'shortcuts.projects': 'Projets',
    'shortcuts.experience': 'Expérience',
    'shortcuts.actions': 'Actions',
    'shortcuts.theme': 'Changer le thème',
    'shortcuts.lang': 'Changer la langue',
    'shortcuts.help': 'Cette aide',
    'shortcuts.close': 'Fermer la modale',
  }
};

// Terminal commands content (bilingual)
const terminalCommands = {
  en: {
    help: [
      { text: 'Available commands:', cls: 'highlight' },
      { text: '  help        — Show this help', cls: '' },
      { text: '  about       — Who am I?', cls: '' },
      { text: '  skills      — My tech stack', cls: '' },
      { text: '  projects    — Featured projects', cls: '' },
      { text: '  experience  — Career path', cls: '' },
      { text: '  contact     — How to reach me', cls: '' },
      { text: '  clear       — Clear terminal', cls: '' },
      { text: '  sudo hire-me — ???', cls: 'info' },
    ],
    about: [
      { text: '> Loann — Data & AI Engineer', cls: 'highlight' },
      { text: '  Passionate about data solutions & AI.', cls: '' },
      { text: '  Python | ML | Data Engineering | Full-Stack', cls: 'info' },
      { text: '  Mastère Big Data & IA @ Sup de Vinci', cls: 'success' },
    ],
    skills: [
      { text: '> Tech Stack:', cls: 'highlight' },
      { text: '  Languages   : Python, C/C++, C#, SQL, JS', cls: '' },
      { text: '  Data        : Pandas, NumPy, scikit-learn, Power BI', cls: '' },
      { text: '  ML/AI       : PyTorch, LangChain, RAG, ChromaDB', cls: '' },
      { text: '  Frameworks  : Flask, Node.js, Angular, FastAPI', cls: '' },
      { text: '  DevOps      : Docker, Git, Linux, CI/CD', cls: '' },
      { text: '  Web         : HTML/CSS/JS, React, Symfony', cls: '' },
    ],
    projects: [
      { text: '> Featured Projects:', cls: 'highlight' },
      { text: '  [1] InvestAI — AI-powered investment platform', cls: 'info' },
      { text: '      Python, FastAPI, React, Docker, XGBoost', cls: '' },
      { text: '  [2] Budget App — Personal finance tracker', cls: 'info' },
      { text: '      Python, React, Docker', cls: '' },
      { text: '  [3] RAG Knowledge Base — Coming soon...', cls: '' },
    ],
    experience: [
      { text: '> Career Path:', cls: 'highlight' },
      { text: '  2025–Now    Data & AI Engineer — My Destination', cls: 'success' },
      { text: '  2022–2023   Full Stack Developer — AIA Sports', cls: '' },
      { text: '  2022        C# / SQL Developer — Crédit Agricole', cls: '' },
      { text: '  2021        C++ Developer — Hôpital des Armées', cls: '' },
    ],
    contact: [
      { text: '> Get in touch:', cls: 'highlight' },
      { text: '  Email   : loann.bourdier@yahoo.fr', cls: 'info' },
      { text: '  GitHub  : github.com/Loannb8733', cls: '' },
      { text: '  LinkedIn: linkedin.com/in/loann-bourdier', cls: '' },
    ],
    'sudo hire-me': [
      { text: '', cls: '' },
      { text: '  ██╗  ██╗██╗██████╗ ███████╗██████╗ ', cls: 'success' },
      { text: '  ██║  ██║██║██╔══██╗██╔════╝██╔══██╗', cls: 'success' },
      { text: '  ███████║██║██████╔╝█████╗  ██║  ██║', cls: 'success' },
      { text: '  ██╔══██║██║██╔══██╗██╔══╝  ██║  ██║', cls: 'success' },
      { text: '  ██║  ██║██║██║  ██║███████╗██████╔╝', cls: 'success' },
      { text: '  ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝╚══════╝╚═════╝ ', cls: 'success' },
      { text: '', cls: '' },
      { text: '  Access granted! You have excellent taste.', cls: 'highlight' },
      { text: '  Let\'s talk → loann.bourdier@yahoo.fr', cls: 'info' },
    ],
  },
  fr: {
    help: [
      { text: 'Commandes disponibles :', cls: 'highlight' },
      { text: '  help        — Afficher cette aide', cls: '' },
      { text: '  about       — Qui suis-je ?', cls: '' },
      { text: '  skills      — Mon stack technique', cls: '' },
      { text: '  projects    — Projets phares', cls: '' },
      { text: '  experience  — Parcours', cls: '' },
      { text: '  contact     — Me contacter', cls: '' },
      { text: '  clear       — Effacer le terminal', cls: '' },
      { text: '  sudo hire-me — ???', cls: 'info' },
    ],
    about: [
      { text: '> Loann — Ingénieur Data & IA', cls: 'highlight' },
      { text: '  Passionné par les solutions data & IA.', cls: '' },
      { text: '  Python | ML | Data Engineering | Full-Stack', cls: 'info' },
      { text: '  Mastère Big Data & IA @ Sup de Vinci', cls: 'success' },
    ],
    skills: [
      { text: '> Stack technique :', cls: 'highlight' },
      { text: '  Langages    : Python, C/C++, C#, SQL, JS', cls: '' },
      { text: '  Data        : Pandas, NumPy, scikit-learn, Power BI', cls: '' },
      { text: '  ML/IA       : PyTorch, LangChain, RAG, ChromaDB', cls: '' },
      { text: '  Frameworks  : Flask, Node.js, Angular, FastAPI', cls: '' },
      { text: '  DevOps      : Docker, Git, Linux, CI/CD', cls: '' },
      { text: '  Web         : HTML/CSS/JS, React, Symfony', cls: '' },
    ],
    projects: [
      { text: '> Projets phares :', cls: 'highlight' },
      { text: "  [1] InvestAI — Plateforme d'investissement IA", cls: 'info' },
      { text: '      Python, FastAPI, React, Docker, XGBoost', cls: '' },
      { text: '  [2] Budget App — Gestion financière personnelle', cls: 'info' },
      { text: '      Python, React, Docker', cls: '' },
      { text: '  [3] RAG Knowledge Base — Bientôt...', cls: '' },
    ],
    experience: [
      { text: '> Parcours :', cls: 'highlight' },
      { text: '  2025–Auj.   Ingénieur Data & IA — My Destination', cls: 'success' },
      { text: '  2022–2023   Développeur Full Stack — AIA Sports', cls: '' },
      { text: '  2022        Développeur C# / SQL — Crédit Agricole', cls: '' },
      { text: '  2021        Développeur C++ — Hôpital des Armées', cls: '' },
    ],
    contact: [
      { text: '> Me contacter :', cls: 'highlight' },
      { text: '  Email   : loann.bourdier@yahoo.fr', cls: 'info' },
      { text: '  GitHub  : github.com/Loannb8733', cls: '' },
      { text: '  LinkedIn: linkedin.com/in/loann-bourdier', cls: '' },
    ],
    'sudo hire-me': [
      { text: '', cls: '' },
      { text: '  ██╗  ██╗██╗██████╗ ███████╗██████╗ ', cls: 'success' },
      { text: '  ██║  ██║██║██╔══██╗██╔════╝██╔══██╗', cls: 'success' },
      { text: '  ███████║██║██████╔╝█████╗  ██║  ██║', cls: 'success' },
      { text: '  ██╔══██║██║██╔══██╗██╔══╝  ██║  ██║', cls: 'success' },
      { text: '  ██║  ██║██║██║  ██║███████╗██████╔╝', cls: 'success' },
      { text: '  ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝╚══════╝╚═════╝ ', cls: 'success' },
      { text: '', cls: '' },
      { text: '  Accès accordé ! Vous avez un goût excellent.', cls: 'highlight' },
      { text: '  Discutons → loann.bourdier@yahoo.fr', cls: 'info' },
    ],
  }
};

// Case study content
const caseStudies = {
  investai: {
    title: 'InvestAI',
    challenge: {
      en: 'Centralizing multi-asset investment tracking with predictive analytics, real-time data, and automated reporting — all in a unified platform.',
      fr: "Centraliser le suivi d'investissements multi-actifs avec des analyses prédictives, des données temps réel et du reporting automatisé — le tout dans une plateforme unifiée."
    },
    approach: {
      en: 'Built a full-stack application with a FastAPI backend handling ML predictions (XGBoost, Prophet), async task processing (Celery/Redis), and a React/TypeScript frontend with real-time portfolio dashboards.',
      fr: "Construction d'une application full-stack avec un backend FastAPI gérant les prédictions ML (XGBoost, Prophet), le traitement asynchrone (Celery/Redis), et un frontend React/TypeScript avec des dashboards de portefeuille temps réel."
    },
    techStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'XGBoost', 'Prophet', 'TimescaleDB', 'Redis', 'Celery'],
    metrics: [
      { label: 'Prediction Accuracy', value: '87%' },
      { label: 'API Response', value: '<200ms' },
      { label: 'Data Sources', value: '5+' },
    ]
  },
  budget: {
    title: 'Budget App',
    challenge: {
      en: 'Creating an intuitive personal budget management tool that provides clear visibility into spending patterns and helps users achieve financial goals.',
      fr: "Créer un outil intuitif de gestion budgétaire personnelle offrant une visibilité claire sur les habitudes de dépenses et aidant les utilisateurs à atteindre leurs objectifs financiers."
    },
    approach: {
      en: 'Developed a clean full-stack app with category-based expense tracking, interactive charts, and goal progress visualization. Focused on simplicity and daily usability.',
      fr: "Développement d'une application full-stack épurée avec suivi des dépenses par catégorie, graphiques interactifs et visualisation de la progression des objectifs. Focus sur la simplicité et l'usage quotidien."
    },
    techStack: ['Python', 'React', 'Docker', 'PostgreSQL'],
    metrics: [
      { label: 'Categories', value: '12+' },
      { label: 'Charts', value: '5 types' },
      { label: 'Export', value: 'CSV/PDF' },
    ]
  },
  thumalien: {
    title: 'Thumalien',
    challenge: {
      en: 'Detecting fake news on the Bluesky social network in real-time using NLP, with emotional analysis and environmental impact tracking (Green IT).',
      fr: "Détecter les fake news sur le réseau social Bluesky en temps réel avec du NLP, analyse émotionnelle et suivi de l'impact environnemental (Green IT)."
    },
    approach: {
      en: 'Built an end-to-end pipeline: Bluesky API collection, text preprocessing with embeddings (all-MiniLM-L6-v2), fine-tuned XLM-RoBERTa classification (80.1% accuracy, 84.1% F1), 7-label emotion analysis, and a 6-tab Streamlit dashboard. All tracked with CodeCarbon for energy monitoring.',
      fr: "Pipeline bout-en-bout : collecte API Bluesky, prétraitement avec embeddings (all-MiniLM-L6-v2), classification XLM-RoBERTa fine-tunée (80.1% accuracy, 84.1% F1), analyse émotionnelle 7 labels, et dashboard Streamlit 6 onglets. Suivi énergie avec CodeCarbon."
    },
    techStack: ['Python', 'XLM-RoBERTa', 'PostgreSQL', 'pgvector', 'Streamlit', 'Docker', 'CodeCarbon'],
    metrics: [
      { label: 'F1 Score', value: '84.1%' },
      { label: 'Recall', value: '95.2%' },
      { label: 'Tests', value: '21' },
    ]
  },
  positivia: {
    title: 'PositivIA',
    challenge: {
      en: 'Enabling users to quickly create high-quality, engaging social media content using AI — with smart tone adaptation and platform-specific optimization.',
      fr: "Permettre aux utilisateurs de créer rapidement du contenu de qualité pour les réseaux sociaux grâce à l'IA — avec adaptation intelligente du ton et optimisation par plateforme."
    },
    approach: {
      en: 'Developed an AI-powered content generation engine leveraging LLMs for natural language generation, with customizable tone, style presets, and multi-platform formatting.',
      fr: "Développement d'un moteur de génération de contenu alimenté par l'IA exploitant des LLMs pour la génération de langage naturel, avec ton personnalisable, presets de style et formatage multi-plateforme."
    },
    techStack: ['Python', 'LLM', 'NLP', 'API', 'Docker'],
    metrics: [
      { label: 'Platforms', value: 'Multi' },
      { label: 'Generation', value: 'Real-time' },
      { label: 'Status', value: 'In progress' },
    ]
  },
  reporting: {
    title: 'Reporting Dashboard',
    challenge: {
      en: 'Providing clients with a clear, real-time view of their social media performance across multiple platforms — engagement, reach, and growth analytics.',
      fr: "Offrir aux clients une vision claire et en temps réel de la performance de leurs réseaux sociaux sur plusieurs plateformes — engagement, portée et analytique de croissance."
    },
    approach: {
      en: 'Built a client-facing analytics dashboard aggregating data from multiple social media APIs, with interactive charts, KPI tracking, and automated report generation.',
      fr: "Construction d'un dashboard analytique client agrégeant les données de plusieurs APIs réseaux sociaux, avec graphiques interactifs, suivi de KPIs et génération automatisée de rapports."
    },
    techStack: ['Python', 'Data Viz', 'API', 'Analytics', 'Docker'],
    metrics: [
      { label: 'Data Sources', value: 'Multi' },
      { label: 'Updates', value: 'Real-time' },
      { label: 'Status', value: 'In progress' },
    ]
  },
  aiacode: {
    title: 'AIA Code',
    challenge: {
      en: 'Building a statistical analysis tool for professional rugby coaching staff to automate performance tracking, generate BI reports, and provide actionable game insights.',
      fr: "Concevoir un outil d'analyse statistique pour le staff technique de rugby professionnel afin d'automatiser le suivi de performance, générer des rapports BI et fournir des insights exploitables."
    },
    approach: {
      en: 'Developed a full-stack application with automated statistical computations, Power BI dashboard integration, and custom performance indicators tailored for professional rugby teams.',
      fr: "Développement d'une application full-stack avec calculs statistiques automatisés, intégration de dashboards Power BI et indicateurs de performance sur mesure pour des équipes de rugby professionnel."
    },
    techStack: ['Python', 'Flask', 'SQL', 'Power BI', 'Statistics'],
    metrics: [
      { label: 'Duration', value: '1 year' },
      { label: 'Users', value: 'Pro teams' },
      { label: 'Reports', value: 'Automated' },
    ]
  }
};

// ==========================================
// STATE
// ==========================================
let currentLang = localStorage.getItem('lang') || (navigator.language.startsWith('fr') ? 'fr' : 'en');
let currentTheme = localStorage.getItem('theme') || 'dark';
// ==========================================
// DOM READY
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  initLanguage();
  initProWorld();
  initCustomCursor();
  initEasterEggs();
  initKeyboardShortcuts();
  initStatusBadge();
  printConsoleMessage();
});

// ==========================================
// LOADER
// ==========================================
function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loaded');
      setTimeout(() => { loader.style.display = 'none'; }, 600);
    }, 800);
  });
}

// ==========================================
// THEME
// ==========================================
function initTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');

  if (!localStorage.getItem('theme')) {
    currentTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  applyTheme(currentTheme);

  if (btn) {
    btn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(currentTheme);
      localStorage.setItem('theme', currentTheme);
    });
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (sunIcon) sunIcon.style.display = theme === 'dark' ? 'none' : 'block';
    if (moonIcon) moonIcon.style.display = theme === 'dark' ? 'block' : 'none';
  }
}

// ==========================================
// LANGUAGE
// ==========================================
function initLanguage() {
  const btn = document.getElementById('lang-toggle');

  applyLanguage(currentLang);

  function toggle() {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    applyLanguage(currentLang);
    localStorage.setItem('lang', currentLang);
  }

  if (btn) btn.addEventListener('click', toggle);
}

function applyLanguage(lang) {
  // Update all toggle buttons
  document.querySelectorAll('.navbar__lang-btn').forEach(b => b.textContent = lang.toUpperCase());
  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  document.documentElement.lang = lang;
}

// Track initialization
let proInitialized = false;

function initProWorld() {
  if (proInitialized) return;
  proInitialized = true;

  initNavbar();
  initNeuralCanvas();
  initTerminal();
  initScrollReveal();
  initSkillBars();
  initRadarChart();
  initProjectFilters();
  initTiltEffect();
  initCaseStudy();
  initDataPipeline();
  initContributionGraph();
  initCounters();
  initGitHubStats();
  initContactForm();
}


// ==========================================
// NAVBAR (PRO)
// ==========================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const overlay = document.getElementById('mobile-overlay');
  const links = document.querySelectorAll('#world-pro .navbar__link');

  const onScroll = () => {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  hamburger.addEventListener('click', () => {
    navbar.classList.toggle('navbar--open');
    document.body.style.overflow = navbar.classList.contains('navbar--open') ? 'hidden' : '';
  });

  overlay.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('navbar--open');
      document.body.style.overflow = '';
    });
  });

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Scroll spy
  const sections = document.querySelectorAll('#world-pro section[id]');
  const navLinks = document.querySelectorAll('#nav-links .navbar__link');
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('data-section') === id);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });
  sections.forEach(section => spyObserver.observe(section));

  // Logo click → back to landing
  const logo = document.getElementById('logo-home');
  if (logo) {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}


// ==========================================
// NEURAL NETWORK CANVAS (PRO HERO)
// ==========================================
function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const mouse = { x: null, y: null, radius: 150 };
  let particles = [];
  let isVisible = true;

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    createParticles();
  }

  function createParticles() {
    const count = window.innerWidth < 768 ? 35 : window.innerWidth < 1024 ? 55 : 75;
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.5,
        isHub: Math.random() > 0.85,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }
  }

  function animate(time) {
    if (!isVisible) { requestAnimationFrame(animate); return; }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const style = getComputedStyle(document.documentElement);
    const particleColor = style.getPropertyValue('--particle-color').trim();
    const connectionColor = style.getPropertyValue('--connection-color').trim();
    const nodeGlow = style.getPropertyValue('--node-glow').trim();
    const connectionDist = 140;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      if (mouse.x !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < mouse.radius * mouse.radius) {
          const dist = Math.sqrt(distSq);
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 2;
          p.y += (dy / dist) * force * 2;
        }
      }

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < connectionDist * connectionDist) {
          const dist = Math.sqrt(distSq);
          const alpha = 1 - dist / connectionDist;
          ctx.strokeStyle = connectionColor.replace('0.15', (alpha * 0.2).toFixed(2));
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      const pulse = Math.sin((time || 0) * 0.002 + p.pulsePhase) * 0.3 + 0.7;
      const r = p.isHub ? p.radius * 2.5 : p.radius;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * pulse, 0, Math.PI * 2);
      ctx.fillStyle = p.isHub ? nodeGlow : particleColor;
      if (p.isHub) { ctx.shadowBlur = 12; ctx.shadowColor = nodeGlow; }
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    requestAnimationFrame(animate);
  }

  canvas.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  canvas.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

  const heroSection = document.getElementById('hero');
  const canvasObserver = new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting; }, { threshold: 0 });
  canvasObserver.observe(heroSection);

  window.addEventListener('resize', resize);
  resize();
  animate();
}


// ==========================================
// TERMINAL
// ==========================================
function initTerminal() {
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  if (!input || !output) return;

  let autoPlayTimer;

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      clearTimeout(autoPlayTimer);
      const cmd = input.value.trim().toLowerCase();
      input.value = '';
      processCommand(cmd);
    }
  });

  // Clickable command chips
  document.querySelectorAll('.terminal__chip').forEach(chip => {
    chip.addEventListener('click', () => {
      clearTimeout(autoPlayTimer);
      const cmd = chip.dataset.cmd;
      processCommand(cmd);
    });
  });

  // Focus terminal on click
  document.getElementById('terminal').addEventListener('click', (e) => {
    if (!e.target.closest('.terminal__chip')) input.focus();
  });

  // Auto-demo after 4s
  autoPlayTimer = setTimeout(() => {
    autoType('about');
  }, 4000);

  function processCommand(cmd) {
    // Show typed command
    addLine('$ ' + cmd, 'command');

    if (cmd === 'clear') {
      output.innerHTML = '';
      return;
    }

    const commands = terminalCommands[currentLang] || terminalCommands.en;
    const result = commands[cmd];

    if (result) {
      typeLines(result);
    } else if (cmd) {
      addLine(`Command not found: ${cmd}. Type 'help' for available commands.`, 'error');
    }
  }

  function addLine(text, cls) {
    const line = document.createElement('div');
    line.className = 'terminal__line';
    const span = document.createElement('span');
    span.className = 'terminal__text font-mono' + (cls ? ' terminal__text--' + cls : '');
    span.textContent = text;
    line.appendChild(span);
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  function typeLines(lines, index = 0) {
    if (index >= lines.length) return;
    const { text, cls } = lines[index];
    addLine(text, cls);
    setTimeout(() => typeLines(lines, index + 1), 40);
  }

  function autoType(cmd) {
    let i = 0;
    input.value = '';
    const interval = setInterval(() => {
      input.value += cmd[i];
      i++;
      if (i >= cmd.length) {
        clearInterval(interval);
        setTimeout(() => {
          input.value = '';
          processCommand(cmd);
        }, 300);
      }
    }, 80);
  }
}

// ==========================================
// DATA PIPELINE
// ==========================================
function initDataPipeline() {
  const track = document.getElementById('pipeline-track');
  if (!track) return;

  const cards = track.querySelectorAll('.pipeline__card');

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      let delay = 0;
      cards.forEach(card => {
        setTimeout(() => card.classList.add('pipeline__card--active'), delay);
        delay += 150;
      });
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });

  observer.observe(track);
}

// ==========================================
// CASE STUDY MODAL
// ==========================================
function initCaseStudy() {
  const modal = document.getElementById('case-study-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  if (!modal || !modalBody) return;

  // Bind case study buttons
  document.querySelectorAll('.project-card__case-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('[data-case-study]');
      if (card) openCaseStudy(card.dataset.caseStudy);
    });
  });

  modalClose.addEventListener('click', closeCaseStudy);
  modalBackdrop.addEventListener('click', closeCaseStudy);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display !== 'none') closeCaseStudy();
  });

  function openCaseStudy(id) {
    const study = caseStudies[id];
    if (!study) return;

    const lang = currentLang;
    modalBody.innerHTML = `
      <h2 class="modal__title">${study.title}</h2>
      <div class="modal__section">
        <h3 class="modal__section-title">Challenge</h3>
        <p>${study.challenge[lang] || study.challenge.en}</p>
      </div>
      <div class="modal__section">
        <h3 class="modal__section-title">${lang === 'fr' ? 'Approche' : 'Approach'}</h3>
        <p>${study.approach[lang] || study.approach.en}</p>
      </div>
      <div class="modal__section">
        <h3 class="modal__section-title">Tech Stack</h3>
        <div class="modal__tech-stack">
          ${study.techStack.map(t => `<span class="tag tag--blue">${t}</span>`).join('')}
        </div>
      </div>
      <div class="modal__section">
        <h3 class="modal__section-title">${lang === 'fr' ? 'Résultats' : 'Results'}</h3>
        <div class="modal__metrics">
          ${study.metrics.map(m => `<div class="modal__metric"><span class="modal__metric-value">${m.value}</span> ${m.label}</div>`).join('')}
        </div>
      </div>
    `;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeCaseStudy() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}


// ==========================================
// SCROLL REVEAL
// ==========================================
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-fade, .reveal-stagger');
  if (els.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

// ==========================================
// SKILL BARS
// ==========================================
function initSkillBars() {
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-category__bar-fill');
        fills.forEach((fill, i) => {
          setTimeout(() => { fill.style.width = fill.dataset.width + '%'; }, i * 150);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(skillsSection);
}

// ==========================================
// RADAR CHART
// ==========================================
function initRadarChart() {
  const canvas = document.getElementById('radar-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const data = [
    { label: 'Data Eng', value: 0.75 },
    { label: 'ML / AI', value: 0.55 },
    { label: 'LLM', value: 0.60 },
    { label: 'DevOps', value: 0.40 },
    { label: 'Software', value: 0.85 },
  ];

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const maxRadius = Math.min(centerX, centerY) * 0.7;
  let progress = 0;
  let animating = false;

  function drawChart(prog) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const style = getComputedStyle(document.documentElement);
    const borderColor = style.getPropertyValue('--border-primary').trim();
    const accentBlue = style.getPropertyValue('--accent-blue').trim();
    const textColor = style.getPropertyValue('--text-secondary').trim();
    const sides = data.length;
    const angleStep = (Math.PI * 2) / sides;

    for (let level = 1; level <= 5; level++) {
      const r = (maxRadius / 5) * level;
      ctx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    for (let i = 0; i < sides; i++) {
      const angle = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + Math.cos(angle) * maxRadius, centerY + Math.sin(angle) * maxRadius);
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    ctx.beginPath();
    for (let i = 0; i <= sides; i++) {
      const idx = i % sides;
      const angle = idx * angleStep - Math.PI / 2;
      const r = maxRadius * data[idx].value * prog;
      const x = centerX + Math.cos(angle) * r;
      const y = centerY + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = `rgba(88, 166, 255, ${0.12 * prog})`;
    ctx.fill();
    ctx.strokeStyle = accentBlue;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < sides; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const r = maxRadius * data[i].value * prog;
      const x = centerX + Math.cos(angle) * r;
      const y = centerY + Math.sin(angle) * r;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = accentBlue;
      ctx.shadowBlur = 8;
      ctx.shadowColor = accentBlue;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    ctx.font = '12px Inter, sans-serif';
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < sides; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const labelR = maxRadius + 28;
      ctx.fillText(data[i].label, centerX + Math.cos(angle) * labelR, centerY + Math.sin(angle) * labelR);
    }
  }

  function animateChart() {
    if (progress >= 1) { drawChart(1); return; }
    progress += 0.02;
    drawChart(1 - Math.pow(1 - Math.min(progress, 1), 3));
    requestAnimationFrame(animateChart);
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !animating) {
      animating = true;
      animateChart();
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.3 });
  observer.observe(canvas);

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', () => setTimeout(() => drawChart(Math.min(progress, 1)), 50));
}

// ==========================================
// PROJECT FILTERS
// ==========================================
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');
      cards.forEach(card => {
        card.classList.toggle('project-card--hidden', filter !== 'all' && card.dataset.category !== filter);
      });
    });
  });

  // Show more / Show less toggle
  const grid = document.querySelector('.projects__grid');
  const toggleBtn = document.getElementById('projects-toggle');
  if (toggleBtn && grid) {
    toggleBtn.addEventListener('click', () => {
      const expanded = grid.classList.toggle('projects__grid--expanded');
      toggleBtn.setAttribute('data-i18n', expanded ? 'projects.showLess' : 'projects.showMore');
      toggleBtn.textContent = translations[currentLang][expanded ? 'projects.showLess' : 'projects.showMore'];
    });
  }
}

// ==========================================
// 3D TILT EFFECT
// ==========================================
function initTiltEffect() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; card.style.transition = 'transform 0.5s ease'; });
    card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
  });
}

// ==========================================
// GITHUB STATS (live API)
// ==========================================
function initGitHubStats() {
  const username = 'Loannb8733';
  const reposEl = document.querySelector('[data-github="repos"]');
  const starsEl = document.querySelector('[data-github="stars"]');
  const contributionsEl = document.querySelector('[data-github="contributions"]');
  if (!reposEl && !starsEl) return;

  fetch(`https://api.github.com/users/${username}`)
    .then(res => res.json())
    .then(user => {
      if (reposEl && user.public_repos !== undefined) {
        reposEl.dataset.target = user.public_repos;
      }
      return fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
    })
    .then(res => res.json())
    .then(repos => {
      if (!Array.isArray(repos)) return;
      const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      if (starsEl) starsEl.dataset.target = totalStars;
      const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
      if (contributionsEl) contributionsEl.dataset.target = totalForks;
    })
    .catch(() => {});
}

// ==========================================
// CONTRIBUTION GRAPH
// ==========================================
function initContributionGraph() {
  const container = document.getElementById('contribution-graph');
  if (!container) return;
  let cellIndex = 0;
  for (let w = 0; w < 52; w++) {
    const col = document.createElement('div');
    col.className = 'contribution-graph__col';
    for (let d = 0; d < 7; d++) {
      const cell = document.createElement('div');
      cell.className = 'contribution-graph__cell';
      const rand = Math.random();
      let level = rand < 0.35 ? 0 : rand < 0.6 ? 1 : rand < 0.8 ? 2 : rand < 0.93 ? 3 : 4;
      cell.dataset.level = level;
      cell.style.animationDelay = `${cellIndex * 3}ms`;
      col.appendChild(cell);
      cellIndex++;
    }
    container.appendChild(col);
  }
}

// ==========================================
// ANIMATED COUNTERS
// ==========================================
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (counters.length === 0) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.dataset.counted) return;
        el.dataset.counted = 'true';
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const startTime = performance.now();
        function update(now) {
          const prog = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - prog, 4);
          el.textContent = Math.floor(eased * target);
          if (prog < 1) requestAnimationFrame(update);
          else el.textContent = target;
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// ==========================================
// CONTACT FORM
// ==========================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const submitBtn = form.querySelector('button[type="submit"]');

  nameInput.addEventListener('blur', () => validateField('name'));
  emailInput.addEventListener('blur', () => validateField('email'));
  messageInput.addEventListener('blur', () => validateField('message'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isValid = validateField('name') & validateField('email') & validateField('message');
    if (!isValid) return;
    submitBtn.classList.add('btn--loading');

    const formData = new FormData(form);
    fetch('https://formspree.io/f/xaqdobqz', {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
    .then(res => {
      submitBtn.classList.remove('btn--loading');
      if (res.ok) {
        submitBtn.classList.add('btn--success');
        form.reset();
        setTimeout(() => submitBtn.classList.remove('btn--success'), 3000);
      } else {
        submitBtn.classList.add('btn--error');
        setTimeout(() => submitBtn.classList.remove('btn--error'), 3000);
      }
    })
    .catch(() => {
      submitBtn.classList.remove('btn--loading');
      submitBtn.classList.add('btn--error');
      setTimeout(() => submitBtn.classList.remove('btn--error'), 3000);
    });
  });

  function validateField(fieldName) {
    const dict = translations[currentLang];
    const errorEl = document.getElementById(`${fieldName}-error`);
    let isValid = true;
    let message = '';
    switch (fieldName) {
      case 'name':
        if (!nameInput.value.trim()) { message = dict['validation.nameRequired']; isValid = false; }
        break;
      case 'email':
        if (!emailInput.value.trim()) { message = dict['validation.emailRequired']; isValid = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) { message = dict['validation.emailInvalid']; isValid = false; }
        break;
      case 'message':
        if (!messageInput.value.trim()) { message = dict['validation.messageRequired']; isValid = false; }
        else if (messageInput.value.trim().length < 10) { message = dict['validation.messageShort']; isValid = false; }
        break;
    }
    errorEl.textContent = message;
    return isValid;
  }
}

// ==========================================
// CUSTOM CURSOR
// ==========================================
function initCustomCursor() {
  if (window.matchMedia('(hover: none)').matches) return;
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  let cursorX = 0, cursorY = 0, followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    cursor.style.transform = `translate3d(${cursorX - 4}px, ${cursorY - 4}px, 0)`;
  });

  function animateFollower() {
    followerX += (cursorX - followerX) * 0.12;
    followerY += (cursorY - followerY) * 0.12;
    follower.style.transform = `translate3d(${followerX - 16}px, ${followerY - 16}px, 0)`;
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect — use event delegation for dynamic elements
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, input, textarea, [data-tilt], .filter-btn')) {
      document.body.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, input, textarea, [data-tilt], .filter-btn')) {
      document.body.classList.remove('cursor-hover');
    }
  });
}

// ==========================================
// STATUS BADGE
// ==========================================
function initStatusBadge() {
  const badge = document.getElementById('status-badge');
  const textEl = document.getElementById('status-text');
  if (!badge || !textEl) return;

  const statusTranslations = {
    available: { en: 'Available for opportunities', fr: 'Disponible pour de nouvelles opportunités' },
    'on-mission': { en: 'Currently on a mission', fr: 'Actuellement en mission' },
    freelance: { en: 'Open to freelance', fr: 'Ouvert au freelance' }
  };

  fetch('status.json')
    .then(r => r.json())
    .then(data => {
      const status = data.status || 'available';
      badge.dataset.status = status;
      const texts = data.message || statusTranslations[status] || statusTranslations.available;
      textEl.textContent = texts[currentLang] || texts.en;
      // Override i18n for dynamic status
      translations.en['hero.badge'] = texts.en;
      translations.fr['hero.badge'] = texts.fr;
    })
    .catch(() => {}); // fallback to static HTML
}

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================
function initKeyboardShortcuts() {
  const sections = ['about', 'pipeline', 'skills', 'projects', 'experience', 'github', 'contact'];

  document.addEventListener('keydown', (e) => {
    // Ignore when typing in inputs
    if (e.target.matches('input, textarea')) return;

    const key = e.key;

    // 1-7: navigate to sections
    const num = parseInt(key);
    if (num >= 1 && num <= 7 && sections[num - 1]) {
      e.preventDefault();
      document.getElementById(sections[num - 1])?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // T: toggle theme
    if (key === 't' || key === 'T') {
      e.preventDefault();
      document.getElementById('theme-toggle')?.click();
      return;
    }

    // L: toggle language
    if (key === 'l' || key === 'L') {
      e.preventDefault();
      document.getElementById('lang-toggle')?.click();
      return;
    }

    // ?: open shortcuts modal
    if (key === '?' || (e.shiftKey && key === '/')) {
      e.preventDefault();
      toggleShortcutsModal();
    }

    // Escape: close shortcuts modal
    if (key === 'Escape') {
      const modal = document.getElementById('shortcuts-modal');
      if (modal && modal.classList.contains('shortcuts-modal--open')) {
        toggleShortcutsModal();
      }
    }
  });

  // Floating ? button
  const helpBtn = document.getElementById('shortcuts-btn');
  if (helpBtn) {
    helpBtn.addEventListener('click', toggleShortcutsModal);
  }
}

function toggleShortcutsModal() {
  const modal = document.getElementById('shortcuts-modal');
  if (!modal) return;
  modal.classList.toggle('shortcuts-modal--open');
}

// ==========================================
// EASTER EGGS
// ==========================================
function initEasterEggs() {
  // Konami code: ↑↑↓↓←→←→BA
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        konamiIndex = 0;
        triggerMatrixRain();
      }
    } else {
      konamiIndex = 0;
    }
  });
}

function triggerMatrixRain() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  canvas.classList.add('matrix-canvas--active');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const fontSize = 14;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = new Array(columns).fill(1);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:,.<>?'.split('');

  let frameCount = 0;

  function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f0';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }

    frameCount++;
    if (frameCount < 180) { // ~3 seconds at 60fps
      requestAnimationFrame(draw);
    } else {
      canvas.classList.remove('matrix-canvas--active');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  draw();
}

// ==========================================
// CONSOLE MESSAGE
// ==========================================
function printConsoleMessage() {
  const style1 = 'color: #58a6ff; font-size: 16px; font-weight: bold;';
  const style2 = 'color: #bc8cff; font-size: 12px;';
  const style3 = 'color: #39d2c0; font-size: 11px;';

  console.log('%c\n  _                            \n | |    ___   __ _ _ __  _ __  \n | |   / _ \\ / _` | \'_ \\| \'_ \\ \n | |__| (_) | (_| | | | | | | |\n |_____\\___/ \\__,_|_| |_|_| |_|\n', style1);
  console.log('%c Hey! You found the console! 🔍', style2);
  console.log('%c Curious minds build the best things.', style3);
  console.log('%c → loann.bourdier@yahoo.fr', style3);
}
