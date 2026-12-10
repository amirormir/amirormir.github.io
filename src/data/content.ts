/**
 * ============================================================================
 *  content.ts — SOURCE UNIQUE DE VÉRITÉ DU PORTFOLIO
 * ============================================================================
 *
 *  Tout le texte et toutes les données perso vivent ici. Aucune chaîne n'est
 *  écrite « en dur » dans les composants : pour changer le portfolio, tu ne
 *  modifies que ce fichier.
 *
 *  Le site est mis en scène comme le drop d'une capsule de vêtements :
 *  l'étiquette suspendue (toi), la capsule (les projets), les collabs (les
 *  entreprises) et le contact (la prochaine collab).
 *
 *  Structure :
 *    site         → métadonnées (titre d'onglet, langue, année)
 *    identity     → nom et rôle
 *    availability → les faits de l'alternance + le CV (imprimés sur l'étiquette)
 *    drop         → les mots de l'univers « drop » du hero (étiquette, souche…)
 *    nav          → entrées de navigation (ancre + libellé + index)
 *    about        → le dos de l'étiquette (phrase + paragraphes)
 *    work         → en-tête de la capsule + ordre du fil entre les pièces
 *    projects     → les pièces de la capsule (et le hors-série)
 *    vitrine(s)   → les pièces ouvertes, une page chacune (/projets/<id>)
 *    experience   → les collabs (entreprises) + la collab à venir
 *    contact      → bloc final : invite + liens cliquables
 *    footer       → mention de pied de page
 *
 *  Règle de couleur : les pièces sont toutes en blanc pur, sur leur étiquette
 *  comme dans l'index du hero ; le statut se lit en toutes lettres sur
 *  l'étiquette.
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/*  TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface NavItem {
  /** Ancre de la section (doit correspondre à l'id de la <section>). */
  id: string;
  /** Repère affiché sur l'axe de gauche, ex. "01". */
  index: string;
  /** Libellé court affiché dans la navigation. */
  label: string;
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
  /** Légende courte affichée sous la capture. */
  caption: string;
  /** Dimensions réelles du fichier (évite tout décalage de mise en page). */
  width: number;
  height: number;
}

/** Lien réel entre deux pièces de la capsule, dessiné sur le fil. */
export interface ProjectConnection {
  /** `id` de la pièce reliée. */
  to: string;
  /** L'interface qui relie vraiment les deux pièces (route, base…). */
  via: string;
  /** Une phrase qui dit ce qui passe par ce lien. */
  label: string;
}

export interface Project {
  /** Identifiant unique (sert d'ancre et de cible pour `connection`). */
  id: string;
  /** Numéro de la pièce, ex. "01" (ou "HS" pour le hors-série). */
  index: string;
  /** Nom du projet. */
  name: string;
  /** Logo imprimé sur l'étiquette de la pièce. Chemin depuis /public. */
  logo?: string;
  /** Dimensions réelles du logo (pour next/image, évite la déformation). */
  logoWidth?: number;
  logoHeight?: number;
  /** Logo clair (blanc) : on l'inverse pour l'imprimer en noir. */
  logoInvert?: boolean;
  /** Nature de la pièce, ex. "Projet phare". */
  kind: string;
  /** Année ou période. */
  year: string;
  /** Statut, imprimé en toutes lettres sur l'étiquette. Vide → rien. */
  status: string;
  /** Accroche d'une ligne. */
  tagline: string;
  /** Paragraphes de description, rangés dans l'étiquette d'entretien. */
  description: string[];
  /** Composition : les briques de la stack. */
  stack: string[];
  /** Points forts détaillés (architecture, features…). */
  highlights: ProjectHighlight[];
  /** Liens optionnels (repo…). Laisse vide [] si rien. */
  links: ProjectLink[];
  /** Captures d'écran (affichées en gris, en couleur quand on les regarde). */
  media?: ProjectMedia[];
  /** Lien réel vers une autre pièce de la capsule. */
  connection?: ProjectConnection;
  /** Fiche technique dessinée quand la pièce n'a pas de capture. */
  spec?: {
    input: string;
    steps: string[];
    output: string;
    /** Légende et colonnes du gabarit de sortie dessiné. */
    caption: string;
    columns: string[];
    /** L'exemple dessiné dans le gabarit : une partie fictive, camp par camp. */
    sample: { team: string; rows: string[][] }[];
  };
  /** Sachet scellé : la pièce est privée, on n'en montre pas l'intérieur. */
  sealed?: {
    title: string;
    note: string;
  };
  /** Pièce hors-série : présentée à part, sans fil. */
  horsSerie?: boolean;
}

/** Une vraie session filmée : vidéo muette en boucle et son affiche. */
export interface ScreenMedia {
  /** Vidéo WebM (VP9), chemin depuis /public. */
  video: string;
  /** Affiche : une image de la même session (sert aussi sans mouvement). */
  poster: string;
  /** Dimensions réelles de la vidéo (évite tout décalage de mise en page). */
  width: number;
  height: number;
  /** Ce que montre la session, pour qui ne la voit pas. */
  alt: string;
}

/** Un look : un moment du produit, nommé et légendé. */
export interface VitrineLook extends ScreenMedia {
  name: string;
  /** Une à deux phrases : ce qu'on y voit. */
  caption: string;
}

/** Un fait d'usage daté, imprimé sur l'étiquette de suivi. */
export interface UsageFact {
  /** Ligne de l'étiquette, ex. "Appels serveur". */
  label: string;
  /** Le chiffre, ex. "1,16 M". */
  value: string;
  /** Ce qu'il compte, et quand. */
  detail: string;
}

/** La vitrine d'une pièce : la pièce une fois ouverte, à /projets/<id>. */
export interface Vitrine {
  /** `id` de la pièce de la capsule (sert d'adresse). */
  project: string;
  /** Description de la page (moteurs de recherche, partage). */
  description: string;
  /** Libellé du lien depuis la capsule. */
  cta: string;
  /** L'écran qui sort du sachet : un téléphone ou une fenêtre de navigateur. */
  screen: ScreenMedia & {
    kind: "telephone" | "navigateur";
    /** Adresse affichée dans la barre du navigateur. */
    address?: string;
  };
  /** L'autocollant blanc posé sur le sachet. */
  sticker: { title: string; note: string };
  /** La ligne « Échantillon » de l'étiquette. */
  sample: string;
  /** La preuve : deux faits d'usage datés. */
  proof: UsageFact[];
  /** Action principale, sous la preuve. */
  action: { label: string; href: string };
  /** Les moments du produit, filmés. */
  looks: VitrineLook[];
  /** Les coutures de l'étiquette d'entretien : des choix d'ingénierie chiffrés.
   *  Sans elles, la vitrine reprend les points forts de la pièce. */
  care?: ProjectHighlight[];
  /** La mention des données, sous chaque look. */
  data: string;
}

export interface ContactLink {
  /** Type, ex. "GitHub", "Email". */
  label: string;
  /** Texte cliquable lisible. */
  value: string;
  /** URL ou mailto:. */
  href: string;
}

/** Les faits de l'alternance, imprimés sur l'étiquette du hero. */
export interface Availability {
  /** Ligne de l'étiquette, ex. "Alternance". */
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
  /** Langages et frameworks principaux. */
  stack: string;
  /** Téléchargement du CV (fichier servi depuis /public). */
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
  /** Intitulé du poste. */
  role: string;
  /** Nom complet de l'entreprise. */
  company: string;
  /** Nom court, affiché dans « IRADI × … ». */
  brand: string;
  /** Ville / site. Optionnel. */
  location?: string;
  /** Période affichée, ex. "mai 2025 — aujourd'hui". */
  period: string;
  /** Durée totale mise en avant, ex. "16 mois". Optionnel. */
  duration?: string;
  /** Nature du contrat, ex. "Stage puis alternance". */
  contract: string;
  /** Résumé d'une à deux phrases. */
  summary: string;
  /** Réalisations concrètes, en liste. */
  achievements: string[];
  /** Technologies utilisées. */
  stack: string[];
  /** Le sujet en quelques mots, repris en bas du hero. */
  topic?: string;
  /** Depuis quand, dit court pour le hero. */
  since?: string;
  /** Collab en cours : imprimée en blanc pur (sinon gris chiné). */
  current?: boolean;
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
  };
  availability: Availability;
  /** Les mots de l'univers « drop » du hero. */
  drop: {
    /** Impression ton sur ton derrière l'étiquette. */
    print: string;
    /** Saison imprimée près du code-barres. */
    edition: string;
    /** Deuxième ligne de l'étiquette tissée (sous le nom). */
    origin: string;
    /** Libellés de l'étiquette d'entretien (un par fait de l'alternance). */
    care: {
      duration: string;
      rhythm: string;
      school: string;
      stack: string;
      start: string;
    };
    /** Référence imprimée sous le code-barres. */
    code: string[];
    /** Petite ligne de la souche détachable (le CV). */
    stubNote: string;
    /** Bouton qui retourne l'étiquette. */
    flip: { toBack: string; toFront: string };
    /** Légende de la liste des pièces, en bas à gauche. */
    capsule: string;
    /** Lien vers le contact, en contour (la collab à venir), sur deux lignes. */
    next: { lead: string; slot: string };
  };
  nav: NavItem[];
  /** Le dos de l'étiquette. */
  about: {
    statement: string;
    paragraphs: string[];
    focus: { label: string; value: string };
  };
  work: {
    title: string;
    intro: string;
    /** Titre du schéma qui relie les pièces. */
    threadTitle: string;
    /** Ordre des pièces sur le fil (ids des projets). */
    thread: string[];
    /** Titre du bloc hors-série. */
    horsSerie: string;
    /** Libellés des étiquettes de pièce. */
    labels: {
      composition: string;
      status: string;
      care: string;
      linked: string;
    };
  };
  projects: Project[];
  /** Libellés communs aux vitrines. */
  vitrine: {
    looks: string;
    care: string;
    composition: string;
    interfaces: string;
    sources: string;
    sample: string;
    proof: string;
    back: string;
    next: string;
    pause: string;
    play: string;
  };
  vitrines: Vitrine[];
  experience: {
    title: string;
    intro: string;
    labels: {
      current: string;
      archive: string;
      achievements: string;
      composition: string;
      /** Les lignes de l'étiquette d'entretien de chaque collab. */
      state: string;
      role: string;
      location: string;
      period: string;
      duration: string;
      contract: string;
    };
    items: ExperienceItem[];
    /** L'emplacement vide : la collab à venir. */
    next: {
      title: string;
      label: string;
      /** Les termes de l'alternance, sur l'étiquette pas encore cousue. */
      terms: { label: string; value: string }[];
      action: string;
    };
  };
  contact: {
    title: string;
    intro: string;
    links: ContactLink[];
  };
  footer: {
    note: string;
  };
  /** Libellés d'interface (navigation, menu, retour en haut). */
  ui: {
    mainNav: string;
    capsuleNav: string;
    menu: string;
    close: string;
    top: string;
  };
}

/* -------------------------------------------------------------------------- */
/*  CONTENU                                                                    */
/* -------------------------------------------------------------------------- */

/** Le temps passé chez Equans Ineo : de mai 2025 au 31 octobre 2026. */
const dureeEquans = "18 mois";

export const content: Content = {
  /* --- Métadonnées du site ------------------------------------------------ */
  site: {
    title: "IRADI Amir — Développeur Full-Stack & IA | Alternance Montpellier",
    description: `Développeur Full-Stack & IA à Montpellier, ${dureeEquans} d'expérience chez Equans Ineo. Recherche une alternance de 24 mois, disponible immédiatement. React, Node.js, TypeScript, Python.`,
    lang: "fr",
    year: "2026",
  },

  /* --- Identité ----------------------------------------------------------- */
  identity: {
    name: "IRADI Amir",
    role: "Développeur Full-Stack & IA",
  },

  /* --- Alternance (imprimée sur l'étiquette) ------------------------------ */
  availability: {
    status: "Alternance",
    role: "Développeur Full-Stack & IA",
    duration: "24 mois",
    start: "Disponible immédiatement",
    rhythm: "3 sem. entreprise / 1 sem. école",
    school: "Mastère IA, Dev & Data · IPSSI",
    stack: "TypeScript · Next.js · Node · Python",
    cv: {
      label: "Télécharger le CV",
      href: "/CV_Amir_IRADI.pdf",
      fileName: "CV-Amir-IRADI-Developpeur-Full-Stack-IA.pdf",
    },
  },

  /* --- L'univers « drop » du hero ----------------------------------------- */
  drop: {
    print: "Drop 26",
    edition: "Drop 2026",
    origin: "Montpellier · 34",
    care: {
      duration: "Taille",
      rhythm: "Coupe",
      school: "École",
      stack: "Composition",
      start: "Statut",
    },
    code: ["IA-0034", "ALT-2026"],
    stubNote: "Détacher ici · PDF",
    flip: { toBack: "Voir le dos", toFront: "Voir l'avant" },
    capsule: "La capsule Garden",
    next: { lead: "Prochaine collab :", slot: "la tienne" },
  },

  /* --- Navigation --------------------------------------------------------- */
  nav: [
    { id: "drop", index: "00", label: "Le drop" },
    { id: "capsule", index: "01", label: "La capsule" },
    { id: "collabs", index: "02", label: "Les collabs" },
    { id: "contact", index: "03", label: "Contact" },
  ],

  /* --- Le dos de l'étiquette ---------------------------------------------- */
  about: {
    statement: "J'aime les projets où l'architecture compte",
    paragraphs: [
      "Développeur full-stack, je passe le plus clair de mon temps à relier des choses : un site à un service, une base à un temps réel, une idée à une interface qui la rend évidente.",
      "Je travaille surtout en TypeScript sur l'écosystème Next.js, avec une vraie appétence pour les systèmes distribués, le temps réel et la donnée. Quand un problème demande un autre outil (Python, un bot, une file de jobs), je vais le chercher.",
    ],
    focus: { label: "Focus", value: "Full-stack · Temps réel · Data" },
  },

  /* --- La capsule (projets) ----------------------------------------------- */
  work: {
    title: "La capsule Garden",
    intro:
      "Garden et ses satellites forment une seule capsule : le replay-service, le bot Discord et TCGarden s'y branchent par de vraies interfaces. BTS Tierlist est le hors-série, le pas de côté qui fait du bien.",
    threadTitle: "Comment les pièces se tiennent",
    thread: ["replay-service", "garden", "bot-discord", "tcgarden"],
    horsSerie: "Hors-série",
    labels: {
      composition: "Composition",
      status: "Statut",
      care: "Lire l'étiquette d'entretien",
      linked: "Relié à",
    },
  },

  projects: [
    /* ===== 01. GARDEN — la pièce centrale ===== */
    {
      id: "garden",
      index: "01",
      name: "Garden",
      logo: "/logos/logo-garden.png",
      logoWidth: 1024,
      logoHeight: 1024,
      logoInvert: true,
      kind: "Projet phare",
      year: "2023 — aujourd'hui",
      status: "Hébergement en pause",
      tagline:
        "Un Transfermarkt pour une ligue amateur League of Legends : l'écosystème complet.",
      description: [
        "Garden est une plateforme web qui traite une ligue amateur de League of Legends comme une vraie compétition : valeurs des joueurs, marché des transferts, classements, matchs, stats et un draft en temps réel. C'est le cœur de l'écosystème.",
        "L'ensemble vit dans un monorepo Turborepo + pnpm : le site (apps/web), un serveur temps réel dédié au draft (apps/realtime), et des packages partagés (base de données, moteur de draft, types et config) réutilisés partout.",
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
        // La fiche joueur (garden2.png) revient avec une capture aux stats
        // remplies : celle-ci n'affiche que des zéros.
      ],
    },

    /* ===== 02. REPLAY-SERVICE — microservice branché à Garden ===== */
    {
      id: "replay-service",
      index: "02",
      name: "Replay-service",
      kind: "Microservice Python",
      year: "2026",
      status: "",
      tagline:
        "Un service Python qui lit un replay .rofl et en sort le scoreboard, prêt pour Prisma.",
      connection: {
        to: "garden",
        via: "POST /replays",
        label: "Garden lui envoie le replay, il renvoie les 10 lignes de stats",
      },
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
      // Le dépôt replay-service est privé : le lien pointe vers le parseur public.
      links: [
        {
          label: "GitHub · lol-replay-stats",
          href: "https://github.com/Amirormir/lol-replay-stats",
        },
      ],
      spec: {
        input: "game.rofl",
        steps: [
          "parser.py · header ROFL / ROFL2 → JSON",
          "stats.py · KDA, CS/min, gold/min, KP",
        ],
        output: "10 lignes PlayerMatchStats · 5 BLUE / 5 RED",
        caption: "Exemple de sortie · partie fictive, une ligne par joueur",
        columns: ["Champion", "K/D/A", "CS", "Gold", "Dégâts", "Vision"],
        // Partie inventée pour l'exemple, sans joueur réel : les totaux se
        // répondent (29 kills bleus = 29 morts rouges, et inversement 17).
        sample: [
          {
            team: "Blue",
            rows: [
              ["Ornn", "2/3/11", "201", "11,2k", "14,8k", "19"],
              ["Vi", "6/4/12", "164", "11,6k", "16,1k", "34"],
              ["Ahri", "9/2/8", "226", "13,4k", "24,7k", "22"],
              ["Jinx", "11/3/7", "251", "14,9k", "29,3k", "17"],
              ["Thresh", "1/5/21", "38", "8,1k", "7,6k", "71"],
            ],
          },
          {
            team: "Red",
            rows: [
              ["Darius", "4/6/3", "188", "10,4k", "17,9k", "14"],
              ["Lee Sin", "3/7/6", "141", "9,2k", "12,3k", "29"],
              ["Syndra", "5/5/6", "214", "11,1k", "21,4k", "18"],
              ["Kai'Sa", "4/6/7", "233", "11,8k", "18,6k", "15"],
              ["Nautilus", "1/5/10", "29", "6,9k", "5,2k", "58"],
            ],
          },
        ],
      },
    },

    /* ===== 03. BOT DISCORD — Loli, branché à Garden et à TCGarden ===== */
    {
      id: "bot-discord",
      index: "03",
      name: "Bot Discord",
      kind: "Bot · Node.js",
      year: "2025 — aujourd'hui",
      status: "En production",
      tagline:
        "Un bot Discord modulaire : queue 5v5 custom, équilibrage d'équipes et rating Glicko-2.",
      connection: {
        to: "garden",
        via: "MongoDB partagée",
        label:
          "Garden lit les customs du bot : queues, matchs et stats des joueurs",
      },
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
            "Une couche eloIntegration et des routes Express (POST /matches/resolve) résolvent un match et mettent à jour les ratings : le pont avec l'écosystème Garden.",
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

    /* ===== 04. TCGARDEN — le jeu de cartes du serveur ===== */
    {
      id: "tcgarden",
      index: "04",
      name: "TCGarden",
      kind: "Jeu web · Next.js",
      year: "2026",
      status: "Hébergement en pause",
      tagline:
        "Le jeu de cartes à collectionner du serveur Garden : chaque carte est un membre.",
      connection: {
        to: "bot-discord",
        via: "/api/bot/v1",
        label: "Loli lit le jeu par son API pour le publier sur Discord",
      },
      description: [
        "TCGarden est un jeu de cartes à collectionner en ligne, réservé aux membres du serveur Discord Garden (environ 220). Chaque carte est une personne du serveur : on ouvre des boosters, on complète son herbier, on échange, on joue aux mini-jeux et à Nuit blanche, un rogue-lite qui se joue avec ses propres cartes.",
        "Gratuit et privé pour toujours : aucun paiement, aucune publicité, aucun tracker. La connexion passe par Discord et l'appartenance au serveur est revérifiée toutes les 24 h.",
      ],
      stack: [
        "Next.js 16",
        "TypeScript",
        "PostgreSQL",
        "Drizzle ORM",
        "Better Auth · Discord",
        "Zod",
        "GSAP",
        "Motion",
        "Tailwind 4",
        "Vitest",
        "Playwright",
        "Cloudinary",
      ],
      highlights: [
        {
          title: "Tirages côté serveur",
          detail:
            "Tirages, prix et gains sont calculés côté serveur, dans des transactions. Les chances exactes sont publiées sur une page du site.",
        },
        {
          title: "Équilibrage mesuré",
          detail:
            "Des scripts ouvrent un million de boosters sur le catalogue réel pour contrôler les taux, et font jouer des nuits entières au moteur de Nuit blanche avant chaque version.",
        },
        {
          title: "Ouverture de booster",
          detail:
            "Le sachet se déchire en suivant le doigt ou la souris. La page tient dans un budget JS de 180 ko gzip, avec un mode animations réduites complet.",
        },
        {
          title: "Nuit blanche",
          detail:
            "Un rogue-lite versionné, joué avec ses cartes : capacités, bénédictions, boss, défi de la semaine, et un wiki pour tout expliquer.",
        },
        {
          title: "Branché à Discord",
          detail:
            "Connexion Discord, webhook d'annonces, et le bot Loli qui publie des GIF du site (!vitrine, !carte, !booster) grâce à l'API /api/bot/v1.",
        },
        {
          title: "Testé jusqu'au build",
          detail:
            "Tests unitaires et d'intégration avec Vitest, parcours Playwright sur mobile et ordinateur, et un vrai build de production testé pour vérifier que la connexion de dev y est fermée.",
        },
      ],
      links: [],
      sealed: {
        title: "Scellé",
        note: "Réservé aux membres du serveur Garden. Les cartes sont de vraies personnes : elles restent dans le jeu.",
      },
    },

    /* ===== HS. BTS TIERLIST — le hors-série ===== */
    {
      id: "bts-tierlist",
      index: "HS",
      name: "BTS Tierlist",
      logo: "/logos/logo-arirang.png",
      logoWidth: 596,
      logoHeight: 370,
      kind: "Side-project",
      year: "2026",
      status: "Pour le fun",
      horsSerie: true,
      tagline:
        "Arirang : une SPA pour classer et noter en ligne les 14 titres du nouvel album de BTS.",
      description: [
        "Le pas de côté qui fait du bien : Arirang, une single-page app pour classer et noter les 14 titres de l'album ARIRANG de BTS (sorti le 20 mars 2026), directement en ligne.",
        "Pas de backend, pas de monorepo : juste une interface soignée qui donne envie de glisser des titres et de débattre des classements. Le projet plaisir entre deux gros chantiers.",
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
          src: "/projects/arirang2.png",
          alt: "Onglet Notes d'Arirang : note moyenne 8.2/10 et notation par étoiles de chaque titre de l'album.",
          caption: "Notes · moyenne d'album",
          width: 988,
          height: 789,
        },
        {
          src: "/projects/arirang1.png",
          alt: "Interface tierlist d'Arirang : rangs S à F vides à remplir, titres non classés de l'album et typographie coréenne verticale.",
          caption: "Tierlist · rangs S → F",
          width: 1662,
          height: 831,
        },
      ],
    },
  ],

  /* --- Les vitrines : les pièces ouvertes ---------------------------------- */
  vitrine: {
    looks: "Les looks",
    care: "Comment c'est cousu",
    composition: "Composition",
    interfaces: "Interfaces",
    sources: "Sources",
    sample: "Échantillon",
    proof: "Étiquette de suivi",
    back: "Retour à la capsule",
    next: "La suite",
    pause: "Pause",
    play: "Lecture",
  },

  // Les chiffres d'usage sont datés et viennent de sources vérifiables :
  // le relevé de la saison 1 des customs (Garden, figé dans le dépôt) et
  // l'usage de l'hébergement du jeu (TCGarden, novembre 2026).
  vitrines: [
    {
      project: "garden",
      description:
        "Garden, la plateforme d'une ligue amateur League of Legends : marché des transferts, classement, matchs et stats, à parcourir dans une démo figée.",
      cta: "Ouvrir la pièce",
      screen: {
        kind: "navigateur",
        address: "amirormir.github.io/projets/garden/demo",
        video: "/projets/garden/visite.webm",
        poster: "/projets/garden/visite.webp",
        width: 960,
        height: 600,
        alt: "Visite de Garden dans un navigateur : le marché des joueurs et ses trois plus grosses cotes, puis la fiche du joueur fictif ZeroPulse, sa valeur et son pool de champions.",
      },
      sticker: {
        title: "Échantillon",
        note: "Ligue fictive, données de démonstration.",
      },
      sample: "Ligue de démo",
      proof: [
        {
          label: "Joueurs",
          value: "61",
          detail: "classés en saison 1 des customs, relevé du 13 mai 2026",
        },
        {
          label: "Participations",
          value: "1 316",
          detail: "aux parties 5v5 de cette même saison",
        },
      ],
      action: { label: "Ouvrir la démo", href: "/projets/garden/demo/" },
      looks: [
        {
          name: "Le match",
          caption:
            "La fiche d'un match en trois games : les rosters, puis le tableau de chaque game, kills, gold et dégâts, joueur par joueur.",
          video: "/projets/garden/match.webm",
          poster: "/projets/garden/match.webp",
          width: 960,
          height: 600,
          alt: "Dans Garden, la fiche du match Astral Wolves contre Crimson Nova, gagné 2 à 1 : les rosters, puis le tableau des games 1, 2 et 3.",
        },
        {
          name: "Le classement",
          caption:
            "Le classement du split, avec bilans, maps et points, puis le calendrier des matchs de la saison.",
          video: "/projets/garden/classement.webm",
          poster: "/projets/garden/classement.webp",
          width: 960,
          height: 600,
          alt: "Dans Garden, le classement du split Spring 2026 et ses cinq équipes fictives, puis la page des matchs.",
        },
        {
          name: "Les stats",
          caption:
            "Les statistiques de la saison, calculées depuis les drafts et les replays : le tableau des joueurs, filtré rôle par rôle.",
          video: "/projets/garden/stats.webm",
          poster: "/projets/garden/stats.webp",
          width: 960,
          height: 600,
          alt: "Dans Garden, la page des statistiques : le tableau des joueurs de la saison, filtré sur le rôle mid, puis jungle, puis tous les rôles.",
        },
      ],
      data: "Session réelle filmée en local · ligue fictive",
      care: [
        {
          title: "La cote, game après game",
          detail:
            "Chaque game donne au joueur une note sur 100, tirée de son replay et pondérée selon son rôle. Sa valeur marchande bouge ensuite sous quatre forces (ancrage, élan, régularité, garde-fou), toujours entre 10 et 150 M.",
        },
        {
          title: "Un draft au format pro",
          detail:
            "La séquence compétitive en 20 étapes, bans et picks en deux phases comme en LCK et en LEC, à 30 secondes par étape. Un serveur Socket.io dédié tient l'état dans Redis et l'écrit de façon atomique.",
        },
        {
          title: "Des replays hors de Vercel",
          detail:
            "Un replay .rofl dépasse la limite de 4,5 Mo des fonctions Vercel : le navigateur l'envoie directement au microservice Python, avec un ticket signé HMAC-SHA256 valable 5 minutes.",
        },
        {
          title: "Deux bases, deux usages",
          detail:
            "PostgreSQL et Prisma, 28 modèles, pour la ligue officielle ; MongoDB pour les customs du serveur Discord : saison 2, ELO, tiers, MVP et ACE.",
        },
        {
          title: "Une API typée",
          detail:
            "18 routers tRPC et 134 procédures, 70 lectures et 64 écritures, typées du serveur jusqu'au composant.",
        },
        {
          title: "Testé là où ça compte",
          detail:
            "288 tests sur 16 fichiers : le moteur de draft (44), la note et la valeur des joueurs, les transferts, les contrats et les cotes des paris.",
        },
      ],
    },
    {
      project: "tcgarden",
      description:
        "TCGarden, le jeu de cartes à collectionner du serveur Discord Garden : boosters, herbier, Nuit blanche. Sessions réelles filmées avec des cartes fictives.",
      cta: "Ouvrir le sachet",
      screen: {
        kind: "telephone",
        video: "/projets/tcgarden/ouverture.webm",
        poster: "/projets/tcgarden/ouverture.webp",
        width: 600,
        height: 1298,
        alt: "Ouverture d'un booster doré sur téléphone : le sachet se déchire du doigt, puis cinq cartes fictives se retournent, de la peu commune à la mythique.",
      },
      sticker: {
        title: "Échantillon",
        note: "Cartes fictives, session filmée en local.",
      },
      sample: "Cartes fictives",
      // Le fait d'usage daté d'abord ; le public n'est pas un usage, il le cadre.
      proof: [
        {
          label: "Appels serveur",
          value: "1,16 M",
          detail: "en novembre 2026, sur l'hébergement du jeu",
        },
        {
          label: "Réservé à",
          value: "~220",
          // Relevé dans le PRODUCT.md de TCGarden, écrit le 2026-11-08 (« environ 220 »).
          detail: "membres du serveur Discord Garden en novembre 2026, seuls admis à jouer",
        },
      ],
      action: { label: "Voir les looks", href: "#looks" },
      looks: [
        {
          name: "L'herbier",
          caption:
            "La collection et ses filtres, puis la fiche d'une carte dorée : son reflet holographique suit le pointeur.",
          video: "/projets/tcgarden/herbier.webm",
          poster: "/projets/tcgarden/herbier.webp",
          width: 560,
          height: 1212,
          alt: "Sur téléphone, la collection de cartes fictives défile, puis la fiche de la carte dorée Vieux Chêne s'ouvre et son reflet holographique bouge.",
        },
        {
          name: "Nuit blanche",
          caption:
            "Le rogue-lite qui se joue avec ses propres cartes : on garde une bénédiction, on ouvre une porte, puis l'équipe se bat seule contre les vagues d'ombres.",
          video: "/projets/tcgarden/nuit-blanche.webm",
          poster: "/projets/tcgarden/nuit-blanche.webp",
          width: 560,
          height: 1212,
          alt: "Une partie de Nuit blanche sur téléphone : choix d'une bénédiction, choix de la porte Combat, puis la vague se joue seule jusqu'à « Vague gagnée ».",
        },
        {
          name: "La graine du jour",
          caption:
            "Le mini-jeu quotidien : la graine s'ouvre, les Éclats tombent et la série du jour commence.",
          video: "/projets/tcgarden/graine.webm",
          poster: "/projets/tcgarden/graine.webp",
          width: 560,
          height: 1212,
          alt: "Sur la page Jeux, la graine surprise s'ouvre : vingt Éclats gagnés, un premier jour de série, et la mission du jour se coche.",
        },
      ],
      data: "Session réelle filmée en local · cartes fictives",
    },
  ],

  /* --- Les collabs (expérience) ------------------------------------------- */
  experience: {
    title: "Les collabs",
    intro: `${dureeEquans} chez Equans Ineo, en stage puis en alternance, à construire une plateforme de supervision IoT utilisée en production sur des parcs photovoltaïques.`,
    labels: {
      current: "En cours",
      archive: "Archive",
      achievements: "Réalisations",
      composition: "Composition",
      state: "État",
      role: "Poste",
      location: "Lieu",
      period: "Période",
      duration: "Durée",
      contract: "Contrat",
    },
    items: [
      {
        id: "equans",
        role: "Développeur full-stack & IoT",
        company: "Equans Ineo MPLR",
        brand: "Equans Ineo",
        location: "Montpellier",
        period: "mai 2025 — octobre 2026",
        duration: dureeEquans,
        contract: "Stage, puis contrat d'apprentissage",
        summary:
          "Conception et développement de bout en bout d'une plateforme de supervision IoT pour parcs photovoltaïques : tableaux de bord temps réel, carte interactive, gestion des alertes et visualisation de données techniques, utilisée par les techniciens et les administrateurs.",
        achievements: [
          "Architecture backend : API REST, authentification JWT et gestion des rôles ; intégration des données capteurs et de services tiers (GPS, météo, géolocalisation).",
          "Conteneurisation des applications avec Docker et participation au déploiement sur l'infrastructure serveur.",
          "Développement d'un assistant IA 100 % local pour interroger la documentation technique interne (une centaine de documents) : RAG avec Llama 3 (8B) servi par Ollama et base vectorielle ChromaDB, sans dépendance à un service cloud.",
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
          "Ollama (Llama 3)",
          "ChromaDB",
          "RAG",
        ],
        topic: "Supervision IoT photovoltaïque",
      },
      {
        id: "herbo-services",
        role: "Développeur web",
        company: "Herbo Services",
        brand: "Herbo Services",
        period: "juin — août 2024",
        contract: "Stage",
        summary:
          "Audit des besoins avec les équipes, puis conception et mise en ligne d'un site web opérationnel.",
        achievements: [],
        stack: ["HTML", "CSS", "JavaScript", "PHP"],
      },
    ],
    next: {
      title: "Iradi × ta boîte",
      label: "Prochaine collab : la tienne",
      terms: [
        { label: "Contrat", value: "Alternance · 24 mois" },
        { label: "Rythme", value: "3 semaines entreprise / 1 semaine école" },
        { label: "Début", value: "Dès maintenant" },
      ],
      action: "On en parle",
    },
  },

  /* --- Contact ------------------------------------------------------------ */
  contact: {
    title: "On en parle ?",
    intro:
      "Un projet, une opportunité, ou juste envie d'échanger sur l'un de ces chantiers.",
    links: [
      {
        label: "Email",
        value: "amir.iradi.dev@gmail.com",
        href: "mailto:amir.iradi.dev@gmail.com",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/amir-iradi",
        href: "https://www.linkedin.com/in/amir-iradi-93343a296/",
      },
      {
        label: "GitHub",
        value: "github.com/amirormir",
        href: "https://github.com/Amirormir",
      },
    ],
  },

  /* --- Pied de page ------------------------------------------------------- */
  footer: {
    note: "Grind",
  },

  /* --- Libellés d'interface ----------------------------------------------- */
  ui: {
    mainNav: "Navigation principale",
    capsuleNav: "Pièces de la capsule",
    menu: "Menu",
    close: "Fermer",
    top: "Retour en haut",
  },
};

export default content;
