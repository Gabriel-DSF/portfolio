/* =====================================================================
   data.js : TOUT LE CONTENU DU SITE EST ICI
   ---------------------------------------------------------------------
   Tu modifies ce fichier, le site se met à jour tout seul.
   - Un texte entre crochets [comme ça] est un trou à compléter :
     il s’affiche en pointillés sur le site tant que tu ne l’as pas remplacé.
   - Pour ajouter un élément (expérience, projet, veille…), copie un bloc
     { ... }, colle-le à la suite (n’oublie pas la virgule) et modifie-le.
   - Pour supprimer un élément, efface son bloc { ... }.
   - Un lien dont href est "" n’est pas affiché.
   - Pour cacher les pointillés des trous : highlightTodos: false
   ===================================================================== */

const ICON = {
  site: "fa-solid fa-arrow-up-right-from-square",
  code: "fa-brands fa-github",
  doc: "fa-solid fa-file-lines",
};

const SITE = {
  highlightTodos: true,

  /* ---------- Identité (accueil) ---------- */
  name: "Gabriel Da Silva",
  handle: "gabriel", // affiché dans la barre du haut et au centre du schéma
  role: "Étudiant BTS SIO option SISR",
  status: "en alternance chez Saint-Gobain",
  pitch:
    "Je me forme à l’administration des systèmes et des réseaux : maintenir, sécuriser et faire évoluer une infrastructure informatique fiable.",
  photo: "./src/photoporto.png",
  photoAlt: "Portrait de Gabriel Da Silva",
  buttons: [
    { label: "Voir mes projets", href: "#projets", style: "solid" },
    { label: "Me contacter", href: "#contact", style: "outline" },
  ],
  // Lignes tapées dans le terminal de l’accueil (ok: true = affiché en vert)
  terminal: [
    { cmd: "whoami", out: "gabriel_da_silva" },
    { cmd: "cat formation.txt", out: "bts_sio, option sisr" },
    { cmd: "uptime", out: "alternance chez saint-gobain", ok: true },
  ],

  // Libellés du menu (le menu se construit selon les sections présentes dans index.html)
  nav: {
    presentation: "presentation",
    experience: "experience",
    projets: "projets",
    veille: "veille",
    contact: "contact",
  },

  /* ---------- Présentation ---------- */
  presentation: {
    title: "Présentation",
    paragraphs: [
      "Étudiant en BTS SIO option SISR (Solutions d’Infrastructure, Systèmes et Réseaux), je prépare mon diplôme en alternance chez Saint-Gobain.",
      "J’ai toujours été intéressé par les technologies de l’information et de la communication, en particulier par les systèmes et les réseaux.",
      "mes objectifs sont de devenir un professionnel compétent dans le domaine de l’administration des systèmes et des réseaux, capable de concevoir, déployer et maintenir des infrastructures informatiques sécurisées et performantes.",
    ],
    diagramCaption: "",
    // Parcours de formation
    formation: [
      {
        period: "2026 – 2028",
        title: "BTS SIO option SISR",
        place: "IRIS: Ecole d'informatique & numérique, Paris",
      },
      {
        period: "2020",
        title: "Bac Scientifique",
        place: "Lycée les Pierres Vives, Carrières-sur-Seine",
      },
    ],
    // Chaque groupe devient un nœud du schéma (6 à 8 groupes max pour rester lisible)
    skills: [
      {
        name: "Systèmes",
        items: ["Windows", "Linux", "Active Directory"],
      },
    { name: "Réseaux", items: ["Routage", "VLAN"] },
      { name: "Virtualisation", items: ["Virtualbox"] },
      { name: "Sécurité", items: ["Sauvegardes", "droits d’accès"] },
      { name: "Supervision", items: ["ServiceNow"] },
    ],
  },

  /* ---------- Expérience ---------- */
  experience: {
    title: "Expérience",
    items: [
      {
        period: "Août 2026 – Présent",
        role: "Support IT de proximité",
        company: "Saint-Gobain",
        place: "Tour Saint-Gobain, Courbevoie",
        summary:
          "Assurer le support informatique de proximité auprès des utilisateurs en diagnostiquant et résolvant les incidents matériels et logiciels. Participer à la maintenance du parc informatique, à la configuration des postes de travail et à l'accompagnement des utilisateurs dans leur environnement numérique.",
        missions: [
          "Gestion des comptes Active Directory",
          "Support utilisateurs et traitement de tickets",
          "Déploiement et maintenance de postes",
        ],
        tools: ["ServiceNow", "Active Directory", "Microsoft 365"],
      },
      {
        period: "Mai 2025 – Décembre 2025",
        role: "Responsable adjoint fleuriste",
        company: "Atelier Fleurie",
        place: "Levallois-Perret",
        summary:
          "Assurer la gestion de l’équipe et la coordination des plannings. Participer à l’organisation de l’espace de vente et à la mise en place des produits.",
        missions: [
          "Coordination des plannings et gestion de 5 collaborateurs",
          "Organisation de l’espace de vente",
        ],
      },
      {
        period: "Septembre 2024 – Avril 2025",
        role: "Responsable fleuriste",
        company: "Au nom de la rose",
        place: "Puteaux",
        summary:
          "Gestion de l’équipe et des stocks, mise en place de vitrines attractives et suivi des ventes.",
        missions: [
          "Conception et mise en place de vitrines attractives",
          "Formation et encadrement d'une équipe de 3 collaborateurs",
          "Gestion des stocks et des fournisseurs",
        ],
      },
      /* Pour ajouter un stage ou un autre poste, copie le bloc ci-dessus. */
    ],
  },

  /* ---------- Projets ---------- */
  projets: {
    title: "Projets",
    intro:
      "Projets du BTS et projets personnels, du réseau au développement web.",
    allLabel: "Tous",
    items: [
      // category sert de filtre : un texte ("BTS SIO") ou plusieurs, en liste (["BTS SIO", "Développement"]).
      // image: "" affiche une icône à la place d’une capture.
      {
        slug: "infrastructure-ad",
        category: "BTS SIO",
        title: "[Titre du projet SISR]",
        description:
          "[À compléter : contexte, ce que tu as mis en place, résultat obtenu]",
        image: "",
        imageAlt: "",
        tags: ["[Technologie 1]", "[Technologie 2]"],
        links: [
          { type: "doc", label: "Documentation", href: "" },
          { type: "code", label: "Code", href: "" },
        ],
      },
      {
        slug: "projet-reseau",
        category: ["BTS SIO", "Développement"],
        title: "Malaware",
        description: "Site de prévention qui simule trois malwares sans aucun risque",
        image: "./src/malaware.png",
        imageAlt: "",
        tags: ["HTML","CSS","JavaScript"],
         links: [
          {
            type: "site",
            label: "Voir le site",
            href: "https://kiouky.github.io/Malaware/",
          },
          {
            type: "code",
            label: "Code",
            href: "https://github.com/Kiouky/Malaware",
          },
        ],
      },
      {
        slug: "adminboard",
        category: "Développement",
        title: "Adminboard",
        description:
          "Maquette d’un réseau social fictif : structure, interface et choix d’ergonomie mis en avant.",
        image: "./src/adminboard.png",
        imageAlt: "Capture du tableau de bord Adminboard",
        tags: ["HTML", "CSS", "Grid"],
        links: [
          {
            type: "site",
            label: "Voir le site",
            href: "https://Gabriel-DSF.github.io/adminboard/",
          },
          {
            type: "code",
            label: "Code",
            href: "https://github.com/Gabriel-DSF/adminboard",
          },
        ],
      },
      {
        slug: "meteo",
        category: "Développement",
        title: "Application météo",
        description:
          "Intégration et gestion de données issues d’une API externe, affichées selon le lieu recherché.",
        image: "./src/meteteho.png",
        imageAlt: "Capture de l’application météo MeTeTeHo",
        tags: ["JavaScript", "API"],
        links: [
          {
            type: "site",
            label: "Voir le site",
            href: "https://Gabriel-DSF.github.io/Weather-app/",
          },
          {
            type: "code",
            label: "Code",
            href: "https://github.com/Gabriel-DSF/Weather-app",
          },
        ],
      },
      {
        slug: "etch-a-sketch",
        category: "Développement",
        title: "Etch A Sketch",
        description:
          "Une grille à dessiner pour maîtriser les fondamentaux de JavaScript et les interactions utilisateur.",
        image: "./src/etchasketch.png",
        imageAlt: "Capture de l’application Etch A Sketch",
        tags: ["JavaScript", "DOM"],
        links: [
          {
            type: "site",
            label: "Voir le site",
            href: "https://Gabriel-DSF.github.io/Etch-a-Sketch/",
          },
          {
            type: "code",
            label: "Code",
            href: "https://github.com/Gabriel-DSF/Etch-a-Sketch",
          },
        ],
      },
      {
        slug: "restaurant",
        category: "Développement",
        title: "Menu de restaurant",
        description:
          "Site multipage pour un bar, avec contenu et informations modifiés dynamiquement en JavaScript.",
        image: "./src/restaurant_page.png",
        imageAlt: "Capture du site de restaurant VA-11 HALL-A",
        tags: ["JavaScript", "Modules"],
        links: [
          {
            type: "site",
            label: "Voir le site",
            href: "https://Gabriel-DSF.github.io/RestaurantPage/",
          },
          {
            type: "code",
            label: "Code",
            href: "https://github.com/Gabriel-DSF/RestaurantPage",
          },
        ],
      },
      {
        slug: "to-do-it",
        category: "Développement",
        title: "To Do It!",
        description:
          "Application de tâches et de notes qui conserve les données de l’utilisateur grâce à la mémoire locale.",
        image: "./src/to_do_it.png",
        imageAlt: "Capture de l’application To Do It!",
        tags: ["JavaScript", "localStorage"],
        links: [
          {
            type: "site",
            label: "Voir le site",
            href: "https://Gabriel-DSF.github.io/todo-list/",
          },
          {
            type: "code",
            label: "Code",
            href: "https://github.com/Gabriel-DSF/todo-list",
          },
        ],
      },
      {
        slug: "chemin-du-cavalier",
        category: "Développement",
        title: "Le chemin du cavalier",
        description:
          "Algorithme de plus court chemin pour un cavalier sur un échiquier : graphes, parcours en largeur et structures de données.",
        image: "./src/chess.jpg",
        imageAlt: "Échiquier en bois avec des pièces noires et blanches",
        tags: ["JavaScript", "Algorithmes"],
        links: [
          { type: "code", label: "Code", href: "https://github.com/Gabriel-DSF/knighTravail" },
        ],
      },
    ],
  },

  /* ---------- Veille technologique ---------- */
  // Plusieurs sujets possibles : chaque sujet = un bloc { ... } dans "subjects".
  // Pour ajouter un 3e sujet, copie un bloc, change son id (unique, sans espace) et son contenu.
  veille: {
    title: "Veille technologique",
    intro:
      "Rester informé des évolutions qui touchent les infrastructures et la cybersécurité.",
    subjectLabel: "Sujet suivi",
    toolsTitle: "Outils de veille",
    sourcesTitle: "Sources suivies",
    // entriesTitle: "Mes notes de veille",
    autoTitle: "Dernières publications (automatique)",
    autoCount: 6, // nombre d’articles automatiques affichés par sujet
    feedsFile: "./veille.json",

    subjects: [
      {
        id: "voitureAuto", // identifiant unique : ne le change pas une fois les flux en place
        name: "Les véhicules autonomes", // texte du bouton et titre de la carte
        why: "Un véhicule autonome n'est pas simplement une voiture équipée de capteurs : c'est un véritable système informatique mobile qui doit communiquer, traiter des données et échanger des informations en permanence.",
        tools: [
          { name: "Feedly", url: "" },
          { name: "Alertes Google", url: "" },
        ],
        sources: [
          { name: "ADAS & autonomous Vehicle", url: "https://www.autonomousvehicleinternational.com" },
          { name: "The Guardian", url: "https://www.theguardian.com/technology/self-driving-cars" },
        ],
        /* Flux RSS lus chaque jour par la tâche GitHub : colle ici l’adresse RSS de tes sources.
           (Sur un site : cherche l’icône RSS, ou ajoute /feed ou /rss à l’adresse.) */
        feeds: [
          {
            name: "The Guardian",
            url: "https://www.theguardian.com/technology/self-driving-cars/rss",
          }, // à vérifier
          {
            name: "ADAS & autonomous Vehicle",
            url: "https://www.autonomousvehicleinternational.com/feed",
          },
        ],
        // // Tes notes écrites à la main
        // entries: [
        //   {
        //     date: "[JJ/MM/AAAA]",
        //     title: "[Titre de l’article ou de l’actualité]",
        //     source: "[Source]",
        //     url: "",
        //     summary: "[À compléter : ce que tu en retiens, en deux phrases]",
        //   },
        // ],
      },
      {
        id: "Linux",
        name: "Linux",
        why: "Linux est un système d’exploitation libre et open source, utilisé dans de nombreux domaines, des serveurs aux appareils embarqués. Il est essentiel de suivre son évolution pour comprendre les nouvelles fonctionnalités, les mises à jour de sécurité et les tendances dans le monde de l’informatique.",
        tools: [
          { name: "Feedly", url: "" },
          { name: "Alertes Google", url: "" },
        ],
        sources: [{ name: "Linux insider", url: "https://www.linuxinsider.com" },
          { name: "Linux journal", url: "https://www.linuxjournal.com" }
        ],
        feeds: [{ name: "Linux insider", url: "https://www.linuxinsider.com/rss-feed" },
          { name: "Linux journal", url: "https://www.linuxjournal.com/node/feed" }
        ],
        // entries: [
        //   {
        //     date: "[JJ/MM/AAAA]",
        //     title: "[Titre de l’article ou de l’actualité]",
        //     source: "[Source]",
        //     url: "",
        //     summary: "[À compléter]",
        //   },
        // ],
      },
    ],
  },

  /* ---------- Contact ---------- */
  contact: {
    title: "Établir la connexion.",
    intro: "Une question, une opportunité, une collaboration ? Écrivez-moi.",
    terminalTitle: "ssh gabriel@contact",
    links: [
      {
        icon: "fa-solid fa-envelope",
        label: "dasilvaf.gabriel@gmail.com",
        href: "mailto:dasilvaf.gabriel@gmail.com",
      },
      {
        icon: "fa-solid fa-phone",
        label: "06 76 78 14 37",
        href: "tel:+33676781437",
      },
      {
        icon: "fa-brands fa-github",
        label: "github.com/Gabriel-DSF",
        href: "https://github.com/Gabriel-DSF",
      },
      { icon: "fa-brands fa-linkedin", label: "LinkedIn", href: "" }, // colle ton lien pour l’afficher
    ],
  },

  footer: "© 2026 Gabriel Da Silva",
};
