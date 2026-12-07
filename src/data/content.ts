/**
 * ============================================================================
 *  content.ts — SOURCE UNIQUE DE VÉRITÉ DU PORTFOLIO
 * ============================================================================
 *
 *  Tout le texte et toutes les données perso vivent ici. Aucune chaîne n'est
 *  écrite « en dur » dans les composants : pour changer le portfolio, tu ne
 *  modifies que ce fichier.
 *
 *  Repère les marqueurs « TODO » : ce sont les placeholders perso à remplir
 *  (nom, bio, liens). Tout le reste est déjà rempli mais reste éditable.
 *
 *  Structure :
 *    site         → métadonnées (titre d'onglet, langue, année)
 *    identity     → qui tu es : nom, rôle, accroche, intro du hero
 *    availability → bandeau « recherche alternance » + bouton CV du hero
 *    nav          → entrées de navigation (ancre + libellé + index)
 *    about        → section « À propos » (paragraphes + faits annexes)
 *    experience   → expérience professionnelle (postes, réalisations, stack)
 *    projects     → tableau des projets (fiches détaillées, reliables entre elles)
 *    contact      → bloc final : invite + liens cliquables
 *    footer       → mention de pied de page
 *
 *  Les types sont exportés en bas si tu veux les réutiliser ailleurs.
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/*  TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface NavItem {
  /** Ancre de la section (doit correspondre à l'id de la <section>). */
  id: string;
  /** Index affiché en monospace, ex. "01". */
  index: string;
  /** Libellé court affiché dans la navigation. */
  label: string;
}

export interface AboutFact {
  /** Étiquette courte (monospace), ex. "Localisation". */
  label: string;
  /** Valeur affichée. */
  value: string;
}

export interface ProjectHighlight {
  /** Titre court du point fort. */
  title: string;
  /** Description d'une à deux phrases. */
  detail: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectMedia {
  /** Chemin depuis /public, ex. "/projects/garden1.png". */
  src: string;
  /** Texte alternatif accessible (décrit ce que montre la capture). */
  alt: string;
  /** Légende courte affichée sous la capture (monospace). */
  caption: string;
  /** Dimensions réelles du fichier (évite tout décalage de mise en page). */
  width: number;
  height: number;
}

export interface Project {
  /** Identifiant unique (sert d'ancre et de cible pour `linkedTo`). */
  id: string;
  /** Index affiché, ex. "01". */
  index: string;
  /** Nom du projet. */
  name: string;
  /** Logo du projet, affiché au-dessus du titre (remplace l'ancien emoji).
   *  Chemin depuis /public, ex. "/logos/logo-garden.png". */
  logo?: string;
  /** Dimensions réelles du logo (pour next/image, évite la déformation). */
  logoWidth?: number;
  logoHeight?: number;
  /** Image de fond décorative, assombrie, placée DERRIÈRE la colonne titre
   *  (résumé, stack, liens). Chemin depuis /public. Optionnel. */
  backdrop?: string;
  /** Étiquette de nature, ex. "Projet phare". */
  kind: string;
  /** Année ou période. */
  year: string;
  /** Statut éditorial, ex. "En production", "Side-project". */
  status: string;
  /** Accroche d'une ligne. */
  tagline: string;
  /** Paragraphes de description (autant que tu veux). */
  description: string[];
  /** Briques de stack affichées en « chips » monospace. */
  stack: string[];
  /** Points forts détaillés (architecture, features…). */
  highlights: ProjectHighlight[];
  /** Liens optionnels (démo, repo…). Laisse vide [] si rien. */
  links: ProjectLink[];
  /**
   * Captures d'écran optionnelles, affichées en galerie encadrée dans la
   * fiche. Omets le champ (ou mets []) si le projet n'a pas d'image.
   */
  media?: ProjectMedia[];
  /**
   * Relie ce projet à un autre par son `id` pour matérialiser un écosystème.
   * Une ligne est tracée au scroll entre les deux fiches.
   */
  linkedTo?: string;
  /** Libellé décrivant le lien, ex. "se branche à". */
  linkLabel?: string;
}

export interface ContactLink {
  /** Type, affiché en monospace, ex. "GitHub", "Email". */
  label: string;
  /** Texte cliquable lisible. */
  value: string;
  /** URL ou mailto:. */
  href: string;
}

/**
 * Bandeau de recherche d'alternance — l'information que les recruteurs
 * cherchent en premier. Affiché en haut du hero, avec le bouton CV.
 */
export interface Availability {
  /** Étiquette d'état, ex. "Recherche alternance". */
  status: string;
  /** Poste visé, ex. "Développeur full-stack". */
  role: string;
  /** Durée du contrat, ex. "24 mois". */
  duration: string;
  /** Disponibilité, ex. "Disponible immédiatement". */
  start: string;
  /** Rythme d'alternance, ex. "3 semaines entreprise / 1 semaine école". */
  rhythm: string;
  /** Formation suivie pendant l'alternance. */
  school: string;
  /** Bouton de téléchargement du CV (fichier servi depuis /public). */
  cv: {
    label: string;
    /** Chemin depuis /public, ex. "/CV_Amir_IRADI.pdf". */
    href: string;
    /** Nom du fichier proposé au téléchargement. */
    fileName: string;
  };
}

export interface ExperienceItem {
  /** Identifiant unique (sert d'ancre). */
  id: string;
  /** Index affiché, ex. "01". */
  index: string;
  /** Intitulé du poste. */
  role: string;
  /** Nom de l'entreprise. */
  company: string;
  /** Ville / site. */
  location: string;
  /** Période affichée, ex. "mai 2025 — aujourd'hui". */
  period: string;
  /** Durée totale mise en avant, ex. "16 mois". Optionnel. */
  duration?: string;
  /** Nature du contrat, ex. "Stage puis alternance". */
  contract: string;
  /** Résumé d'une à deux phrases. */
  summary: string;
  /** Réalisations concrètes, en puces. */
  achievements: string[];
  /** Technologies utilisées, en « chips » monospace. */
  stack: string[];
  /** Met la fiche en avant (bordure accentuée). */
  featured?: boolean;
}

export interface Content {
  site: {
    title: string;
    description: string;
    lang: string;
    year: string;
  };
  identity: {
    name: string;
    role: string;
    /** Accroche du hero, découpée en lignes pour le reveal typographique. */
    headline: string[];
    intro: string;
  };
  /** Bandeau « recherche alternance » + bouton CV, en haut du hero. */
  availability: Availability;
  nav: NavItem[];
  about: {
    eyebrow: string;
    /** Grande phrase d'accroche de la section. */
    statement: string;
    paragraphs: string[];
    facts: AboutFact[];
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ExperienceItem[];
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  projects: Project[];
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    links: ContactLink[];
  };
  footer: {
    note: string;
    /** Mention « construit avec … » optionnelle (laisse vide pour la masquer). */
    builtWith?: string;
  };
}

/* -------------------------------------------------------------------------- */
/*  CONTENU                                                                    */
/* -------------------------------------------------------------------------- */

export const content: Content = {
  /* --- Métadonnées du site ------------------------------------------------ */
  site: {
    // TODO: titre de l'onglet du navigateur
    title: "IRADI Amir — Développeur full-stack | Alternance Montpellier",
    description:
      "Développeur full-stack à Montpellier, 16 mois d'expérience chez Equans Ineo. Recherche une alternance de 24 mois, disponible immédiatement. React, Node.js, TypeScript, Python.",
    lang: "fr",
    year: "2026",
  },

  /* --- Identité (Hero) ---------------------------------------------------- */
  identity: {
    // TODO: remplace par ton nom
    name: "IRADI Amir",
    // TODO: ton titre / rôle
    role: "Développeur full-stack",
    // Accroche du hero — chaque ligne est révélée séparément à l'entrée.
    headline: ["Je construis", "des écosystèmes", "qui tiennent."],
    // TODO: courte intro perso (1 à 3 phrases)
    intro:
      "Du monorepo au microservice, je conçois des systèmes complets en temps réel, données, et interfaces soignées. En voici quelques-uns.",
  },

  /* --- Recherche d'alternance (bandeau du hero) --------------------------- */
  availability: {
    status: "Recherche alternance",
    role: "Développeur full-stack",
    duration: "24 mois",
    start: "Disponible immédiatement",
    rhythm: "3 semaines entreprise / 1 semaine école",
    school: "Mastère IA, Développement & Data — IPSSI Montpellier",
    cv: {
      label: "Télécharger le CV",
      href: "/CV_Amir_IRADI.pdf",
      fileName: "CV-Amir-IRADI-Developpeur-Full-Stack.pdf",
    },
  },

  /* --- Navigation --------------------------------------------------------- */
  nav: [
    { id: "hero", index: "00", label: "Intro" },
    { id: "about", index: "01", label: "À propos" },
    { id: "experience", index: "02", label: "Expérience" },
    { id: "work", index: "03", label: "Projets" },
    { id: "contact", index: "04", label: "Contact" },
  ],

  /* --- À propos ----------------------------------------------------------- */
  about: {
    eyebrow: "01 — À propos",
    // TODO: phrase d'accroche forte
    statement:
      "J'aime les projets où l'architecture compte ",
    // TODO: remplace ces paragraphes par ta vraie bio
    paragraphs: [
      "Développeur full-stack, je passe le plus clair de mon temps à relier des choses : un site à un service, une base à un temps réel, une idée à une interface qui la rend évidente.",
      "Je travaille surtout en TypeScript sur l'écosystème Next.js, avec une vraie appétence pour les systèmes distribués, le temps réel et la donnée. Quand un problème demande un autre outil , Python, un bot, une file de jobs , je vais le chercher.",
      "Côté pro, 16 mois chez Equans Ineo à concevoir et déployer une plateforme de supervision IoT pour des parcs photovoltaïques — du dashboard temps réel jusqu'au conteneur Docker en production, avec de vrais utilisateurs sur le terrain.",
      "Ce portfolio rassemble ce qui résume le mieux ma façon de travailler : une expérience en entreprise de bout en bout, un écosystème perso ambitieux avec ses satellites, et un side-project pour le plaisir.",
    ],
    facts: [
      { label: "Basé à", value: "Montpellier (34)" },
      { label: "Focus", value: "Full-stack · Temps réel · Data" },
      { label: "Stack", value: "TypeScript · Next.js · Node · Python" },
      {
        label: "Statut",
        value: "Alternance 24 mois · dispo immédiatement",
      },
    ],
  },

  /* --- Expérience professionnelle ----------------------------------------- */
  experience: {
    eyebrow: "02 — Expérience",
    title: "En entreprise",
    intro:
      "16 mois chez Equans Ineo, en stage puis en alternance, à construire une plateforme de supervision IoT utilisée en production sur des parcs photovoltaïques.",
    items: [
      {
        id: "equans",
        index: "01",
        role: "Développeur full-stack & IoT",
        company: "Equans Ineo MPLR",
        location: "Montpellier",
        period: "mai 2025 — aujourd'hui",
        duration: "16 mois",
        contract: "Stage, puis contrat d'apprentissage",
        summary:
          "Conception et développement de bout en bout d'une plateforme de supervision IoT pour parcs photovoltaïques : tableaux de bord temps réel, carte interactive, gestion des alertes et visualisation de données techniques, utilisée par les techniciens et les administrateurs.",
        achievements: [
          "Architecture backend : API REST, authentification JWT et gestion des rôles ; intégration des données capteurs et de services tiers (GPS, météo, géolocalisation).",
          "Conteneurisation des applications avec Docker et participation au déploiement sur l'infrastructure serveur.",
          "Développement d'un assistant IA 100 % local (Ollama + RAG) pour interroger la documentation technique interne, sans dépendance à un service cloud.",
          "Recueil des besoins auprès des équipes métier (techniciens, maintenance, clients), documentation technique, tests et validation.",
          "Formation de 2 stagiaires aux bases du développement Python pendant deux semaines : structures de données, algorithmique, exercices pratiques.",
        ],
        stack: [
          "React",
          "Node.js",
          "MongoDB",
          "Docker",
          "Tailwind CSS",
          "Git",
          "Ollama · RAG",
        ],
        featured: true,
      },
      {
        id: "herbo-services",
        index: "02",
        role: "Développeur web",
        company: "Herbo Services",
        location: "Stage",
        period: "juin — août 2024",
        contract: "Stage",
        summary:
          "Audit des besoins avec les équipes, puis conception et mise en ligne d'un site web opérationnel.",
        achievements: [],
        stack: ["HTML", "CSS", "JavaScript", "PHP"],
      },
    ],
  },

  /* --- En-tête de la section Projets -------------------------------------- */
  work: {
    eyebrow: "03 — Projets",
    title: "Sélection",
    intro:
      "Quatre projets, deux mondes. Garden et ses satellites , le replay-service et le bot Discord , forment un écosystème lié autour de la même ligue ; BTS Tierlist est le pas de côté qui fait du bien.",
  },

  /* --- Projets ------------------------------------------------------------ */
  projects: [
    /* ===== 1. GARDEN — projet phare (hub de l'écosystème) ===== */
    {
      id: "garden",
      index: "01",
      name: "Garden",
      logo: "/logos/logo-garden.png",
      logoWidth: 1024,
      logoHeight: 1024,
      kind: "Projet phare",
      year: "2026",
      status: "En Production",
      tagline:
        "Un Transfermarkt pour une ligue amateur League of Legends  l'écosystème complet.",
      description: [
        "Garden est une plateforme web qui traite une ligue amateur de League of Legends comme une vraie compétition : valeurs des joueurs, marché des transferts, classements, matchs, stats et un draft en temps réel. C'est le cœur de l'écosystème.",
        "L'ensemble vit dans un monorepo Turborepo + pnpm : le site (apps/web), un serveur temps réel dédié au draft (apps/realtime), et des packages partagés  base de données, moteur de draft, types et config  réutilisés partout.",
      ],
      stack: [
        "Turborepo",
        "pnpm",
        "Next.js 15",
        "TypeScript",
        "tRPC 11",
        "Prisma",
        "PostgreSQL",
        "MongoDB",
        "Auth.js · Discord",
        "Redis · Upstash",
        "Socket.io",
        "Riot API",
        "Cloudinary",
        "Tailwind 4",
      ],
      highlights: [
        {
          title: "Architecture monorepo",
          detail:
            "apps/web (le site), apps/realtime (serveur Socket.io pour le draft : timer, état pick/ban, persistance Redis), packages/db (Prisma + seed), packages/draft-engine (logique de draft réutilisable), plus des packages de types et de config partagés.",
        },
        {
          title: "Zone publique",
          detail:
            "Homepage, transfermarket (valeurs des joueurs, comparaison, fiches détaillées), league (classement, matchs, stats, rulebook, historique), draft, rank, news et customs.",
        },
        {
          title: "Zone authentifiée",
          detail:
            "Gestion d'équipe de bout en bout : roster, budget, contrats, transferts, paris, notifications et profil.",
        },
        {
          title: "Back-office admin",
          detail:
            "CRUD complet sur joueurs, équipes, matchs, champions, news, paris, contrats et utilisateurs.",
        },
        {
          title: "Deux bases, deux usages",
          detail:
            "PostgreSQL pour la ligue officielle, MongoDB pour les customs (saison 2, leaderboard avec tiers, ELO, MVP et ACE). Chaque monde a son modèle de données.",
        },
        {
          title: "Intégrations & jobs",
          detail:
            "Auth.js (Discord), Riot API pour les données joueurs, Cloudinary pour les médias, Redis Upstash pour le temps réel, et des tâches cron.",
        },
      ],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/Amirormir/thegardenTM",
        },
      ],
      media: [
        {
          src: "/projects/garden1.png",
          alt: "Homepage de Garden : bannière « Eyes on the prize » et liste des plus grosses valeurs de joueurs du moment.",
          caption: "Homepage · les gros noms du moment",
          width: 1901,
          height: 902,
        },
        {
          src: "/projects/garden2.png",
          alt: "Fiche joueur de Garden : profil, KDA, win rate, CS moyen, market value et contrat.",
          caption: "Fiche joueur · valeur & stats",
          width: 1885,
          height: 833,
        },
      ],
    },

    /* ===== 2. REPLAY-SERVICE — microservice lié à Garden ===== */
    {
      id: "replay-service",
      index: "02",
      name: "Replay-service",
      kind: "Microservice Python",
      year: "2026",
      status: "",
      tagline:
        "Un service Python qui lit un replay .rofl et en sort le scoreboard, prêt pour Prisma.",
      // Relie cette fiche à Garden : une ligne est tracée au scroll.
      linkedTo: "garden",
      linkLabel: "se branche à Garden",
      description: [
        "Replay-service est un service Python indépendant (FastAPI + CLI, package lol_replay_stats) qui lit un fichier replay .rofl de League of Legends et en extrait automatiquement le scoreboard, formaté pour remplir directement des lignes Prisma PlayerMatchStats.",
        "Le but est concret : éviter à l'admin de saisir les stats d'un custom à la main. Il upload le .rofl, le service renvoie les 10 lignes (5 BLUE / 5 RED) avec champion, K/D/A, CS, gold, dégâts, vision, durée et vainqueur.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "CLI · lol-stats",
        "lol_replay_stats",
        "ROFL / ROFL2",
        "Pydantic",
      ],
      highlights: [
        {
          title: "parser.py",
          detail:
            "Lit le header ROFL/ROFL2 d'un replay et en extrait le JSON de métadonnées.",
        },
        {
          title: "stats.py",
          detail:
            "Enrichit les données brutes : KDA, CS/min, gold/min, kill participation, damage share…",
        },
        {
          title: "api.py & cli.py",
          detail:
            "Une API minimale (GET /health, POST /replays) exposée par « lol-stats serve --port 8000 », et la commande « lol-stats parse game.rofl » pour parser un replay directement en ligne de commande (--raw, -o pour la sortie).",
        },
        {
          title: "Intégration Garden",
          detail:
            "Depuis le détail d'un match custom, un bouton « Importer .rofl » POST le fichier vers la route Next.js admin /api/admin/replays/parse, qui proxy vers le service (REPLAY_SERVICE_URL). L'UI pré-remplit les 10 lignes, puis la mutation tRPC match.recordResult écrit le MatchGame et les 10 PlayerMatchStats en une seule transaction Prisma.",
        },
        {
          title: "Découplé par design",
          detail:
            "Service stateless et optionnel : sans lui le site tourne, on perd juste l'import automatique des stats.",
        },
      ],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/Amirormir/replay-service",
        },
      ],
    },

    /* ===== 3. BOT DISCORD — projet à part, branché à l'écosystème ===== */
    {
      id: "bot-discord",
      index: "03",
      name: "Bot Discord",
      logo: "/logos/logo-loli.jpg",
      logoWidth: 735,
      logoHeight: 645,
      backdrop: "/logos/logo-loli.jpg",
      kind: "Bot · Node.js",
      year: "2025 — aujourd'hui",
      status: "En production",
      tagline:
        "Un bot Discord modulaire : queue 5v5 custom, équilibrage d'équipes et rating Glicko-2.",
      // Projet indépendant, mais relié à l'écosystème Garden (customs & rating).
      linkedTo: "garden",
      linkLabel: "partage customs & rating avec Garden",
      description: [
        "Projet à part entière : un bot Discord modulaire qui anime un serveur de joueurs et organise les parties customs 5v5, avec son propre système de classement. Architecture nette en handlers / services / models / controllers / routes, persistance MongoDB via Mongoose.",
        "Il forme un satellite de Garden : ses customs et son rating partagent le vocabulaire et les tiers de la ligue, et une couche d'intégration expose une API pour résoudre les matchs.",
      ],
      stack: [
        "Node.js",
        "discord.js 14",
        "MongoDB",
        "Mongoose",
        "Express",
        "Glicko-2",
        "axios",
      ],
      highlights: [
        {
          title: "Queue 5v5 custom",
          detail:
            "File d'attente interactive (boutons + menus) : sélection de rôle (Top, Jungle, Mid, ADC, Support, Fill) et niveau 1-5 pour l'équilibrage. Commandes !custom start / stop / reset / reroll.",
        },
        {
          title: "Team builder",
          detail:
            "Un algorithme de backtracking compose deux équipes équilibrées selon les rôles et les niveaux des joueurs présents dans la queue.",
        },
        {
          title: "Rating Glicko-2",
          detail:
            "Rating Glicko-2 interne traduit en score 0-100 et 7 tiers au thème jardin (Seed, Sprout, Bloom, Thorn, Crown, Eden, Heaven), sous-divisés III → I, avec 10 games de placement.",
        },
        {
          title: "API d'intégration",
          detail:
            "Une couche eloIntegration et des routes Express (POST /matches/resolve) résolvent un match et mettent à jour les ratings — le pont avec l'écosystème Garden.",
        },
        {
          title: "Animation de serveur",
          detail:
            "Modération d'images sur utilisateurs surveillés, réponses aléatoires, templates de messages avec @everyone, reaction-roles et tickets.",
        },
      ],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/Amirormir/bot-discord",
        },
      ],
      media: [
        {
          src: "/projects/bot1.png",
          alt: "Message Discord du bot : classement 5v5 custom des joueurs par rating, avec tiers (Thorn, Bloom), winrate et stats.",
          caption: "Leaderboard 5v5 · tiers & rating",
          width: 480,
          height: 445,
        },
        {
          src: "/projects/bot2.png",
          alt: "Message Discord du bot : liste des commandes (queue 5v5, stats & classement, administration ELO).",
          caption: "Commandes · queue, stats & ELO",
          width: 540,
          height: 515,
        },
      ],
    },

    /* ===== 4. BTS TIERLIST — side-project ===== */
    {
      id: "bts-tierlist",
      index: "04",
      name: "BTS Tierlist",
      logo: "/logos/logo-arirang.png",
      logoWidth: 596,
      logoHeight: 370,
      kind: "Side-project",
      year: "2026",
      status: "Pour le fun",
      tagline:
        "Arirang : une SPA pour classer et noter en ligne les 14 titres du nouvel album de BTS.",
      description: [
        "Le pas de côté qui fait du bien : Arirang, une single-page app pour classer et noter les 14 titres de l'album ARIRANG de BTS (sorti le 20 mars 2026), directement en ligne.",
        "Pas de backend, pas de monorepo ? juste une interface soignée qui donne envie de glisser des titres et de débattre des classements. Le projet plaisir entre deux gros chantiers.",
      ],
      stack: [
        "React 19",
        "Vite 8",
        "Tailwind 4",
        "Framer Motion",
        "@dnd-kit",
      ],
      highlights: [
        {
          title: "Tierlist drag & drop",
          detail:
            "On glisse les titres dans des tiers S/A/B/C/D/F, avec des animations fluides signées Framer Motion et @dnd-kit.",
        },
        {
          title: "Notes & moyenne",
          detail:
            "Chaque titre se note sur 10 en étoiles, et la moyenne de l'album se calcule automatiquement.",
        },
        {
          title: "Direction artistique",
          detail:
            "SPA premium au thème noir/vermillon : orbes ambiantes, typographie coréenne verticale et marquee animé.",
        },
      ],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/Amirormir/arirang",
        },
      ],
      media: [
        {
          src: "/projects/arirang1.png",
          alt: "Interface tierlist d'Arirang : rangs S à F vides à remplir, titres non classés de l'album et typographie coréenne verticale.",
          caption: "Tierlist · rangs S → F",
          width: 1662,
          height: 831,
        },
        {
          src: "/projects/arirang2.png",
          alt: "Onglet Notes d'Arirang : note moyenne 8.2/10 et notation par étoiles de chaque titre de l'album.",
          caption: "Notes · moyenne d'album",
          width: 988,
          height: 789,
        },
      ],
    },
  ],

  /* --- Contact ------------------------------------------------------------ */
  contact: {
    eyebrow: "04 — Contact",
    title: "On en parle ?",
    intro:
      "Un projet, une opportunité, ou juste envie d'échanger sur l'un de ces chantiers.",
    links: [
      // TODO: remplace par tes vrais liens.
      {
        label: "Email",
        value: "amir.iradi.dev@gmail.com",
        href: "mailto:amir.iradi.dev@gmail.com",
      },
      {
        label: "GitHub",
        value: "github.com/amirormir",
        href: "https://github.com/Amirormir",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/amir-iradi",
        href: "https://www.linkedin.com/in/amir-iradi-93343a296/",
      },
    ],
  },

  /* --- Pied de page ------------------------------------------------------- */
  footer: {
    
    note: "Grind",
  },
};

export default content;
