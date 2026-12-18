import type { L } from "./i18n";

/** Base de connaissances de « Mon copain Reborn » : intentions détectées par mots-clés. */

export type BotLink = { label: L; href: string };
export type BotReply = { id: string; text: L; links?: BotLink[] };

const P = { label: { fr: "Voir nos projets", en: "See our work" }, href: "/projets/" };
const S = { label: { fr: "Nos services", en: "Our services" }, href: "/services/" };
const START = { label: { fr: "Démarrer un projet", en: "Start a project" }, href: "/demarrer-un-projet/" };
const AG = { label: { fr: "Découvrir l'agence", en: "Meet the agency" }, href: "/agence/" };

export const WELCOME: BotReply = {
  id: "welcome",
  text: {
    fr: "Salut ! Moi c'est ton copain Reborn, je suis là pour t'aider. Tu cherches un service, un projet, ou tu veux lancer le tien ?",
    en: "Hey! I'm your buddy Reborn, here to help. Looking for a service, a project, or want to kick off your own?",
  },
};

export const QUICK: { label: L; intent: string }[] = [
  { label: { fr: "Voir les projets", en: "See the work" }, intent: "projects" },
  { label: { fr: "Nos services", en: "Our services" }, intent: "services" },
  { label: { fr: "Combien ça coûte ?", en: "How much does it cost?" }, intent: "pricing" },
  { label: { fr: "Démarrer un projet", en: "Start a project" }, intent: "start" },
];

export const REPLIES: Record<string, BotReply> = {
  greeting: {
    id: "greeting",
    text: {
      fr: "Hello ! Ravi de te croiser ici. Dis-moi ce qui t'amène : un nouveau logo, une refonte complète, un site ? Je t'oriente direct.",
      en: "Hello! Great to see you here. Tell me what brings you: a new logo, a full rebrand, a website? I'll point you the right way.",
    },
    links: [S, P],
  },
  services: {
    id: "services",
    text: {
      fr: "On a 6 expertises qui marchent main dans la main : stratégie de marque, identité visuelle, naming, direction artistique, site web & digital, et contenu & réseaux sociaux. Tu peux en prendre une seule ou tout le combo pour une renaissance complète.",
      en: "We have 6 areas of expertise that work hand in hand: brand strategy, visual identity, naming, art direction, website & digital, and content & social media. Pick just one, or the full combo for a complete rebirth.",
    },
    links: [S, START],
  },
  pricing: {
    id: "pricing",
    text: {
      fr: "Bonne question, et je vais être cash : ça dépend de ton projet. Pour te donner un ordre d'idée, un naming ou une identité pour une jeune marque démarre autour de 5 000 €, une refonte complète (stratégie + identité + site) se situe plutôt entre 10 000 et 25 000 €, et les grands projets vont au-delà. Le mieux, c'est de nous décrire ton besoin : tu reçois un devis précis sous 48h, sans engagement.",
      en: "Good question, and I'll be straight with you: it depends on your project. As a rough guide, naming or an identity for a young brand starts around €5,000, a full rebrand (strategy + identity + website) is usually between €10,000 and €25,000, and large projects go beyond. The best move is to describe what you need: you'll get a precise quote within 48 hours, no strings attached.",
    },
    links: [START],
  },
  timeline: {
    id: "timeline",
    text: {
      fr: "Côté délais, compte en moyenne 3 à 5 semaines pour un naming, 6 à 10 semaines pour une identité visuelle complète et 6 à 12 semaines pour un site. Si tu es pressé, dis-le nous dans le formulaire, on sait accélérer sans bâcler.",
      en: "Timing-wise, count on average 3 to 5 weeks for naming, 6 to 10 weeks for a complete visual identity and 6 to 12 weeks for a website. In a hurry? Tell us in the form, we know how to speed up without cutting corners.",
    },
    links: [START],
  },
  process: {
    id: "process",
    text: {
      fr: "Notre méthode tient en 4 étapes : Découverte (on apprend à te connaître), Stratégie (on fixe le cap), Création (on construit tout le système) et Lancement (on te livre tout et on t'accompagne). Simple, clair, et tu sais toujours où on en est.",
      en: "Our method has 4 steps: Discovery (we get to know you), Strategy (we set the course), Creation (we build the whole system) and Launch (we hand everything over and support you). Simple, clear, and you always know where things stand.",
    },
    links: [{ label: { fr: "Voir le process", en: "See the process" }, href: "/services/" }],
  },
  projects: {
    id: "projects",
    text: {
      fr: "On a accompagné une fintech, un restaurant, une marque de cosmétiques, un club de foot, un hôtel, une marque de mode et plein d'autres. Mes coups de cœur ? L'étape Rose, une identité de course caritative sur 24h, du maillot au magazine, et le Racing Club Chambéry, une saison d'affiches de match et un media day. Va jeter un œil !",
      en: "We've worked with a fintech, a restaurant, a cosmetics brand, a football club, a hotel, a fashion label and many more. My favourites? L'étape Rose, an identity for a 24-hour charity race, from jersey to magazine, and Racing Club Chambéry, a season of match posters and a media day. Go take a look!",
    },
    links: [
      P,
      { label: { fr: "L'étape Rose", en: "L'étape Rose" }, href: "/projets/etape-rose/" },
      { label: { fr: "Racing Club Chambéry", en: "Racing Club Chambéry" }, href: "/projets/racing-club-chambery/" },
    ],
  },
  etapeRose: {
    id: "etapeRose",
    text: {
      fr: "L'étape Rose, c'est une course cycliste caritative de 24h en relais au Mans, au profit de la recherche contre le cancer du sein. On en a fait une vraie marque de compétition : un rose qui a du nerf, un logotype de paddock, et tout un système du maillot au magazine. C'est un projet conceptuel de fin d'études.",
      en: "L'étape Rose is a 24-hour charity cycling relay in Le Mans, raising funds for breast cancer research. We turned it into a true competition brand: a pink with grit, a paddock-style logotype, and a whole system from jersey to magazine. It's a concept project from a final-year school project.",
    },
    links: [{ label: { fr: "Voir l'étude de cas", en: "View the case study" }, href: "/projets/etape-rose/" }],
  },
  rcChambery: {
    id: "rcChambery",
    text: {
      fr: "Le Racing Club Chambéry, c'est un club de Régional 2 de la Ligue de football de Nouvelle-Aquitaine, fondé en 1971. On l'accompagne depuis la saison 2025/26 : affiches de match, résultats du week-end et un media day de 912 photos. Le fil rouge ? Un titrage gothique, le bandeau « Fierté et Honneur » et le blason pomme de pin.",
      en: "Racing Club Chambéry is a Régional 2 club in the Nouvelle-Aquitaine football league, founded in 1971. We've been working with them since the 2025/26 season: match posters, weekend results and a 912-photo media day. The common thread? Blackletter titles, the “Fierté et Honneur” banner and the pine cone crest.",
    },
    links: [{ label: { fr: "Voir l'étude de cas", en: "View the case study" }, href: "/projets/racing-club-chambery/" }],
  },
  team: {
    id: "team",
    text: {
      fr: "Reborn, c'est une équipe resserrée de seniors : stratégie, design, digital et direction artistique. Ceux que tu rencontres sont ceux qui créent, pas d'intermédiaire. Et on a une ambition : ouvrir nos portes aux talents qui n'ont pas toujours eu leur chance dans la créa.",
      en: "Reborn is a tight team of senior people: strategy, design, digital and art direction. The people you meet are the people who create, no middlemen. And we have an ambition: to open our doors to talents who haven't always had their chance in the creative world.",
    },
    links: [AG],
  },
  start: {
    id: "start",
    text: {
      fr: "Trop bien, j'adore cette énergie ! Remplis le formulaire en 2 minutes (nom, email, type de projet, budget) et l'équipe revient vers toi sous 48h. Pas besoin d'un brief parfait, on t'aide à le construire.",
      en: "Love the energy! Fill in the form in 2 minutes (name, email, project type, budget) and the team will get back to you within 48 hours. No need for a perfect brief, we'll help you build it.",
    },
    links: [START],
  },
  contact: {
    id: "contact",
    text: {
      fr: "Tu peux nous écrire à contact@reborn-agency.com, nous appeler au +33 1 84 60 12 34, ou passer nous voir au 12 rue de la Renaissance, Paris 11e. On est aussi sur Instagram, LinkedIn, Behance et X.",
      en: "You can email us at contact@reborn-agency.com, call +33 1 84 60 12 34, or drop by at 12 rue de la Renaissance, Paris 11th. We're also on Instagram, LinkedIn, Behance and X.",
    },
    links: [{ label: { fr: "Page contact", en: "Contact page" }, href: "/demarrer-un-projet/" }],
  },
  identity: {
    id: "identity",
    text: {
      fr: "Un logo, c'est bien. Une identité complète, c'est mieux : logo, couleurs, typos, motifs et charte graphique pour que ta marque soit reconnaissable partout. C'est notre spécialité.",
      en: "A logo is good. A complete identity is better: logo, colours, typefaces, patterns and guidelines so your brand is recognisable everywhere. That's our speciality.",
    },
    links: [{ label: { fr: "Identité visuelle", en: "Visual identity" }, href: "/services/#identite" }, START],
  },
  naming: {
    id: "naming",
    text: {
      fr: "Trouver le bon nom, c'est un sport ! On explore des centaines de pistes, on vérifie qu'il sonne bien dans plusieurs langues et qu'il est disponible (marque et nom de domaine). Tu repars avec un nom fort et son histoire.",
      en: "Finding the right name is a sport! We explore hundreds of routes, check it sounds right in several languages and is available (trademark and domain). You leave with a strong name and its story.",
    },
    links: [{ label: { fr: "Le naming", en: "Naming" }, href: "/services/#naming" }],
  },
  website: {
    id: "website",
    text: {
      fr: "Côté digital, on conçoit des sites et des applis rapides, élégants et pensés pour convertir : UX, design, développement et SEO. Comme ce site, d'ailleurs !",
      en: "On the digital side, we design fast, elegant websites and apps built to convert: UX, design, development and SEO. Like this website, by the way!",
    },
    links: [{ label: { fr: "Site web & Digital", en: "Website & Digital" }, href: "/services/#digital" }],
  },
  social: {
    id: "social",
    text: {
      fr: "Pour les réseaux, on définit ta ligne éditoriale, on crée des templates et des contenus qui te ressemblent, et on te donne les outils pour publier en autonomie.",
      en: "For social media, we define your editorial line, create templates and content that look like you, and give you the tools to post on your own.",
    },
    links: [{ label: { fr: "Contenu & Réseaux", en: "Content & Social" }, href: "/services/#contenu" }],
  },
  thanks: {
    id: "thanks",
    text: {
      fr: "Avec plaisir ! Je reste dans le coin si tu as d'autres questions.",
      en: "My pleasure! I'll stick around if you have any other questions.",
    },
  },
  bye: {
    id: "bye",
    text: { fr: "À très vite ! Et n'oublie pas : toute marque peut renaître.", en: "See you soon! And remember: every brand can be reborn." },
  },
  fallback: {
    id: "fallback",
    text: {
      fr: "Bonne question ! Je te propose de jeter un œil à nos services ou de démarrer un projet, l'équipe te répondra en détail.",
      en: "Good question! Have a look at our services or start a project, and the team will answer you in detail.",
    },
    links: [S, START],
  },
};

const RULES: [string, string[]][] = [
  ["etapeRose", ["etape rose", "rose", "velo", "cycl", "course", "maillot"]],
  ["rcChambery", ["chambery", "racing", "foot", "soccer", "affiche", "poster", "media day", "gameday", "match"]],
  ["start", ["demarrer", "commencer", "lancer", "travailler avec", "bosser avec", "start", "begin", "kick off", "work with", "hire"]],
  ["pricing", ["prix", "tarif", "cout", "coute", "combien", "budget", "devis", "cher", "price", "pricing", "cost", "quote", "how much", "expensive", "rate"]],
  ["timeline", ["delai", "combien de temps", "duree", "semaine", "rapide", "urgent", "quand", "how long", "timeline", "deadline", "weeks", "fast", "when"]],
  ["process", ["process", "methode", "etape", "deroule", "comment ca marche", "comment vous travaillez", "method", "steps", "how do you work", "workflow"]],
  ["contact", ["contact", "email", "mail", "telephone", "tel", "adresse", "joindre", "appeler", "phone", "address", "call", "reach", "where"]],
  ["team", ["equipe", "qui etes", "fondateur", "fondatrice", "createur", "team", "who are", "founder", "people"]],
  ["naming", ["naming", "nom de marque", "trouver un nom", "nommer", "name"]],
  ["identity", ["logo", "identite", "charte", "graphique", "identity", "guidelines", "visual"]],
  ["website", ["site", "web", "digital", "appli", "application", "app", "ux", "seo", "website"]],
  ["social", ["reseau", "instagram", "linkedin", "tiktok", "contenu", "social", "content", "post"]],
  ["projects", ["projet", "realisation", "portfolio", "reference", "exemple", "client", "work", "case", "project", "example"]],
  ["services", ["service", "prestation", "offre", "proposez", "faites", "expertise", "offer", "what do you do", "services"]],
  ["thanks", ["merci", "thanks", "thank", "top", "super", "genial", "cool", "parfait", "great", "awesome"]],
  ["bye", ["au revoir", "bye", "a plus", "ciao", "bonne journee", "see you"]],
  ["greeting", ["salut", "bonjour", "bonsoir", "hello", "coucou", "hey", "yo", "hi"]],
];

export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9€ ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function detectIntent(input: string): string {
  const text = ` ${normalize(input)} `;
  let best = "fallback";
  let bestScore = 0;
  RULES.forEach(([intent, kws], order) => {
    let score = 0;
    for (const k of kws) {
      const short = k.length <= 3;
      const hit = short ? text.includes(` ${k} `) : text.includes(k);
      if (hit) score += k.includes(" ") ? 2 : 1;
    }
    // départage léger par ordre de priorité
    const weighted = score > 0 ? score + (RULES.length - order) * 0.001 : 0;
    if (weighted > bestScore) {
      bestScore = weighted;
      best = intent;
    }
  });
  return best;
}
