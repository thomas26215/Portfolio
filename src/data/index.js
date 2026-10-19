// ═══════════════════════════════════════════
//  PORTFOLIO DATA — à personnaliser
// ═══════════════════════════════════════════

export const profile = {
  name:     'Thomas Venouil',
  // Phrase de positionnement : hero, titre d'onglet, pied de page
  title:    'Développeur Flutter & Vue.js',
  pitch:    'Je conçois des applications mobiles et web de bout en bout, comme LiftConnect, mon SaaS de musculation en production sur Android et iOS.',
  bio:      "Passionné par le développement mobile et web, je conçois des applications complètes de bout en bout, du backend Firebase jusqu'à l'interface Flutter ou Vue.js.",
  location:       'Grenoble, France',
  locationDetail: 'Ouvert au remote',
  timezone:       'Europe/Paris',   // heure locale affichée sur l'accueil
  email:    't.venouil26@gmail.com',
  github:   'https://github.com/thomas26215',
  linkedin: 'https://linkedin.com/in/thomas-venouil',
  website:  'https://liftconnect.eu',

  // ─── À compléter — un champ vide masque le bloc correspondant ───────────────
  // Les fichiers vont dans public/ ; le chemin s'écrit depuis la racine du site.
  cv:    '',  // ex. '/cv-thomas-venouil.pdf'        → boutons « Télécharger le CV »
  photo: '',  // ex. '/images/thomas-venouil.jpg'    → hero (portrait 4:5, ~800×1000 px)

  // Situation actuelle → badge du hero, carte de la page Contact.
  // ex. { label: 'En poste chez …', detail: 'Grenoble · depuis …' }
  status: { label: '', detail: '' },

  // Ce que je cherche + disponibilité → bandeau final de l'accueil, page Contact.
  // ex. summary: 'Je recherche un CDI de développeur Flutter à partir de …',
  //     items: [{ label: 'CDI', detail: 'Disponible à partir de …', state: 'open' }]  (state : 'open' ou 'soon')
  availability: { summary: '', items: [] },
  // ─────────────────────────────────────────────────────────────────────────────

  education: { label: 'BUT Informatique', school: 'IUT2 Grenoble', period: '2023 – 2026' },
  languages: [
    { label: 'Français', level: 'natif' },
    { label: 'Anglais',  level: 'professionnel (B2)' },
  ],
  // Icônes disponibles : src/core/icons.js
  interests: [
    { icon: 'dumbbell',   label: 'Musculation' },
    { icon: 'gamepad',    label: 'Minecraft · Brawl Stars' },
    { icon: 'music',      label: 'Techno' },
    { icon: 'smartphone', label: 'Dev mobile' },
  ],

  skillCategories: [
    { label: 'Langages',                skills: ['Java', 'Python', 'C / C++', 'C#', 'Dart', 'LaTeX'] },
    { label: 'Mobile & Frontend',       skills: ['Flutter', 'Vue.js', 'HTML5 / CSS3', 'JavaScript', 'Angular'] },
    { label: 'Backend & API',           skills: ['Django', 'FastAPI', 'Symfony', 'Node.js', 'PHP', 'REST API'] },
    { label: 'Bases de données',        skills: ['PostgreSQL', 'Firebase / Firestore', 'SQL', 'NoSQL'] },
    { label: 'Outils & Environnements', skills: ['Git', 'GitLab CI', 'Docker', 'Android Studio', 'IntelliJ', 'VS Code', 'NeoVim', 'Linux'] },
  ],
  stats: [
    { label: 'Projets perso',       value: '6+',  sub: 'dont 1 en production' },
    { label: 'Projets académiques', value: '20+', sub: 'sur 6 semestres' },
    { label: 'Technologies',        value: '12+', sub: 'langages & frameworks' },
    { label: "Années d'expérience", value: '3+',  sub: 'depuis le lycée' },
  ],
}

// Compétences acquises au fil du parcours (page Parcours)
export const skillTimeline = [
  { label: 'Lycée', skills: ['Java', 'Flutter (début)'] },
  { label: 'S1–S2', skills: ['Python', 'SQL', 'HTML/CSS', 'Java OOP'] },
  { label: 'S3–S4', skills: ['Firebase', 'Flutter avancé', 'Réseaux', 'Agile'] },
  { label: 'S5–S6', skills: ['Vue.js', 'GitLab CI', 'ANTLR4', 'Riverpod 3'] },
  { label: 'Stage', skills: ['Vue.js prod', 'Python backend', 'Modbus', 'Figma'] },
]

// ─── PARCOURS ─────────────────────────────────────────────────────────────────
// current: true → badge « En cours » (à retirer une fois la période terminée)

export const parcours = [
  {
    id: 'stage-apix', type: 'stage', icon: 'briefcase',
    title: 'Stage — APIX Analytics',
    org: 'APIX Analytics · Grenoble',
    period: 'Mars – Juin 2026',
    tags: ['vue', 'python', 'stage'],
    desc: "Développement d'un outil Web pour configurer et contrôler des analyseurs de gaz. Backend Python (Django, FastAPI), frontend Vue.js, déploiement GitLab CI + Docker. Navigation à deux niveaux, détection dynamique de colonnes Modbus.",
  },
  {
    id: 's6', type: 'acad', icon: 'graduation',
    title: 'BUT Informatique — S6',
    org: 'IUT2 Grenoble',
    period: 'Janv. – Juin 2026',
    tags: ['acad'],
    desc: "SAÉ avancées : CI/CD GitLab + SonarQube, analyse syntaxique ANTLR4 en Java, application Flutter + SQLite de gestion de projet académique.",
    sem: 'S6',
  },
  {
    id: 's5', type: 'acad', icon: 'graduation',
    title: 'BUT Informatique — S5',
    org: 'IUT2 Grenoble',
    period: 'Sept. – Déc. 2025',
    tags: ['acad'],
    desc: "Riverpod 3 & Flutter avancé, pipeline CI/CD, développement d'applications multi-écrans et refactoring d'architecture.",
    sem: 'S5',
  },
  {
    id: 'stage-araymond', type: 'stage', icon: 'briefcase',
    title: 'Stage — A.Raymond',
    org: 'A.Raymond · Grenoble',
    period: 'Avril – Juillet 2025',
    tags: ['stage'],
    desc: "Rédaction et automatisation de tests de non-régression avec TestComplete (SmartBear) sur les logiciels Raypro. Exploration de la fonctionnalité OCR, restructuration complète de la base de tests, contribution à l'amélioration continue de la qualité logicielle.",
  },
  {
    id: 's4', type: 'acad', icon: 'graduation',
    title: 'BUT Informatique — S4',
    org: 'IUT2 Grenoble',
    period: 'Janv. – Juin 2025',
    tags: ['acad'],
    desc: "Conception de bases de données avancées, développement web fullstack, architectures distribuées et APIs REST.",
    sem: 'S4',
  },
  {
    id: 's3', type: 'acad', icon: 'graduation',
    title: 'BUT Informatique — S3',
    org: 'IUT2 Grenoble',
    period: 'Sept. – Déc. 2024',
    tags: ['acad'],
    desc: "Algorithmique avancée, réseaux, développement d'applications Java et Python, introduction aux systèmes embarqués.",
    sem: 'S3',
  },
  {
    id: 's2', type: 'acad', icon: 'graduation',
    title: 'BUT Informatique — S2',
    org: 'IUT2 Grenoble',
    period: 'Janv. – Juin 2024',
    tags: ['acad'],
    desc: "POO Java, bases de données SQL, développement web HTML/CSS/JS, gestion de projet Agile et travail en équipe.",
    sem: 'S2',
  },
  {
    id: 's1', type: 'acad', icon: 'graduation',
    title: 'BUT Informatique — S1',
    org: 'IUT2 Grenoble',
    period: 'Sept. – Déc. 2023',
    tags: ['acad'],
    desc: "Fondamentaux : algorithmique, introduction à Python et Java, architecture matérielle et logicielle, outils Unix.",
    sem: 'S1',
  },
  {
    id: 'france-ioi', type: 'formation', icon: 'book',
    title: 'France IOI',
    org: 'france-ioi.org',
    period: '2020 – présent',
    tags: ['formation'],
    desc: "Exercices d'algorithmique et de programmation sur la plateforme France IOI.",
  },
  {
    id: 'openclassrooms', type: 'formation', icon: 'book',
    title: 'OpenClassrooms',
    org: 'openclassrooms.com',
    period: '2021 – présent',
    tags: ['formation'],
    desc: "Suivi de cours en ligne sur le développement web, mobile et l'informatique en général.",
  },
  {
    id: 'emplois-saisonniers', type: 'other', icon: 'sprout',
    title: 'Emplois saisonniers',
    org: 'Exploitations agricoles · Drôme',
    period: 'Étés 2021 – 2024',
    tags: [],
    desc: "Ramassage de l'ail et élagage dans plusieurs exploitations agricoles. Chef d'équipe en 2024.",
  },
  {
    id: 'bac', type: 'acad', icon: 'award',
    title: 'Baccalauréat général',
    org: 'Lycée Les Catalins · Montélimar',
    period: '2023',
    tags: ['acad'],
    desc: "Spécialités Mathématiques & NSI (Numérique et Sciences Informatiques). Mention bien.",
  },
  {
    id: 'robotique', type: 'acad', icon: 'bot',
    title: 'Compétition de robotique',
    org: 'Collège M. Duras · Montélimar',
    period: '2019',
    tags: ['acad'],
    desc: "Participation et victoire en compétition de robotique en équipe au collège.",
  },
  {
    id: 'brevet', type: 'acad', icon: 'award',
    title: 'Brevet des collèges',
    org: 'Collège M. Duras · Montélimar',
    period: '2019',
    tags: ['acad'],
    desc: "Diplôme national du brevet.",
  },
]

// ─── PROJETS ──────────────────────────────────────────────────────────────────
// Champs facultatifs (vides = blocs masqués) :
//   screenshots : [{ src: '/images/projets/liftconnect-1.webp', alt: 'Écran des programmes' }, …]
//                 captures au format portrait, déposées dans public/images/projets/
//   stores      : { appStore: 'https://apps.apple.com/…', playStore: 'https://play.google.com/…' }

export const projects = [
  {
    id: 'liftconnect', icon: 'dumbbell',
    title: 'LiftConnect',
    subtitle: 'SaaS mobile de musculation',
    category: 'perso', status: 'prod', year: '2021 – présent', featured: true, saas: true, semester: null,
    desc: "SaaS Flutter full-stack en production sur Android & iOS. Gestion de programmes, exercices avec substitutions, sessions de groupe partagées en temps réel, statistiques interactives et feed social. Backend Firestore avec 327 exercices et 17 programmes d'entraînement.",
    longDesc: "LiftConnect est mon SaaS phare, développé depuis le lycée (Java) et réécrit entièrement en Flutter. L'application comprend : gestion d'entraînements personnalisés, bibliothèque de 327 exercices avec substitutions intelligentes, sessions de groupe partagées via Firestore en temps réel, statistiques interactives, synchronisation Google Drive, notifications push, et une landing page publique sur liftconnect.eu.",
    tech: ['Flutter', 'Dart', 'Firebase', 'Firestore'],
    link: 'https://liftconnect.eu',
    github: 'https://github.com/thomas26215',
    highlights: [
      { icon: 'users',   label: 'Sessions de groupe partagées en temps réel' },
      { icon: 'shuffle', label: 'Substitutions intelligentes d’exercices' },
      { icon: 'chart',   label: 'Statistiques interactives' },
      { icon: 'cloud',   label: 'Synchronisation Google Drive' },
      { icon: 'bell',    label: 'Notifications push et feed social' },
    ],
    saasStats: [
      { label: 'Exercices', value: '327' },
      { label: 'Programmes', value: '17' },
      { label: 'Plateformes', value: 'iOS + Android' },
      { label: 'En prod depuis', value: '2021' },
    ],
    screenshots: [],
    stores: { appStore: '', playStore: '' },
  },
  {
    id: 'araymond-tests', icon: 'scan-text',
    title: 'Tests d\'intégration — A.Raymond',
    subtitle: 'Stage A.Raymond',
    category: 'stage', status: 'done', year: '2025', featured: false, semester: null,
    desc: "Tests d'intégration d'interfaces avec TestComplete, exploration de la fonctionnalité OCR, et restructuration complète de la base de tests existante.",
    longDesc: "Stage de 12 semaines chez A.Raymond (équipementier automobile mondial). Rédaction et exécution de scripts de tests d'interface automatisés avec TestComplete. Exploration et mise en pratique de la fonctionnalité OCR du logiciel. Restructuration complète de la base de tests existante pour améliorer l'organisation et la maintenabilité.",
    tech: ['TestComplete', 'OCR'],
    link: null, github: null,
  },
  {
    id: 'apix-modbus', icon: 'sliders',
    title: 'Éditeur Modbus — PixlExpert',
    subtitle: 'Stage APIX Analytics',
    category: 'stage', status: 'done', year: '2026', featured: true, semester: null,
    desc: "Outil d'édition de paramètres Modbus intégré à l'interface PixlExpert. Navigation à deux niveaux, détection dynamique de colonnes, soumission HTTP vers backend Python.",
    longDesc: "Projet de stage chez APIX Analytics (fabricant d'analyseurs de gaz CHROMPIX, GREENPIX). Première itération en HTML/JS dark GitHub-style, puis mockups Figma via plugin, et enfin implémentation Vue.js complète avec une interface interactive de type registre Modbus.",
    tech: ['Vue.js', 'Python', 'Modbus', 'Figma'],
    link: null, github: null,
  },
  {
    id: 'score-reader', icon: 'music',
    title: 'Score Reader',
    subtitle: 'Lecteur de partitions musicales',
    category: 'perso', status: 'wip', year: '2025', featured: true, semester: null,
    desc: "App Flutter de lecture de partitions avec format JSON custom (.score), rendu CustomPainter, moteur de playback, gestion de bibliothèque et navigation multi-écrans.",
    longDesc: "Score Reader reprend l'identité visuelle de LiftConnect (fond #080C12, accent cyan #00D9FF). Il intègre un rendu de portée musicale via CustomPainter, un moteur de playback custom, et gère des partitions au format .score (JSON custom). Demo : « La Groupie du Pianiste » de Michel Berger.",
    tech: ['Flutter', 'Dart', 'CustomPainter'],
    link: null, github: null,
  },
  {
    id: 'logicdle', icon: 'lightbulb',
    title: 'LogicDle',
    subtitle: 'Jeu de logique quotidien',
    category: 'perso', status: 'done', year: '2025', featured: true, semester: null,
    desc: "Vue 3 + Pinia, inspiré d'une émission TV française. 5 modes de jeu, thème sombre/clair, livraison ZIP.",
    longDesc: "Application Vue 3 full-stack côté client. 5 modes de jeu différents avec variantes de difficulté, système de thème dark/light persisté, animations CSS. Livré packagé en ZIP pour déploiement statique.",
    tech: ['Vue 3', 'Pinia', 'JavaScript', 'CSS'],
    link: null, github: null,
  },
  {
    id: 'sae-javafx', icon: 'app-window',
    title: 'SAÉ — Logiciel de gestion en équipe',
    subtitle: 'JavaFX · Architecture MVC',
    category: 'acad', status: 'done', year: '2024', featured: false, semester: 'S3',
    desc: "Développement en équipe d'un logiciel de gestion avec JavaFX et FXML, en suivant l'architecture MVC.",
    longDesc: "Projet en équipe de conception et développement d'un logiciel de gestion avec interface graphique JavaFX/FXML. Application de l'architecture MVC pour séparer la logique métier, la vue et le contrôleur.",
    tech: ['Java', 'JavaFX', 'FXML', 'MVC'],
    link: null, github: null,
  },
  {
    id: 'sae-101', icon: 'newspaper',
    title: 'SAÉ 1.01 — Évaluation de dépêches',
    subtitle: 'Programme Java de tri de dépêches',
    category: 'acad', status: 'done', year: '2023', featured: false, semester: 'S1',
    desc: "Développement d'un système Java d'évaluation de dépêches journalistiques par catégorie, avec comparaison et optimisation algorithmique. Rapport en anglais.",
    longDesc: "Création d'un logiciel client d'évaluation de dépêches, suivi d'une analyse comparative des approches algorithmiques pour en améliorer les performances. Projet en binôme : création du programme et rédaction du rapport en anglais, puis optimisation de la vitesse d'exécution. A renforcé les compétences Java et la compréhension de l'analyse de performances algorithmiques.",
    tech: ['Java', 'GitHub', 'Obsidian'],
    link: null, github: null,
  },
  {
    id: 'sae-102', icon: 'terminal',
    title: 'SAÉ 1.02 — Environnement de dev',
    subtitle: 'Installation VM Linux documentée',
    category: 'acad', status: 'done', year: '2023', featured: false, semester: 'S1',
    desc: "Installation et configuration d'un environnement de développement virtualisé sous Linux (Qemu), avec documentation complète et schémas explicatifs.",
    longDesc: "Projet individuel : installation d'un poste de développement sur machine virtuelle Qemu, documentation du processus d'installation, et création de schémas pédagogiques avec Miro. A conduit à installer Linux en autonomie sur la machine personnelle par la suite.",
    tech: ['Qemu', 'Linux', 'LibreOffice', 'Miro'],
    link: null, github: null,
  },
  {
    id: 'sae-104', icon: 'database',
    title: 'SAÉ 1.04 — Base de données Titanic',
    subtitle: 'Conception et requêtes SQL',
    category: 'acad', status: 'done', year: '2023', featured: false, semester: 'S1',
    desc: "Conception et implémentation d'une base de données relationnelle à partir des données du Titanic, avec validation par requêtes SQL.",
    longDesc: "Analyse de sources de données en ligne, établissement des tables à partir de règles de gestion, et validation des données via requêtes SQL. Projet en binôme : mise en place de la BDD et requêtes SQL d'un côté, vérification des données et intégration web de l'autre.",
    tech: ['SQL', 'Notion', 'GitHub'],
    link: null, github: null,
  },
  {
    id: 'sae-105', icon: 'globe',
    title: 'SAÉ 1.05 — Site web IBM',
    subtitle: 'Site HTML/CSS de présentation entreprise',
    category: 'acad', status: 'done', year: '2023', featured: false, semester: 'S1',
    desc: "Création d'un site HTML/CSS présentant IBM à des étudiants stagiaires, avec recueil des besoins client, maquette, et mise en valeur des contributions économiques, technologiques et environnementales.",
    longDesc: "Projet en équipe : recueil des besoins client, conception d'une maquette sur Whimsical, puis développement du site. Rôle de chef de développement avec délégation des tâches. A amélioré la maîtrise de GitHub, du code HTML/CSS et la capacité à analyser une entreprise.",
    tech: ['HTML', 'CSS', 'GitHub', 'Whimsical', 'Notion'],
    link: null, github: null,
  },
  {
    id: 'sae-patrimoine', icon: 'landmark',
    title: 'SAÉ S3 — Préservation du patrimoine',
    subtitle: 'Site interactif sur la Seconde Guerre Mondiale',
    category: 'acad', status: 'done', year: '2024', featured: false, semester: 'S3',
    desc: "Plateforme web de préservation du patrimoine historique (thème WWII) avec des récits à choix multiples permettant aux utilisateurs de construire des histoires personnalisées.",
    longDesc: "Création d'un outil éducatif interactif combinant technologie et histoire. Conception des scénarios et des fonctionnalités interactives en JavaScript. Le projet a renforcé les compétences en développement web, travail en équipe et culture historique.",
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub'],
    link: null, github: null,
  },
  {
    id: 'sae-app-mobile', icon: 'smartphone',
    title: 'SAÉ S3 — Amélioration app mobile & web',
    subtitle: 'Java Android + Symfony + API REST',
    category: 'acad', status: 'done', year: '2024', featured: false, semester: 'S3',
    desc: "Refactoring et amélioration d'une application Android existante, d'un site Symfony et de leur API : nettoyage du code legacy et intégration de nouvelles fonctionnalités.",
    longDesc: "Travail sur du code existant : optimisation du code mobile Android, intégration de nouvelles fonctionnalités, et amélioration du site Symfony et de l'API. Utilisation de Postman pour tester les endpoints. A développé la maîtrise du développement mobile/web et de la gestion de projet sur du code legacy.",
    tech: ['Java', 'Android Studio', 'Symfony', 'JavaScript', 'Postman'],
    link: null, github: null,
  },
  {
    id: 'chaos-pizza', icon: 'git-branch',
    title: 'Chaos Pizza — CI/CD',
    subtitle: 'Pipeline GitLab + SonarQube',
    category: 'acad', status: 'done', year: '2025', featured: false, semester: 'S5',
    desc: "Pipeline CI/CD GitLab avec runner local, SonarQube pour la qualité de code, déploiement automatisé pour une API Node.js.",
    longDesc: "Mise en place d'un pipeline CI/CD complet sur GitLab avec runner local, intégration SonarQube pour les métriques de qualité (coverage, code smells, duplication), et déploiement automatisé de l'API Node.js.",
    tech: ['GitLab CI', 'SonarQube', 'Node.js', 'Docker'],
    link: null, github: null,
  },
  {
    id: 'minesweeper', icon: 'bomb',
    title: 'Démineur Flutter',
    subtitle: 'TP02 — Riverpod 3',
    category: 'acad', status: 'done', year: '2025', featured: false, semester: 'S5',
    desc: "App démineur Flutter refactorisée avec Riverpod 3, Notifier/NotifierProvider. Architecture claire séparant logique métier et présentation.",
    longDesc: "Refactoring complet d'une app Flutter minesweeper pour utiliser Riverpod 3 avec les nouveaux providers typés. Architecture en couches : domaine, state, et UI. Tests unitaires sur la logique de jeu.",
    tech: ['Flutter', 'Dart', 'Riverpod 3'],
    link: null, github: null,
  },
  {
    id: 'antlr4', icon: 'braces',
    title: 'Interpréteur ANTLR4',
    subtitle: 'R6.REAL.08 — Langage vectoriel',
    category: 'acad', status: 'done', year: '2026', featured: false, semester: 'S6',
    desc: "Analyse syntaxique d'un langage vectoriel avec ANTLR4 en Java. Visiteur complet pour interpréter les expressions.",
    longDesc: "Projet d'analyse syntaxique (R6.REAL.08) : implémentation d'une grammaire ANTLR4 pour un langage vectoriel, puis d'un visiteur Java complet pour interpréter les expressions vectorielles, boucles et conditions.",
    tech: ['Java', 'ANTLR4'],
    link: null, github: null,
  },
  {
    id: 'obsidian', icon: 'network',
    title: 'Obsidian — Gestion des connaissances',
    subtitle: 'Système de notes personnelles',
    category: 'perso', status: 'wip', year: '2022 – présent', featured: false, semester: null,
    desc: "Base de plus de 1000 notes interconnectées couvrant la programmation, les neurosciences et la productivité. Utilisation avancée des plugins Obsidian.",
    longDesc: "Système personnel de gestion des connaissances construit avec Obsidian. Plus de 1000 notes structurées et interconnectées dans des domaines variés : programmation, neurosciences et productivité. Utilisation avancée de plugins pour automatiser l'organisation et la navigation.",
    tech: ['Obsidian', 'Markdown'],
    link: null,
    github: 'https://github.com/thomas26215/Obsidian',
  },
  {
    id: 'sae-gestion', icon: 'calendar',
    title: 'SAÉ Gestion de Projet',
    subtitle: 'Flutter + SQLite',
    category: 'acad', status: 'done', year: '2026', featured: false, semester: 'S6',
    desc: "Application Flutter de gestion de projet : groupes, calendrier, réservation de salles. Interface complète multi-écrans avec SQLite.",
    longDesc: "SAÉ Flutter complète avec SQLite local : gestion de groupes de travail, calendrier de réunions, système de réservation de salles, et exports. Interface multi-écrans avec navigation imbriquée.",
    tech: ['Flutter', 'Dart', 'SQLite'],
    link: null, github: null,
  },
]

// ─── HELPERS ──────────────────────────────────────────────────────────────────

export const navLinks = [
  { to: '/',         label: 'Accueil' },
  { to: '/projets',  label: 'Projets' },
  { to: '/parcours', label: 'Parcours' },
]

// Du plus récent au plus ancien
export const semesters = ['S6', 'S5', 'S4', 'S3', 'S2', 'S1']
export const semesterLabels = {
  S1:'Semestre 1', S2:'Semestre 2', S3:'Semestre 3',
  S4:'Semestre 4', S5:'Semestre 5', S6:'Semestre 6',
}

export const categoryLabels  = { perso:'Personnel', acad:'Académique', stage:'Stage' }
export const statusLabels    = { prod:'En production', wip:'En cours', done:'Terminé' }
export const parcoursTypes   = { acad:'Académique', stage:'Stage', formation:'En ligne', other:'Autre' }
export const tagLabels       = {
  flutter:'Flutter', vue:'Vue.js', python:'Python', firebase:'Firebase',
  java:'Java', dart:'Dart', js:'JavaScript', node:'Node.js', sql:'SQL',
}

// Les tags servent aussi de catégories : on ne garde que les technos pour l'affichage
const categoryTags = new Set(['perso', 'acad', 'stage', 'formation'])
export const techTags = (tags = []) => tags.filter(t => !categoryTags.has(t))

// { S6: [...], S5: [...] } — (Object.groupBy n'existe pas avant Safari 17.4)
export const groupBySemester = list => list.reduce((groups, p) => {
  (groups[p.semester] ??= []).push(p)
  return groups
}, {})

// Liens stores renseignés d'un projet (les champs vides sont ignorés)
export const storeLinksOf = p => [
  { label: 'App Store',   href: p.stores?.appStore },
  { label: 'Google Play', href: p.stores?.playStore },
].filter(s => s.href)

// Tri par récence : projets en cours d'abord, puis par année de fin
function recency(p) {
  const years = (p.year.match(/\d{4}/g) || []).map(Number)
  const end = /présent/i.test(p.year) ? 9999 : Math.max(0, ...years)
  return end * 10000 + (years[0] || 0)
}
export const byRecency = (a, b) => recency(b) - recency(a)

// Ordre de référence : SaaS phare, projets mis en avant, puis le reste du plus récent au plus ancien
export const orderedProjects = [
  ...projects.filter(p => p.saas),
  ...projects.filter(p => p.featured && !p.saas),
  ...projects.filter(p => !p.featured && !p.saas).sort(byRecency),
]
