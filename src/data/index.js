// ═══════════════════════════════════════════════════════════════════════════════
//  CONTENU DU PORTFOLIO — seule source de vérité du site
//  Un champ vide ('' ou []) masque le bloc correspondant.
// ═══════════════════════════════════════════════════════════════════════════════

export const profile = {
  name:     'Thomas Venouil',
  title:    'Développeur Flutter & Vue.js',
  headline: 'Je conçois et publie des applications mobiles et web, de l’idée jusqu’aux stores.',
  pitch:    'Flutter, Vue.js et Firebase au quotidien. LiftConnect, mon application de musculation, est disponible sur l’App Store et Google Play : je l’ai conçue, développée et publiée seul.',
  bio: [
    'Je développe des applications depuis le lycée, où j’ai écrit la première version de LiftConnect en Java. Trois ans de BUT Informatique à l’IUT2 Grenoble et deux stages, chez A.Raymond puis APIX Analytics, m’ont appris à travailler en équipe sur du code existant, avec des tests et de l’intégration continue.',
    'À côté, je mène mes propres projets de bout en bout : conception, interface, backend, tests et publication. Mobile avec Flutter, web avec Vue.js, jeux avec Godot : j’aime livrer des produits soignés, que des gens utilisent vraiment.',
  ],
  location: 'Grenoble, France',
  remote:   'Ouvert au télétravail',
  email:    't.venouil26@gmail.com',
  github:   'https://github.com/thomas26215',
  linkedin: 'https://linkedin.com/in/thomas-venouil',
  website:  'https://liftconnect.eu',

  // ─── À compléter ─────────────────────────────────────────────────────────────
  // Les fichiers vont dans public/ ; le chemin s’écrit depuis la racine du site.
  cv:    '',  // ex. '/cv-thomas-venouil.pdf'      → boutons « CV » (accueil, contact, pied de page)
  photo: '',  // ex. '/images/thomas-venouil.jpg'  → portrait de la section « À propos » (carré, ~600 px)

  // Situation actuelle → pastille de l’accueil et carte de la page Contact.
  // ex. { label: 'Disponible', detail: 'CDI développeur mobile · dès janvier 2027' }
  status: { label: '', detail: '' },

  // Ce que je recherche → bandeau de contact et page Contact.
  // ex. summary: 'Je recherche un CDI de développeur Flutter ou Vue.js, à Grenoble ou en télétravail.'
  //     items: [{ label: 'CDI', detail: 'Dès janvier 2027', state: 'open' }]   (state : 'open' ou 'soon')
  availability: { summary: '', items: [] },
  // ─────────────────────────────────────────────────────────────────────────────

  education: { label: 'BUT Informatique', school: 'IUT2 Grenoble', period: '2023 – 2026' },
  languages: [
    { label: 'Français', level: 'langue maternelle' },
    { label: 'Anglais',  level: 'professionnel (B2)' },
  ],
  interests: ['Musculation', 'Jeux vidéo', 'Musique techno'],

  skills: [
    { label: 'Mobile',              icon: 'smartphone', items: ['Flutter', 'Dart', 'Firebase', 'Riverpod', 'Provider', 'Android (Java)'] },
    { label: 'Web',                 icon: 'globe',      items: ['Vue.js', 'JavaScript', 'TypeScript', 'Angular', 'Pinia', 'HTML / CSS'] },
    { label: 'Backend & données',   icon: 'database',   items: ['Node.js / Express', 'Python (Django, FastAPI)', 'PHP / Symfony', 'Cloud Functions', 'PostgreSQL', 'SQLite', 'Firestore', 'Neo4j'] },
    { label: 'Outils & qualité',    icon: 'terminal',   items: ['Git', 'GitHub Actions', 'GitLab CI', 'Docker', 'SonarQube', 'Tests automatisés', 'Figma', 'Linux'] },
    { label: 'Autres langages',     icon: 'braces',     items: ['Java', 'C / C++', 'C#', 'GDScript (Godot)', 'Unity', 'LaTeX'] },
  ],
}

// ─── PARCOURS ─────────────────────────────────────────────────────────────────

export const experiences = [
  {
    id: 'apix',
    title: 'Développeur web — stage',
    org: 'APIX Analytics',
    place: 'Grenoble',
    period: 'Mars – Juin 2026',
    desc: 'Outil web de configuration et de pilotage des analyseurs de gaz de l’entreprise : éditeur de registres Modbus en Vue.js, backend Python (Django, FastAPI), déploiement par GitLab CI et Docker.',
    tech: ['Vue.js', 'Python', 'Django', 'FastAPI', 'Modbus', 'Docker', 'GitLab CI'],
    project: 'apix-modbus',
  },
  {
    id: 'araymond',
    title: 'Automatisation de tests — stage',
    org: 'A.Raymond',
    place: 'Grenoble',
    period: 'Avril – Juillet 2025',
    desc: 'Rédaction et automatisation de tests de non-régression avec TestComplete (SmartBear) sur les logiciels Raypro, exploration de la reconnaissance de texte (OCR) et restructuration complète de la base de tests.',
    tech: ['TestComplete', 'OCR', 'Tests de non-régression'],
    project: 'araymond-tests',
  },
]

export const education = [
  {
    id: 'but',
    title: 'BUT Informatique',
    org: 'IUT2 Grenoble',
    period: '2023 – 2026',
    desc: 'Trois ans de formation au développement logiciel : algorithmique, programmation objet, bases de données, web, mobile, réseaux, qualité et gestion de projet, ponctués de SAÉ (projets en équipe) et de deux stages.',
    semesters: [
      { sem: 'S6', period: 'Janv. – Juin 2026', desc: 'CI/CD GitLab et SonarQube, analyse syntaxique avec ANTLR4 en Java, application Flutter et SQLite de gestion de projet.' },
      { sem: 'S5', period: 'Sept. – Déc. 2025', desc: 'Flutter avancé avec Riverpod 3, Angular, API REST avec Node.js, bases de données graphe (Neo4j) et une game jam en équipe.' },
      { sem: 'S4', period: 'Janv. – Juin 2025', desc: 'Bases de données avancées, développement web full-stack, applications Android, architectures distribuées et API REST.' },
      { sem: 'S3', period: 'Sept. – Déc. 2024', desc: 'Algorithmique avancée, réseaux, applications Java (JavaFX) et web (PHP, Symfony), SAÉ en équipe de sept.' },
      { sem: 'S2', period: 'Janv. – Juin 2024', desc: 'Programmation orientée objet en Java, bases de données SQL, web HTML/CSS/JS, gestion de projet agile.' },
      { sem: 'S1', period: 'Sept. – Déc. 2023', desc: 'Fondamentaux : algorithmique, Python et Java, architecture des ordinateurs, outils Unix.' },
    ],
  },
  {
    id: 'bac',
    title: 'Baccalauréat général, mention bien',
    org: 'Lycée Les Catalins · Montélimar',
    period: '2023',
    desc: 'Spécialités Mathématiques et NSI (numérique et sciences informatiques).',
  },
]

export const otherExperiences = [
  {
    id: 'saisonniers',
    title: 'Emplois saisonniers agricoles',
    org: 'Exploitations de la Drôme',
    period: 'Étés 2021 – 2024',
    desc: 'Récolte de l’ail et élagage dans plusieurs exploitations ; chef d’équipe en 2024.',
  },
  {
    id: 'robotique',
    title: 'Compétition de robotique',
    org: 'Collège M. Duras · Montélimar',
    period: '2019',
    desc: 'Participation et victoire en équipe.',
  },
]

export const selfLearning = [
  { id: 'france-ioi',     title: 'France-IOI',     period: 'Depuis 2020', desc: 'Exercices d’algorithmique et de programmation.' },
  { id: 'openclassrooms', title: 'OpenClassrooms', period: 'Depuis 2021', desc: 'Cours en ligne de développement web, mobile et d’informatique générale.' },
]

// Compétences acquises au fil du parcours (page Parcours)
export const skillTimeline = [
  { label: 'Lycée', skills: ['Java', 'Flutter (débuts)'] },
  { label: 'S1–S2', skills: ['Python', 'SQL', 'HTML / CSS', 'Java objet'] },
  { label: 'S3–S4', skills: ['Firebase', 'Flutter avancé', 'PHP', 'Android', 'Réseaux'] },
  { label: 'S5–S6', skills: ['Riverpod 3', 'Angular', 'GitLab CI', 'Neo4j', 'ANTLR4'] },
  { label: 'Stages', skills: ['Tests automatisés', 'Vue.js en production', 'Python backend', 'Modbus', 'Docker'] },
]

// ─── PROJETS ──────────────────────────────────────────────────────────────────
// Champs principaux :
//   category  : 'perso' | 'stage' | 'acad'      status : 'prod' | 'wip' | 'done' | 'proto'
//   featured  : grande présentation sur l’accueil (projets avec captures)
//   spotlight : carte « Autres projets » de l’accueil
//   logo      : icône de l’application (sinon l’icône `icon`, voir src/core/icons.js)
//   links     : [{ type: 'appstore' | 'playstore' | 'site' | 'github' | 'download', href, label? }]
//   media     : { kind: 'phone' | 'wide', items: [{ src, alt, w, h }], highlight?: [index…], cover?, video? }
//               fichiers dans public/images/projets/ ; highlight choisit les écrans des vignettes
//               cover : affiche paysage (vignettes et image de la vidéo), sinon la première capture
//               video : { src, title, duration? } bande-annonce en tête de la fiche (fichier dans public/videos/)

const shot = (id, file, alt, w, h) => ({ src: `/images/projets/${id}/${file}.webp`, alt, w, h })
const phone = (id, file, alt) => shot(id, file, alt, 540, id === 'cador' ? 1200 : 1126)
const wide = (id, file, alt) => shot(id, file, alt, 1600, 900)

export const projects = [
  // ── Personnels ──────────────────────────────────────────────────────────────
  {
    id: 'liftconnect', icon: 'dumbbell', logo: '/images/projets/liftconnect/icon.webp',
    title: 'LiftConnect',
    subtitle: 'Application de musculation pour iOS et Android',
    summary: 'Application de musculation publiée sur l’App Store et Google Play : séances guidées, séances générées par IA, muscles suivis en 3D, carte des salles et progression entre amis.',
    category: 'perso', status: 'prod', year: '2021 – présent', featured: true, rank: 1,
    role: 'Conception, développement, design et publication',
    team: 'Projet solo',
    platforms: 'iOS · Android',
    tech: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'SQLite', 'Algolia', 'RevenueCat', 'GitHub Actions'],
    links: [
      { type: 'appstore',  href: 'https://apps.apple.com/fr/app/lift-connect-musculation/id6757753677' },
      { type: 'playstore', href: 'https://play.google.com/store/apps/details?id=com.liftconnect.app' },
      { type: 'site',      href: 'https://liftconnect.eu' },
    ],
    body: [
      'LiftConnect est né au lycée sous la forme d’une application Java, avant d’être entièrement réécrit en Flutter en 2025. C’est aujourd’hui une application complète, publiée sur l’App Store et Google Play, que je conçois, développe et publie seul.',
      'Pendant l’entraînement, l’application guide série après série : charge, répétitions, minuteur de repos fiable même écran éteint, RPE et records. Autour des séances : programmes générés à partir d’un objectif décrit en une phrase, planification en cycles (Push, Pull, Legs…), statistiques par muscle sur un modèle 3D, carte des salles avec leur affluence, quêtes du jour et fil communautaire pour progresser entre amis.',
      'Côté technique : Firebase (Auth, Firestore, Storage, Messaging, Crashlytics) et des Cloud Functions en Node.js, une base SQLite locale pour le hors-ligne, Algolia pour la recherche, RevenueCat pour les abonnements et ML Kit pour lire un carnet d’entraînement photographié. Le thème est entièrement personnalisable (palettes, dix styles de surface, polices), avec des tests qui vérifient le contraste de chaque écran. Les versions Android sont construites par GitHub Actions ; la landing page liftconnect.eu est développée en Vue 3.',
    ],
    highlights: [
      { icon: 'timer',     label: 'Séance guidée : charges, séries, repos, RPE et records' },
      { icon: 'sparkles',  label: 'Séances générées par l’IA à partir d’un objectif' },
      { icon: 'activity',  label: 'Muscles travaillés suivis sur un modèle 3D' },
      { icon: 'map',       label: 'Carte des salles et affluence signalée par les membres' },
      { icon: 'users',     label: 'Fil communautaire, amis et séances de groupe' },
      { icon: 'scan-text', label: 'Import depuis Strong, Hevy, FitNotes… ou un carnet photographié' },
    ],
    kpis: [
      { value: '327',   label: 'exercices' },
      { value: '17',    label: 'programmes' },
      { value: 'v3.2',  label: 'version publiée' },
      { value: '400+',  label: 'commits depuis 2025' },
    ],
    history: [
      { year: '2021', label: 'Première version en Java, au lycée' },
      { year: '2025', label: 'Réécriture complète en Flutter et Firebase' },
      { year: '2026', label: 'Publication sur l’App Store et Google Play, landing page liftconnect.eu' },
    ],
    media: {
      kind: 'phone',
      highlight: [2, 3, 4],   // écrans des vignettes (l’accueil montre déjà les deux premiers)
      items: [
        phone('liftconnect', 'accueil',    'Accueil : séance du jour suggérée, semaine et quêtes du jour'),
        phone('liftconnect', 'seance',     'Séance en cours : charge, répétitions et consignes de l’exercice'),
        phone('liftconnect', 'muscles',    'Progrès : muscles travaillés dans la semaine sur un modèle 3D'),
        phone('liftconnect', 'communaute', 'Communauté : fil d’activité des amis et records partagés'),
        phone('liftconnect', 'carte',      'Carte des salles avec leur affluence'),
        phone('liftconnect', 'ia',         'Création d’une séance par l’IA à partir d’un objectif décrit'),
        phone('liftconnect', 'bilan',      'Bilan de fin de séance : durée, volume et records'),
        phone('liftconnect', 'theme-neon', 'Thème « Néon », l’un des styles d’apparence personnalisables'),
      ],
    },
  },
  {
    id: 'cador', icon: 'trophy', logo: '/images/projets/cador/icon.webp',
    title: 'Cador',
    subtitle: 'Scores et classements entre amis',
    summary: 'Application mobile pour suivre les parties entre amis sur le long terme : classement Elo, groupes et serveurs, tournois, scores en direct et badges à débloquer.',
    category: 'perso', status: 'wip', year: '2026', featured: true, rank: 2,
    role: 'Conception, développement et design',
    team: 'Projet solo',
    platforms: 'Android · iOS',
    tech: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'Provider'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/Podium' },
    ],
    body: [
      'Cador remplace le carnet de scores qu’on oublie toujours : chaque partie est enregistrée et des classements permanents se construisent au fil des soirées jeux — victoires, points cumulés, ratio, moyenne par jeu et un classement Elo propre à chaque groupe.',
      'Les joueurs se retrouvent dans des groupes et sous-groupes, ou dans des serveurs avec salons et événements planifiés. Une partie se saisit en quelques secondes ou se suit en direct, manche par manche, avec des équipes de deux à quatre. On peut aussi organiser des tournois à élimination, débloquer des badges et personnaliser son profil.',
      'Côté technique : Flutter avec Provider, Firebase Auth et Firestore protégés par des règles de sécurité détaillées, Cloud Functions, notifications push, invitations par lien et QR code, export PDF des règles de jeu et une bibliothèque de jeux partagée. Des dépôts factices en mémoire permettent de tester toute l’interface sans Firebase.',
    ],
    highlights: [
      { icon: 'trophy',     label: 'Classement Elo et statistiques par jeu' },
      { icon: 'users',      label: 'Groupes, serveurs, salons et événements' },
      { icon: 'activity',   label: 'Scores en direct, manche par manche' },
      { icon: 'git-branch', label: 'Tournois avec tableau à élimination' },
      { icon: 'award',      label: '76 badges et profils personnalisables' },
      { icon: 'qr-code',    label: 'Invitations par lien et QR code' },
    ],
    media: {
      kind: 'phone',
      items: [
        phone('cador', 'accueil',    'Accueil d’un groupe : leader de la saison, classement et dernières parties'),
        phone('cador', 'classement', 'Classement Elo du groupe avec podium'),
        phone('cador', 'profil',     'Profil d’un joueur : badges, statistiques et Elo'),
        phone('cador', 'scores',     'Saisie des scores manche par manche et évolution des points'),
        phone('cador', 'partie',     'Détail d’une partie : résultat et variations d’Elo'),
        phone('cador', 'tournoi',    'Tournoi : tableau à élimination'),
        phone('cador', 'badges',     'Collection de badges à débloquer'),
        phone('cador', 'serveur',    'Serveur de jeux : classement de la saison'),
      ],
    },
  },
  {
    id: 'fraglings', icon: 'gamepad', logo: '/images/projets/fraglings/icon.webp',
    title: 'Fraglings',
    subtitle: 'Jeu de combat en arène, en local et en ligne',
    summary: 'Jeu de combat en pixel art de 1 à 4 joueurs, en local ou en ligne : dix modes dont un roguelike, un mode survie et une battle royale à vingt, au clavier, à la manette ou au doigt sur téléphone.',
    category: 'perso', status: 'wip', year: '2024 – présent', featured: true, rank: 3,
    role: 'Game design, programmation et intégration',
    team: 'Projet solo',
    platforms: 'Windows · Linux · Android',
    tech: ['Godot 4', 'GDScript', 'ENet', 'UPnP'],
    links: [
      { type: 'download', href: 'https://github.com/thomas26215/Fraglings-releases', label: 'Téléchargement (sur code d’accès)' },
    ],
    body: [
      'Fraglings est mon plus gros projet de jeu, commencé en 2024 sous le nom d’Arena Character. On s’y affronte de deux à quatre en local, au clavier ou à la manette, entre amis ou contre l’ordinateur. On y joue aussi ensemble contre des vagues de zombies, dans un roguelike avec boss, arbres de compétences et repaire, ou seul face à 19 IA dans une battle royale sur une grande île.',
      'Le jeu en ligne fonctionne par salons : l’hôte crée une partie et ses amis la rejoignent avec un code de cinq signes, l’ouverture du port se faisant automatiquement par UPnP. Tout le jeu se joue aussi au doigt sur téléphone, en français ou en anglais, et il est distribué en versions Windows, Linux et Android.',
      'Développé avec Godot 4 en GDScript : une centaine de scripts (26 000 lignes) et une quarantaine de scripts de tests. Les personnages, les 35 cartes et les 17 arènes de boss, toutes animées, sont créés pour le jeu.',
    ],
    highlights: [
      { icon: 'gamepad',    label: '10 modes, dont roguelike, survie et battle royale' },
      { icon: 'wifi',       label: 'Multijoueur en ligne par salons et code à cinq signes' },
      { icon: 'users',      label: 'Jusqu’à quatre joueurs en local, clavier ou manette' },
      { icon: 'smartphone', label: 'Version mobile jouable entièrement au doigt' },
      { icon: 'bot',        label: 'IA adverses, profils et touches personnalisables' },
      { icon: 'languages',  label: 'Jeu traduit en français et en anglais' },
    ],
    credits: 'Fraglings a commencé comme un remake d’Arena, le jeu Scratch de theChAOTiC, et l’indique comme celui-ci l’a demandé : « Based on Arena by theChAOTiC. Godot remake and additional content by Thomas Venouil. » Depuis décembre 2026, tous ses graphismes sont dessinés pour le jeu.',
    media: {
      kind: 'wide',
      video: { src: '/videos/fraglings-bande-annonce.mp4', title: 'Bande-annonce', duration: '47 s' },
      cover: shot('fraglings', 'affiche', 'Illustration de Fraglings pour les magasins : le logo et les héros face à la horde', 1232, 693),
      // Visuels des pages Steam et Google Play, dans l’ordre d’une partie : la descente à plusieurs,
      // les objets et les boss, le retour au repaire et la progression, puis le versus et la suite du jeu
      items: [
        wide('fraglings', 'mine',      'Plonge dans la mine infestée : quatre joueurs face à la horde'),
        wide('fraglings', 'coop',      'Jusqu’à quatre en coopération, en local ou en ligne'),
        wide('fraglings', 'objets',    'Plus de 300 objets à combiner : après chaque salle, chaque joueur choisit le sien'),
        wide('fraglings', 'boss',      'Abats 17 boss géants : le Colosse, au cœur de la ville'),
        wide('fraglings', 'apotheose', 'Chaque acte finit en apothéose : la Reine de la ruche'),
        wide('fraglings', 'repaire',   'Reconstruis ton repaire entre deux descentes'),
        wide('fraglings', 'talents',   'Fais pousser tes talents dans les arbres de compétences'),
        wide('fraglings', 'versus',    'Éjecte tes amis en versus, sur le pont d’un navire'),
        wide('fraglings', 'roadmap',   'Feuille de route publiée pour les joueurs'),
      ],
    },
  },
  {
    id: 'karaoke', icon: 'mic',
    title: 'Karaoké',
    subtitle: 'Soirées karaoké et jeux musicaux autour de Spotify',
    summary: 'Logiciel de soirée karaoké branché sur Spotify : les invités ajoutent leurs chansons depuis leur téléphone, la voix est retirée en direct puis par IA, et les paroles se colorent au rythme du chant.',
    category: 'perso', status: 'wip', year: '2026', featured: true, rank: 4,
    role: 'Conception et développement',
    team: 'En collaboration avec Geovanni, animateur de soirées karaoké et blind test',
    platforms: 'Linux · Web (téléphones des invités)',
    tech: ['Node.js', 'Python', 'C', 'JavaScript', 'ONNX Runtime', 'PipeWire', 'Spicetify', 'Cloudflare Tunnel'],
    links: [],
    body: [
      'Tout a commencé avec Geovanni, qui anime des soirées karaoké et blind test. Je lui avais prêté mon PC pour une soirée ; KaraFun ne pouvant pas s’y installer, il a utilisé mon Spotify modifié, et c’était laborieux : certains invités passaient la chanson en cours. Nous avons lancé ce projet ensemble pour avoir un outil plus stable.',
      'Désormais, les invités scannent un QR code, cherchent leurs chansons sur leur téléphone et les ajoutent à une file d’attente gérée chacun son tour ; seul l’hôte peut passer la chanson en cours. Entre deux titres, l’écran annonce le prochain chanteur, puis la chanson démarre sans la voix, paroles en plein écran. Trois jeux complètent le karaoké : un blind test, en solo ou par équipes, « Trou de mémoire », où la musique s’arrête et le chanteur doit retrouver les paroles cachées, et un mode doublage de scènes de films, sur une bande rythmo comme en studio.',
      'Pour retirer la voix, j’ai écrit en C un filtre audio (greffon LADSPA chargé par PipeWire) qui isole, fréquence par fréquence, ce qui est mixé au centre, en gardant chaque instrument à sa place : sur un banc de mesure, la voix restante passe en moyenne de −14 dB avec l’ancien filtre à −23 dB, pour 64 ms de latence. Après la première écoute d’une chanson, un service Python sépare la voix de la musique avec un modèle d’IA (MDX-Net, sous ONNX Runtime) ; aux écoutes suivantes, il reconnaît le passage joué et fournit au filtre la version sans voix, en temps réel. Il cale aussi les paroles mot à mot sur la voix isolée, grâce à un modèle d’alignement.',
      'Côté technique : un serveur Node.js sans aucune dépendance gère la file et les jeux, et synchronise en direct les pages des invités, de l’hôte et de l’écran de salle ; une extension Spicetify pilote Spotify et affiche les paroles, colorées au rythme du chant avec une couleur par voix. La reconnaissance vocale du navigateur vérifie les paroles chantées dans « Trou de mémoire », un tunnel Cloudflare ouvre la soirée aux invités connectés à un autre réseau, et 101 tests automatisés couvrent la file, les jeux et les sous-titres.',
    ],
    highlights: [
      { icon: 'qr-code',    label: 'File d’attente des invités par QR code, chacun son tour' },
      { icon: 'sliders',    label: 'Voix retirée en direct par un filtre audio écrit en C' },
      { icon: 'sparkles',   label: 'Version sans voix calculée par IA dès la deuxième écoute' },
      { icon: 'music',      label: 'Paroles calées mot à mot, avec une couleur par voix' },
      { icon: 'gamepad',    label: 'Blind test, « Trou de mémoire » et doublage de films' },
      { icon: 'smartphone', label: 'Pages invités, hôte et écran de salle synchronisées en direct' },
    ],
    kpis: [
      { value: '4',      label: 'modes de soirée' },
      { value: '−23 dB', label: 'de voix restante, en moyenne' },
      { value: '101',    label: 'tests automatisés' },
      { value: '26 000', label: 'lignes de code' },
    ],
    credits: 'Modèles d’IA : MDX-Net « Kim Vocal 2 » pour séparer la voix et MMS (Meta) pour aligner les paroles. L’affichage classique des paroles est celui de l’extension Spicy Lyrics. Les captures viennent d’une soirée de démonstration aux invités fictifs ; la scène doublée est tirée du film Tears of Steel (Blender Foundation, licence CC BY 3.0).',
    media: {
      kind: 'wide',
      items: [
        wide('karaoke', 'paroles',    'Affichage Karaoké : la ligne chantée se colore mot à mot, avec le prénom de la chanteuse au micro'),
        wide('karaoke', 'accueil',    'Écran d’accueil quand la scène est libre : QR code, mode d’emploi et chanteurs de la soirée'),
        wide('karaoke', 'telephones', 'Téléphones des invités : recherche d’une chanson, choix de l’affichage et de la couleur des paroles, puis « C’est à toi ! »'),
        wide('karaoke', 'gestion',    'Page de gestion de l’hôte : chanson en cours, commandes de lecture et file d’attente'),
        wide('karaoke', 'entracte',   'Entracte entre deux chanteurs : « Au tour de Zoé », décompte et chanteurs suivants'),
        wide('karaoke', 'blindtest',  'Blind test : extrait en cours, quatre réponses au choix et joueurs qui ont trouvé'),
        wide('karaoke', 'doublage',   'Mode doublage : la scène passe sans les voix et les répliques défilent sur la bande rythmo'),
      ],
    },
  },
  {
    id: 'interro', icon: 'book-open',
    title: 'Interro',
    subtitle: 'Révisions assistées par Claude, à partir de ses notes Obsidian',
    summary: 'Application Android qui transforme un coffre de notes Obsidian en leçons et en interrogations : Claude explique, questionne et corrige, et l’application insiste sur les points fragiles.',
    category: 'perso', status: 'wip', year: '2026', rank: 5, spotlight: true,
    role: 'Conception et développement',
    team: 'Projet solo',
    platforms: 'Android',
    tech: ['Flutter', 'Dart', 'API Claude', 'Obsidian', 'LaTeX'],
    links: [],
    body: [
      'Interro lit directement les cours d’un coffre Obsidian sur le téléphone. On choisit une partie de chapitre, ou on la demande en une phrase, et Claude en tire une leçon pas à pas ou une interrogation : QCM et questions ouvertes, corrigées avec un barème à partir des notes elles-mêmes.',
      'On peut répondre à l’écran ou à voix haute en marchant, grâce à la dictée. L’historique garde chaque interrogation, repère les notions fragiles et y consacre ensuite davantage de questions ; à la fin, l’application rouvre les fiches du cours en surlignant les passages qui ont manqué. Les formules LaTeX des notes sont dessinées comme dans Obsidian.',
      'La clé API de l’utilisateur est chiffrée dans le Keystore Android et seules les parties révisées sont envoyées à Claude : la recherche des coffres, la lecture des notes et le sommaire restent sur le téléphone. Les tests couvrent la lecture d’un coffre, le client de l’API et tous les parcours, sur deux tailles d’écran et deux tailles de texte.',
    ],
    highlights: [
      { icon: 'book-open', label: 'Leçons et interrogations tirées de ses propres notes' },
      { icon: 'check',     label: 'Correction des réponses ouvertes avec barème' },
      { icon: 'mic',       label: 'Dictée des réponses, pour réviser en marchant' },
      { icon: 'target',    label: 'Points fragiles suivis d’une interrogation à l’autre' },
      { icon: 'sigma',     label: 'Rendu des formules LaTeX' },
      { icon: 'lock',      label: 'Clé API chiffrée, notes gardées sur le téléphone' },
    ],
  },
  {
    id: 'dronecell', icon: 'battery',
    title: 'DroneCell',
    subtitle: 'Suivi des batteries d’une flotte de drones',
    summary: 'Application mobile qui suit l’usure des batteries de drones : cycles de charge, capacité, état et statut de chaque batterie, statistiques de la flotte et synchronisation facultative.',
    category: 'perso', status: 'wip', year: '2026', rank: 6, spotlight: true,
    role: 'Conception et développement',
    team: 'Projet solo',
    platforms: 'Android · iOS',
    tech: ['Flutter', 'Dart', 'SQLite', 'Firebase'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/drone' },
    ],
    body: [
      'DroneCell suit la santé des batteries d’une flotte de drones. Pour chaque drone, on enregistre ses batteries — type, capacité en mAh, cycles effectués et maximum, niveau de charge — et l’application en déduit leur usure et leur statut : OK, à surveiller, à remplacer ou hors service.',
      'Les cycles se comptent à chaque charge, les listes se trient par nom ou par usure et un écran de statistiques résume l’état de la flotte. L’application fonctionne sans compte, avec une base SQLite locale ; un compte facultatif synchronise les données avec Firestore, en proposant de fusionner ou de remplacer les données existantes. Les données s’importent et s’exportent en CSV ou en Excel.',
    ],
    highlights: [
      { icon: 'battery',          label: 'Usure et statut calculés pour chaque batterie' },
      { icon: 'repeat',           label: 'Compteur de cycles de charge' },
      { icon: 'chart',            label: 'Statistiques de la flotte' },
      { icon: 'cloud',            label: 'Hors ligne avec SQLite, synchronisation Firestore facultative' },
      { icon: 'file-spreadsheet', label: 'Import et export CSV ou Excel' },
    ],
  },
  {
    id: 'retiens', icon: 'bell',
    title: 'Retiens',
    subtitle: 'Rappels de révision par répétition espacée',
    summary: 'Application de rappels de révision fondée sur la répétition espacée : chaque révision, notée de « Oublié » à « Facile », repousse plus ou moins loin le rappel suivant.',
    category: 'perso', status: 'wip', year: '2026', rank: 7, spotlight: true,
    role: 'Conception et développement',
    team: 'Projet solo',
    platforms: 'Android',
    tech: ['Flutter', 'Dart', 'Firebase', 'Notifications locales'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/Retiens' },
    ],
    body: [
      'Retiens n’est pas une application de flashcards : on y note simplement un sujet étudié dans la journée (par exemple « Chapitre 1 : fondamentaux ») et l’application le rappelle dès le lendemain.',
      'Chaque révision est notée — Oublié, Difficile, Bien ou Facile — et le rappel suivant est d’autant plus éloigné que la révision s’est bien passée. Notifications locales planifiées, widget d’écran d’accueil et synchronisation avec Firebase.',
    ],
    highlights: [
      { icon: 'repeat', label: 'Intervalles calculés selon la réussite de chaque révision' },
      { icon: 'bell',   label: 'Rappels par notifications planifiées' },
      { icon: 'smartphone', label: 'Widget d’écran d’accueil' },
    ],
  },
  {
    id: 'logicdle', icon: 'lightbulb',
    title: 'LogicDle',
    subtitle: 'Jeu de culture et d’estimation quotidien',
    summary: 'Jeu web en Vue 3 inspiré d’une émission de télévision : question du jour, cinq modes de jeu, duels en ligne, création de questions et profils joueurs.',
    category: 'perso', status: 'done', year: '2025', rank: 8, spotlight: true,
    role: 'Conception et développement',
    team: 'Projet solo',
    platforms: 'Web',
    tech: ['Vue 3', 'Pinia', 'Firebase', 'JavaScript'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/logicdle' },
    ],
    body: [
      'LogicDle propose chaque jour une nouvelle question, et cinq modes de jeu avec leurs variantes de difficulté : questions, estimations, enchaînements jusqu’à l’erreur… Le mode duel permet d’affronter un ami en ligne depuis un salon.',
      'L’état est géré avec Pinia (partie, duels, authentification, thème clair ou sombre), les questions et les comptes sont stockés sur Firebase, et des scripts Node.js génèrent, importent et planifient les questions du jour.',
    ],
    highlights: [
      { icon: 'calendar', label: 'Question du jour renouvelée automatiquement' },
      { icon: 'swords',   label: 'Duels en ligne entre amis' },
      { icon: 'palette',  label: 'Thème clair ou sombre mémorisé' },
    ],
  },
  {
    id: 'score-reader', icon: 'music',
    title: 'Score Reader',
    subtitle: 'Lecteur de partitions musicales',
    summary: 'Application Flutter de lecture de partitions : format JSON maison, rendu de la portée avec CustomPainter, moteur de lecture et bibliothèque de partitions.',
    category: 'perso', status: 'wip', year: '2025', rank: 9, spotlight: true,
    role: 'Conception et développement',
    team: 'Projet solo',
    tech: ['Flutter', 'Dart', 'CustomPainter'],
    links: [],
    body: [
      'Score Reader affiche et joue des partitions décrites dans un format JSON maison (.score). La portée est dessinée avec CustomPainter, un moteur de lecture fait défiler la musique, et une bibliothèque range les partitions sur plusieurs écrans.',
      'L’application reprend l’identité visuelle de LiftConnect ; la partition de démonstration est « La Groupie du pianiste » de Michel Berger.',
    ],
  },
  {
    id: 'la-batie-rolland', icon: 'map',
    title: 'La Bâtie-Rolland',
    subtitle: 'Application web pour la vie d’un village',
    summary: 'Maquette fonctionnelle d’une application web pour un village de la Drôme : carte interactive des repères et des commerces, activités, actualités, événements et propositions des habitants.',
    category: 'perso', status: 'proto', year: '2026', rank: 10,
    role: 'Conception et développement',
    team: 'Projet solo',
    platforms: 'Web (mobile et ordinateur)',
    tech: ['Vue 3', 'Vue Router', 'Leaflet'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/La-B-tie-Rolland' },
    ],
    body: [
      'Prototype d’application web pour La Bâtie-Rolland : une carte Leaflet des repères et des commerces, les activités des associations, les actualités, les sorties du dimanche, les événements et les propositions des habitants.',
      'L’interface s’adapte à l’écran : barre latérale sur ordinateur, en-tête et navigation en bas d’écran sur mobile. Les contenus sont pour l’instant des données d’exemple.',
    ],
  },
  {
    id: 'summon-clash', icon: 'dices',
    title: 'Summon Clash',
    subtitle: 'Prototype de jeu de stratégie',
    summary: 'Prototype Unity d’un jeu de stratégie en 1 contre 1 : on invoque des unités tirées au hasard selon leur rareté, on en déploie trois et on les fusionne pour en obtenir de plus rares.',
    category: 'perso', status: 'proto', year: '2025', rank: 11,
    role: 'Game design et programmation',
    team: 'Projet solo',
    tech: ['Unity', 'C#'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/Summon-Clash' },
    ],
    body: [
      'Le game design prévoit six raretés d’unités (de commune à mythique), un deck à composer avant chaque combat, un coût d’invocation qui augmente à chaque tirage et une fusion risquée qui donne une unité aléatoire de rareté supérieure.',
      'Le prototype implémente l’invocation aléatoire pondérée par la rareté, les données des personnages et du deck, et la gestion d’une armée de trois unités ; la fusion, les combats en ligne et les ligues restent décrits dans le dépôt.',
    ],
  },
  {
    id: 'gamestore', icon: 'store',
    title: 'GameStore',
    subtitle: 'Exercice d’interface en Flutter',
    summary: 'Vitrine de jeux vidéo réalisée pour s’exercer à Flutter : accueil par catégories, nouveautés et jeux populaires, fiche détaillée avec en-tête défilant et notation.',
    category: 'perso', status: 'done', year: '2025', rank: 12,
    role: 'Développement',
    team: 'Projet solo',
    tech: ['Flutter', 'Dart'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/GameStore' },
    ],
    body: [
      'Application d’entraînement à Flutter : en-tête et catégories, listes des nouveautés et des jeux populaires, page de détail avec en-tête défilant (slivers), galerie de captures, notation des avis et boutons animés.',
    ],
  },
  {
    id: 'obsidian', icon: 'network',
    title: 'Base de connaissances Obsidian',
    subtitle: 'Gestion des connaissances personnelles',
    summary: 'Plus de 1 200 notes interconnectées — programmation, cours, neurosciences, productivité — organisées avec Obsidian ; mes cours servent aussi de source à l’application Interro.',
    category: 'perso', status: 'wip', year: '2022 – présent', rank: 13,
    role: 'Organisation et rédaction',
    team: 'Projet solo',
    tech: ['Obsidian', 'Markdown'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/Obsidian', label: 'Coffre principal' },
      { type: 'github', href: 'https://github.com/thomas26215/Second-cerveau', label: 'Coffre « Second cerveau »' },
    ],
    body: [
      'Système personnel de gestion des connaissances construit avec Obsidian : plus de 1 200 notes structurées et reliées entre elles, en programmation, cours, neurosciences et productivité, avec des plugins pour automatiser l’organisation et la navigation.',
      'Mes notes de cours, réorganisées dans un nouveau coffre (« Second cerveau »), suivent des conventions précises — frontmatter, niveaux de titres, notions à savoir par cœur — qu’exploite l’application Interro pour générer leçons et interrogations.',
    ],
  },

  // ── Stages ─────────────────────────────────────────────────────────────────
  {
    id: 'apix-modbus', icon: 'sliders',
    title: 'Éditeur Modbus — PixlExpert',
    subtitle: 'Stage chez APIX Analytics',
    summary: 'Outil web de configuration des analyseurs de gaz d’APIX Analytics : éditeur de registres Modbus intégré à l’interface PixlExpert, en Vue.js avec un backend Python.',
    category: 'stage', status: 'done', year: '2026', period: 'Mars – Juin 2026',
    role: 'Développeur web stagiaire',
    team: 'Entreprise APIX Analytics',
    tech: ['Vue.js', 'Python', 'Django', 'FastAPI', 'Modbus', 'Docker', 'GitLab CI', 'Figma'],
    links: [],
    body: [
      'APIX Analytics conçoit et fabrique des analyseurs de gaz (gammes CHROMPIX et GREENPIX). Pendant ce stage, j’ai développé un outil web pour configurer et piloter ces appareils, intégré à leur interface PixlExpert.',
      'L’éditeur présente les paramètres sous forme de registres Modbus, avec une navigation à deux niveaux et une détection dynamique des colonnes, et soumet les modifications par HTTP au backend Python (Django, FastAPI). Le projet est passé par une première version en HTML/JS, des maquettes Figma, puis une implémentation complète en Vue.js, déployée par GitLab CI et Docker.',
    ],
    highlights: [
      { icon: 'sliders',    label: 'Éditeur de registres Modbus interactif' },
      { icon: 'layers',     label: 'Navigation à deux niveaux, colonnes détectées dynamiquement' },
      { icon: 'server',     label: 'Backend Python (Django, FastAPI)' },
      { icon: 'git-branch', label: 'Déploiement GitLab CI et Docker' },
    ],
  },
  {
    id: 'araymond-tests', icon: 'scan-text',
    title: 'Tests automatisés — Raypro',
    subtitle: 'Stage chez A.Raymond',
    summary: 'Automatisation de tests de non-régression des logiciels Raypro avec TestComplete, exploration de l’OCR et restructuration complète de la base de tests.',
    category: 'stage', status: 'done', year: '2025', period: 'Avril – Juillet 2025',
    role: 'Stagiaire en qualité logicielle',
    team: 'Entreprise A.Raymond',
    tech: ['TestComplete', 'OCR', 'Tests de non-régression'],
    links: [],
    body: [
      'Stage de douze semaines chez A.Raymond, équipementier automobile international. J’ai rédigé et exécuté des scripts de tests d’interface automatisés avec TestComplete (SmartBear) sur les logiciels Raypro.',
      'J’ai également exploré et mis en pratique la reconnaissance de texte (OCR) du logiciel, puis restructuré entièrement la base de tests existante pour en améliorer l’organisation et la maintenabilité.',
    ],
    highlights: [
      { icon: 'check',     label: 'Tests de non-régression automatisés' },
      { icon: 'scan-text', label: 'Exploration de la reconnaissance de texte (OCR)' },
      { icon: 'layers',    label: 'Base de tests réorganisée et plus maintenable' },
    ],
  },

  // ── Académiques ─────────────────────────────────────────────────────────────
  {
    id: 'antlr4', icon: 'braces',
    title: 'Interpréteur ANTLR4',
    subtitle: 'Analyse syntaxique d’un langage vectoriel',
    summary: 'Grammaire ANTLR4 d’un langage vectoriel et visiteur Java complet pour en interpréter les expressions, boucles et conditions.',
    category: 'acad', status: 'done', year: '2026', semester: 'S6',
    tech: ['Java', 'ANTLR4'],
    body: ['Projet d’analyse syntaxique (R6.REAL.08) : écriture d’une grammaire ANTLR4 pour un langage vectoriel, puis d’un visiteur Java complet pour interpréter les expressions vectorielles, les boucles et les conditions.'],
  },
  {
    id: 'sae-gestion', icon: 'calendar',
    title: 'SAÉ — Gestion de projet',
    subtitle: 'Application Flutter et SQLite',
    summary: 'Application Flutter de gestion de projet : groupes de travail, calendrier des réunions et réservation de salles, sur une base SQLite locale.',
    category: 'acad', status: 'done', year: '2026', semester: 'S6',
    tech: ['Flutter', 'Dart', 'SQLite'],
    body: ['SAÉ Flutter complète avec SQLite local : gestion de groupes de travail, calendrier de réunions, système de réservation de salles et exports. Interface multi-écrans avec navigation imbriquée.'],
  },
  {
    id: 'contagium', icon: 'flask-conical',
    title: 'Contagium',
    subtitle: 'Game jam de trois jours et demi',
    summary: 'Jeu d’action en Python créé en équipe lors d’une game jam organisée par l’IUT, sur le thème imposé du Moyen Âge et de la mécanique « apparaître / disparaître ».',
    category: 'acad', status: 'done', year: '2025', semester: 'S5',
    team: 'Projet d’équipe',
    tech: ['Python', 'Pygame', 'Git'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/Game-Jam-2025' },
    ],
    body: [
      'En médecin de la peste, le joueur parcourt une ville infestée pour récupérer des potions et les lancer sur les pestiférés afin de les soigner, sans se laisser toucher, avant de franchir le portail qui mène à leur monde.',
      'Carte en tuiles, mini-carte, interface de jeu, ennemis, potions et bruitages : tout a été conçu et développé en trois jours et demi, à plusieurs sur un dépôt commun.',
    ],
  },
  {
    id: 'heroes-aetheria', icon: 'swords',
    title: 'Heroes of Aetheria',
    subtitle: 'Application Angular de jeu de rôle',
    summary: 'Application Angular 20 partie du tutoriel « Tour of Heroes » et transformée en jeu de rôle : héros, armes, fiche éditable et combats simples.',
    category: 'acad', status: 'done', year: '2025', semester: 'S5',
    tech: ['Angular', 'TypeScript', 'Firebase', 'SCSS'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/Heroes-of-Aetheria' },
    ],
    body: [
      'Tableau de bord des héros, fiche détaillée avec un formulaire réactif pour éditer leurs caractéristiques, pages de création de héros et d’armes, et une première page de combat. Les données passent par Firebase avec AngularFire, et l’application utilise le rendu côté serveur d’Angular.',
      'Un document de game design décrit la suite envisagée : un roguelite à choix, avec races, classes, donjons générés et combinaisons d’équipements.',
    ],
  },
  {
    id: 'serveur-rest-muscu', icon: 'server',
    title: 'API REST de musculation',
    subtitle: 'Node.js, Express et OpenAPI',
    summary: 'Serveur REST pour une application de musculation : exercices, groupes musculaires et séances, documenté avec OpenAPI 3.1.',
    category: 'acad', status: 'done', year: '2025', semester: 'S5',
    tech: ['Node.js', 'Express', 'OpenAPI', 'REST'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/Serveur-Rest-muscu' },
    ],
    body: ['Serveur Node.js et Express organisé en routes, contrôleurs et middlewares : CRUD complet sur les exercices, les groupes musculaires et les séances, données en JSON et respect des conventions HTTP. Une spécification OpenAPI documente chaque route et un rapport accompagne le rendu.'],
  },
  {
    id: 'bacon-number', icon: 'share-2',
    title: 'Guess the Bacon Number',
    subtitle: 'Jeu sur une base de données graphe Neo4j',
    summary: 'Jeu en Python sur une base de films Neo4j : deviner combien de films séparent deux acteurs tirés au hasard.',
    category: 'acad', status: 'done', year: '2025', semester: 'S5',
    tech: ['Python', 'Neo4j', 'Cypher', 'Jupyter', 'Docker'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/guess-the-bacon-number' },
    ],
    body: ['Le notebook tire deux acteurs ayant joué dans au moins vingt films, calcule leur « Bacon Number » par une requête Cypher de plus court chemin, puis laisse le joueur deviner avec un système de vies, avant d’afficher le chemin d’acteurs et de films qui les relie. Neo4j tourne dans Docker.'],
  },
  {
    id: 'chaos-pizza', icon: 'git-branch',
    title: 'Chaos Pizza — CI/CD',
    subtitle: 'Pipeline GitLab et SonarQube',
    summary: 'Pipeline CI/CD GitLab avec runner local, analyse de qualité SonarQube et déploiement automatisé d’une API Node.js.',
    category: 'acad', status: 'done', year: '2025', semester: 'S5',
    tech: ['GitLab CI', 'SonarQube', 'Node.js', 'Docker'],
    body: ['Mise en place d’un pipeline CI/CD complet sur GitLab avec runner local, intégration de SonarQube pour les métriques de qualité (couverture, code smells, duplication) et déploiement automatisé de l’API Node.js.'],
  },
  {
    id: 'minesweeper', icon: 'bomb',
    title: 'Démineur Flutter',
    subtitle: 'Refactoring avec Riverpod 3',
    summary: 'Démineur Flutter refactorisé avec Riverpod 3 (Notifier, NotifierProvider), en séparant logique de jeu et présentation.',
    category: 'acad', status: 'done', year: '2025', semester: 'S5',
    tech: ['Flutter', 'Dart', 'Riverpod 3'],
    body: ['Refactoring complet d’un démineur Flutter pour utiliser Riverpod 3 et ses providers typés. Architecture en couches (domaine, état, interface) et tests unitaires sur la logique de jeu.'],
  },
  {
    id: 'jeux-enfants', icon: 'smile',
    title: 'Jeux éducatifs pour enfants',
    subtitle: 'Application Android en Java',
    summary: 'Application Android de jeux éducatifs : tables de multiplication, questions de sciences, niveaux, difficulté et résultats enregistrés.',
    category: 'acad', status: 'done', year: '2025', semester: 'S4',
    tech: ['Java', 'Android', 'Room'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/Application-mobile-jeu-enfants' },
    ],
    body: ['Comptes utilisateurs avec connexion, choix du jeu, du niveau et de la difficulté, quiz de mathématiques et de sciences, et enregistrement des résultats dans une base locale Room. Le projet a aussi porté sur le cycle de vie des activités et la pile de navigation Android.'],
  },
  {
    id: 'sae-patrimoine', icon: 'landmark',
    title: 'SAÉ 3.01 — Rezisten',
    subtitle: 'Histoires interactives sur la Seconde Guerre mondiale',
    summary: 'Plateforme web de préservation du patrimoine : des récits à choix multiples sur la Seconde Guerre mondiale, que les utilisateurs parcourent et que des créateurs peuvent écrire.',
    category: 'acad', status: 'done', year: '2024', semester: 'S3',
    team: 'Équipe de 7',
    tech: ['PHP', 'PostgreSQL', 'JavaScript', 'HTML / CSS', 'PHPUnit'],
    links: [
      { type: 'github', href: 'https://github.com/thomas26215/rezisten' },
    ],
    body: [
      'Outil éducatif interactif qui combine technologie et histoire : histoires découpées en chapitres, personnages, lieux, dialogues et questions, avec des comptes joueur, créateur et administrateur.',
      'Application PHP en architecture MVC (contrôleurs, modèles d’accès aux données, vues) sur PostgreSQL, avec envoi d’e-mails et documentation de conception. J’ai notamment conçu des scénarios et développé les fonctionnalités interactives en JavaScript.',
    ],
  },
  {
    id: 'sae-javafx', icon: 'app-window',
    title: 'SAÉ — Logiciel de gestion en équipe',
    subtitle: 'JavaFX et architecture MVC',
    summary: 'Développement en équipe d’un logiciel de gestion avec JavaFX et FXML, en architecture MVC.',
    category: 'acad', status: 'done', year: '2024', semester: 'S3',
    team: 'Projet d’équipe',
    tech: ['Java', 'JavaFX', 'FXML', 'MVC'],
    body: ['Conception et développement en équipe d’un logiciel de gestion avec une interface graphique JavaFX/FXML. L’architecture MVC sépare la logique métier, la vue et le contrôleur.'],
  },
  {
    id: 'sae-app-mobile', icon: 'smartphone',
    title: 'SAÉ — Application mobile et web',
    subtitle: 'Android, Symfony et API REST',
    summary: 'Refactoring et évolution d’une application Android existante, d’un site Symfony et de leur API : nettoyage du code et nouvelles fonctionnalités.',
    category: 'acad', status: 'done', year: '2024', semester: 'S3',
    tech: ['Java', 'Android', 'Symfony', 'JavaScript', 'Postman'],
    body: ['Travail sur du code existant : optimisation du code mobile Android, intégration de nouvelles fonctionnalités, amélioration du site Symfony et de l’API, testée avec Postman.'],
  },
  {
    id: 'faerun', icon: 'castle',
    title: 'Projet Faerun',
    subtitle: 'Jeu de plateau en Java orienté objet',
    summary: 'Simulation d’un jeu de plateau en Java — guerriers nains et elfes, chefs, châteaux et plateau — pour pratiquer la programmation orientée objet.',
    category: 'acad', status: 'done', year: '2024', semester: 'S2',
    tech: ['Java', 'POO'],
    body: ['Projet fil rouge du module de programmation objet : hiérarchie de classes de guerriers (nains, elfes et leurs chefs), châteaux par couleur et plateau de carreaux, avec des classes utilitaires et des tests.'],
  },
  {
    id: 'sae-101', icon: 'newspaper',
    title: 'SAÉ 1.01 — Évaluation de dépêches',
    subtitle: 'Classement de dépêches en Java',
    summary: 'Programme Java d’évaluation de dépêches journalistiques par catégorie, avec comparaison et optimisation des algorithmes ; rapport rédigé en anglais.',
    category: 'acad', status: 'done', year: '2023', semester: 'S1',
    team: 'Binôme',
    tech: ['Java', 'Git'],
    body: ['Création d’un programme d’évaluation de dépêches, puis analyse comparative des approches algorithmiques pour en améliorer les performances. En binôme : développement du programme et rapport en anglais, puis optimisation de la vitesse d’exécution.'],
  },
  {
    id: 'sae-102', icon: 'terminal',
    title: 'SAÉ 1.02 — Environnement de développement',
    subtitle: 'Installation documentée d’une VM Linux',
    summary: 'Installation et configuration d’un environnement de développement Linux virtualisé (QEMU), avec documentation complète et schémas.',
    category: 'acad', status: 'done', year: '2023', semester: 'S1',
    tech: ['QEMU', 'Linux'],
    body: ['Installation d’un poste de développement sur une machine virtuelle QEMU, documentation du processus et schémas pédagogiques réalisés avec Miro. Ce projet m’a ensuite conduit à installer Linux sur mon ordinateur personnel.'],
  },
  {
    id: 'sae-104', icon: 'database',
    title: 'SAÉ 1.04 — Base de données Titanic',
    subtitle: 'Conception et requêtes SQL',
    summary: 'Conception et implémentation d’une base de données relationnelle à partir des données du Titanic, validée par des requêtes SQL.',
    category: 'acad', status: 'done', year: '2023', semester: 'S1',
    team: 'Binôme',
    tech: ['SQL'],
    body: ['Analyse de sources de données, définition des tables à partir de règles de gestion et validation par des requêtes SQL. En binôme : mise en place de la base et des requêtes d’un côté, vérification des données et intégration web de l’autre.'],
  },
  {
    id: 'sae-105', icon: 'globe',
    title: 'SAÉ 1.05 — Site web IBM',
    subtitle: 'Site HTML/CSS de présentation',
    summary: 'Site HTML/CSS présentant IBM à des étudiants : recueil des besoins, maquette et développement, en tant que chef de développement.',
    category: 'acad', status: 'done', year: '2023', semester: 'S1',
    team: 'Projet d’équipe',
    tech: ['HTML', 'CSS', 'Git'],
    body: ['Recueil des besoins du client, maquette sur Whimsical puis développement du site, qui met en valeur les contributions économiques, technologiques et environnementales d’IBM. Rôle de chef de développement, avec répartition des tâches.'],
  },
]

// ─── LIBELLÉS ─────────────────────────────────────────────────────────────────

export const navLinks = [
  { to: '/projets',  label: 'Projets' },
  { to: '/parcours', label: 'Parcours' },
  { to: '/contact',  label: 'Contact' },
]

export const categoryLabels = { perso: 'Personnel', stage: 'Stage', acad: 'Formation' }
export const statusLabels   = { prod: 'En production', wip: 'En cours', done: 'Terminé', proto: 'Prototype' }
export const linkLabels     = {
  appstore:  'App Store',
  playstore: 'Google Play',
  site:      'Site web',
  github:    'Code source',
  download:  'Télécharger',
}
export const linkIcons = { appstore: 'apple', playstore: 'google-play', site: 'globe', github: 'github', download: 'download' }

// Du plus récent au plus ancien
export const semesters = ['S6', 'S5', 'S4', 'S3', 'S2', 'S1']
export const semesterLabels = {
  S1: 'Semestre 1', S2: 'Semestre 2', S3: 'Semestre 3',
  S4: 'Semestre 4', S5: 'Semestre 5', S6: 'Semestre 6',
}

// ─── OUTILS ───────────────────────────────────────────────────────────────────

// Tri par récence : projets en cours d’abord, puis par année de fin
function recency(p) {
  const years = (p.year.match(/\d{4}/g) || []).map(Number)
  const end = /présent/i.test(p.year) ? 9999 : Math.max(0, ...years)
  return end * 10000 + (years[0] || 0)
}
export const byRecency = (a, b) => recency(b) - recency(a)
const byRank = (a, b) => (a.rank ?? 99) - (b.rank ?? 99) || byRecency(a, b)

// Ordre de référence : projets personnels (phares d’abord), stages, puis formation du plus récent au plus ancien
export const orderedProjects = [
  ...projects.filter(p => p.category === 'perso').sort(byRank),
  ...projects.filter(p => p.category === 'stage').sort(byRecency),
  ...projects.filter(p => p.category === 'acad').sort((a, b) => semesters.indexOf(a.semester) - semesters.indexOf(b.semester)),
]

export const projectById = id => projects.find(p => p.id === id)

// { S6: [...], S5: [...] } — (Object.groupBy n’existe pas avant Safari 17.4)
export const groupBySemester = list => list.reduce((groups, p) => {
  (groups[p.semester] ??= []).push(p)
  return groups
}, {})

// Liens d’un projet, avec libellé et icône
export const linksOf = p => (p.links ?? []).filter(l => l.href).map(l => ({
  ...l,
  label: l.label ?? linkLabels[l.type],
  icon: linkIcons[l.type] ?? 'arrow-up-right',
}))

export const hostname = url => new URL(url).hostname.replace(/^www\./, '')
