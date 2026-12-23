import type { L } from "./i18n";

export const CONTACT = {
  email: "contact@reborn-agency.com",
  phone: "+33 1 84 60 12 34",
  phoneHref: "+33184601234",
  address: { fr: "12 rue de la Renaissance, 75011 Paris", en: "12 rue de la Renaissance, 75011 Paris, France" } as L,
  // Comptes à renseigner : les liens mènent pour l'instant à l'accueil de chaque réseau
  socials: [
    { name: "Instagram", href: "https://instagram.com/" },
    { name: "LinkedIn", href: "https://linkedin.com/" },
    { name: "Behance", href: "https://behance.net/" },
    { name: "X", href: "https://x.com/" },
  ],
};

export const NAV: { href: string; label: L }[] = [
  { href: "/", label: { fr: "Accueil", en: "Home" } },
  { href: "/projets/", label: { fr: "Projets", en: "Work" } },
  { href: "/services/", label: { fr: "Services", en: "Services" } },
  { href: "/agence/", label: { fr: "L'agence", en: "Agency" } },
];

export const CTA_LABEL: L = { fr: "Démarrer un projet", en: "Start a project" };

/**
 * Logos de la section « Ils nous font confiance » (fichiers dans public/logos/, SVG ou PNG transparent).
 * Chemins écrits en entier, sans gabarit, pour que l'aperçu claude.ai les retrouve.
 * Tant que la liste est vide, la section affiche les noms des projets.
 */
export const CLIENT_LOGOS: { name: string; src: string }[] = [];

export const HOME = {
  /** Titre en trois morceaux : à la ligne sur mobile, d'un seul tenant sur ordinateur */
  title: [
    { fr: "On fait", en: "We bring" },
    { fr: "renaître", en: "brands back" },
    { fr: "les marques", en: "to life" },
  ],
  photo: { fr: "Trois cyclistes en maillot L'étape Rose, une identité signée Reborn", en: "Three riders in L'étape Rose jerseys, an identity by Reborn" },
  intro: { fr: "Agence de branding à Paris. Stratégie, identité, digital.", en: "Branding agency in Paris. Strategy, identity, digital." },
  seeWork: { fr: "Voir nos projets", en: "See our work" },
  /** Trois lignes qui s'allument quand le point azur a rempli l'écran */
  statement: [
    { fr: "Nouvelle image.", en: "New image." },
    { fr: "Nouvelle stratégie.", en: "New strategy." },
    { fr: "Nouvelle énergie.", en: "New energy." },
  ],
  promise: {
    fr: "Pour les entreprises qui veulent une marque à la hauteur de ce qu'elles deviennent.",
    en: "For companies that want a brand worthy of who they are becoming.",
  },
  featured: { fr: "Projets à la une", en: "Featured work" },
  allProjects: { fr: "Tous les projets", en: "All projects" },
  servicesTitle: { fr: "Nos services", en: "Our services" },
  allServices: { fr: "Découvrir nos services", en: "Explore our services" },
  trust: { fr: "Ils nous font confiance", en: "They trust us" },
};

export const PROJECTS_PAGE = {
  title: { fr: "Nos projets", en: "Our work" },
  filters: { fr: "Filtrer les projets par métier", en: "Filter projects by craft" },
};

export const SERVICES_PAGE = {
  title: { fr: "Six expertises pour faire renaître ta marque", en: "Six areas of expertise to bring your brand back to life" },
  hero: { fr: "Bannières L'étape Rose suspendues dans le village départ", en: "L'étape Rose banners hanging in the start village" },
  list: { fr: "Nos six services", en: "Our six services" },
  deliverables: { fr: "Ce que tu reçois", en: "What you get" },
  talk: { fr: "En parler avec nous", en: "Talk to us about it" },
  processTitle: { fr: "Comment on travaille", en: "How we work" },
  process: [
    {
      title: { fr: "Découverte", en: "Discovery" },
      text: {
        fr: "Ateliers, entretiens et audit : on comprend ton marché, tes clients et ce qui te rend unique.",
        en: "Workshops, interviews and audit: we get to know your market, your customers and what makes you unique.",
      },
      duration: { fr: "1 à 2 semaines", en: "1 to 2 weeks" },
    },
    {
      title: { fr: "Stratégie", en: "Strategy" },
      text: {
        fr: "Positionnement, plateforme de marque et territoire d'expression : le cap est fixé, noir sur blanc.",
        en: "Positioning, brand platform and creative territory: the direction is set, in black and white.",
      },
      duration: { fr: "2 semaines", en: "2 weeks" },
    },
    {
      title: { fr: "Création", en: "Creation" },
      text: {
        fr: "Pistes créatives, itérations et déclinaisons. On construit un système, pas seulement un logo.",
        en: "Creative routes, iterations and roll-outs. We build a system, not just a logo.",
      },
      duration: { fr: "3 à 6 semaines", en: "3 to 6 weeks" },
    },
    {
      title: { fr: "Lancement", en: "Launch" },
      text: {
        fr: "Guidelines, fichiers, formation des équipes et accompagnement au lancement. Ta marque est prête à vivre.",
        en: "Guidelines, files, team training and launch support. Your brand is ready to live.",
      },
      duration: { fr: "1 à 2 semaines", en: "1 to 2 weeks" },
    },
  ],
  faqTitle: { fr: "Questions fréquentes", en: "Frequently asked questions" },
  // À vérifier avant la mise en ligne : prix, délais et engagements doivent correspondre à la réalité de l'agence.
  faq: [
    {
      q: { fr: "Combien coûte un projet avec Reborn ?", en: "How much does a project with Reborn cost?" },
      a: {
        fr: "Ça dépend de ton projet. Pour te donner un ordre d'idée, un naming ou une identité pour une jeune marque démarre autour de 5 000 €, et une refonte complète (stratégie, identité et site) se situe plutôt entre 10 000 et 25 000 €. Décris-nous ton besoin : tu reçois un devis précis sous 48h, sans engagement.",
        en: "It depends on your project. As a rough guide, naming or an identity for a young brand starts around €5,000, and a full rebrand (strategy, identity and website) is usually between €10,000 and €25,000. Tell us what you need: you'll get a precise quote within 48 hours, no strings attached.",
      },
    },
    {
      q: { fr: "Combien de temps dure un projet ?", en: "How long does a project take?" },
      a: {
        fr: "Compte en moyenne 3 à 5 semaines pour un naming, 6 à 10 semaines pour une identité visuelle complète et 6 à 12 semaines pour un site. Tu es pressé ? Dis-le nous dans le formulaire, on sait accélérer sans bâcler.",
        en: "On average, count 3 to 5 weeks for naming, 6 to 10 weeks for a complete visual identity and 6 to 12 weeks for a website. In a hurry? Tell us in the form, we know how to speed up without cutting corners.",
      },
    },
    {
      q: { fr: "Comment se déroule un projet ?", en: "How does a project unfold?" },
      a: {
        fr: "En quatre temps : découverte, stratégie, création et lancement. Le planning, le budget et les étapes sont fixés dès le départ, et tu valides chaque étape avant qu'on passe à la suivante.",
        en: "In four steps: discovery, strategy, creation and launch. Schedule, budget and milestones are set from day one, and you approve each step before we move on to the next.",
      },
    },
    {
      q: { fr: "Vous travaillez avec des marques hors de France ?", en: "Do you work with brands outside France?" },
      a: {
        fr: "Oui. On travaille en français comme en anglais, et les ateliers peuvent se faire en visio. Tes livrables peuvent être préparés dans les deux langues si ta marque vit à l'international.",
        en: "Yes. We work in French and in English, and workshops can happen over video. Your deliverables can be prepared in both languages if your brand lives internationally.",
      },
    },
    {
      q: { fr: "Et après la livraison ?", en: "What happens after delivery?" },
      a: {
        fr: "Tu récupères tous les fichiers sources et ta charte graphique, prêts à l'emploi. Et on reste à tes côtés pour la suite : nouveaux supports, site, réseaux sociaux ou formation de tes équipes.",
        en: "You get all the source files and your brand guidelines, ready to use. And we stay by your side for what comes next: new materials, website, social media or training for your teams.",
      },
    },
  ],
};

export const AGENCY = {
  title: { fr: "Une marque n'est jamais figée. Elle peut toujours renaître", en: "A brand is never set in stone. It can always be reborn" },
  portraits: { fr: "Media day du Racing Club Chambéry", en: "Racing Club Chambéry media day" },
  portraitsLink: { fr: "Voir le projet", en: "View the project" },
  manifesto: {
    fr: "Trop de marques se ressemblent. Elles parlent fort mais ne disent rien. On croit qu'une marque peut toujours renaître : retrouver ce qui la rend unique, le dire avec clarté, et le montrer avec audace. On ne fait pas du joli. On fait du juste.",
    en: "Too many brands look alike. They speak loudly but say nothing. We believe a brand can always be reborn: rediscover what makes it unique, say it clearly, and show it boldly. We don't make things pretty. We make them right.",
  },
  story: [
    {
      fr: "Reborn est née d'une envie simple : aider les entreprises, les clubs et les marques de mode à retrouver ce qui les distingue, puis à le montrer partout, du logo au dernier post.",
      en: "Reborn started from a simple wish: to help companies, clubs and fashion brands find what sets them apart, then show it everywhere, from the logo to the latest post.",
    },
    {
      fr: "Une agence se construit aussi avec ses talents. Reborn veut ouvrir ses portes aux créatifs à qui on n'a pas encore donné leur chance.",
      en: "An agency is also built by its people. Reborn wants to open its doors to creatives who haven't been given their chance yet.",
    },
  ],
  mottoTitle: { fr: "Notre devise", en: "Our motto" },
  motto: [
    { fr: "On écoute.", en: "We listen." },
    { fr: "On ose.", en: "We dare." },
    { fr: "On fait renaître.", en: "We revive." },
  ],
  valuesTitle: { fr: "Nos valeurs", en: "Our values" },
  values: [
    { title: { fr: "Audace", en: "Boldness" }, text: { fr: "On ose les idées qui font la différence, jamais celles qui font juste du bruit.", en: "We dare ideas that make a difference, never those that only make noise." } },
    { title: { fr: "Clarté", en: "Clarity" }, text: { fr: "Un message simple vaut mieux qu'un discours brillant.", en: "A simple message beats a brilliant speech." } },
    { title: { fr: "Exigence", en: "High standards" }, text: { fr: "Chaque détail compte : un kerning, un mot, un délai.", en: "Every detail matters: a kerning, a word, a deadline." } },
    { title: { fr: "Créativité", en: "Creativity" }, text: { fr: "On invente avec méthode, sans jamais tomber dans la formule.", en: "We invent with method, never falling into formulas." } },
  ],
  teamTitle: { fr: "L'équipe", en: "The team" },
  team: [
    { name: "Hugo Lefèvre", role: { fr: "Fondateur & directeur de création", en: "Founder & creative director" }, photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop&q=80" },
    { name: "Léa Martin", role: { fr: "Stratège de marque", en: "Brand strategist" }, photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop&q=80" },
    { name: "Yanis Diallo", role: { fr: "Designer digital", en: "Digital designer" }, photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&q=80" },
    { name: "Camille Roux", role: { fr: "Directrice artistique", en: "Art director" }, photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop&q=80" },
  ],
  /** Pour les créatifs qui n'ont pas encore eu leur chance */
  join: { fr: "Tu crées, et on ne t'a pas encore donné ta chance ?", en: "You're a creative and no one has given you a chance yet?" },
  joinLink: { fr: "Écris-nous", en: "Write to us" },
  fieldTitle: { fr: "Nos projets sur le terrain", en: "Our work out in the field" },
};

export const CONTACT_PAGE = {
  title: { fr: "Démarrer un projet", en: "Start a project" },
  subtitle: {
    fr: "Quelques lignes suffisent. Pas besoin d'avoir un brief parfait : on est là pour t'aider à le construire. Réponse garantie sous 48h.",
    en: "A few lines are enough. No need for a perfect brief: we're here to help you build it. Guaranteed reply within 48 hours.",
  },
  fields: {
    name: { fr: "Nom complet", en: "Full name" },
    email: { fr: "Email", en: "Email" },
    company: { fr: "Nom de l'entreprise", en: "Company name" },
    type: { fr: "Type de projet", en: "Project type" },
    budget: { fr: "Budget", en: "Budget" },
    timeline: { fr: "Délai souhaité", en: "Desired timeline" },
    message: { fr: "Message", en: "Message" },
  },
  placeholders: {
    name: { fr: "Marie Dupont", en: "Jane Smith" },
    email: { fr: "marie@entreprise.com", en: "jane@company.com" },
    company: { fr: "Ton entreprise", en: "Your company" },
    message: { fr: "Parle-nous de ta marque, de tes objectifs et de ce qui te freine aujourd'hui.", en: "Tell us about your brand, your goals and what's holding you back today." },
    select: { fr: "Choisir…", en: "Choose…" },
  },
  types: [
    { fr: "Stratégie de marque", en: "Brand strategy" },
    { fr: "Identité visuelle", en: "Visual identity" },
    { fr: "Naming", en: "Naming" },
    { fr: "Direction artistique", en: "Art direction" },
    { fr: "Site web & Digital", en: "Website & Digital" },
    { fr: "Contenu & Réseaux sociaux", en: "Content & Social media" },
    { fr: "Refonte complète", en: "Full rebrand" },
  ],
  budgets: [
    { fr: "Moins de 5 000 €", en: "Under €5,000" },
    { fr: "5 000 - 10 000 €", en: "€5,000 - €10,000" },
    { fr: "10 000 - 25 000 €", en: "€10,000 - €25,000" },
    { fr: "Plus de 25 000 €", en: "Over €25,000" },
  ],
  timelines: [
    { fr: "Moins d'un mois", en: "Less than a month" },
    { fr: "1 à 3 mois", en: "1 to 3 months" },
    { fr: "3 à 6 mois", en: "3 to 6 months" },
    { fr: "Pas de date fixe", en: "No fixed date" },
  ],
  submit: { fr: "Envoyer ma demande", en: "Send my request" },
  sending: { fr: "Envoi…", en: "Sending…" },
  success: {
    fr: "Merci ! Ton message a bien été envoyé, on revient vers toi sous 48h.",
    en: "Thank you! Your message has been sent, we'll get back to you within 48 hours.",
  },
  again: { fr: "Envoyer une autre demande", en: "Send another request" },
  required: { fr: "Champ requis", en: "Required field" },
  invalidEmail: { fr: "Email invalide", en: "Invalid email" },
  contactTitle: { fr: "Nous contacter", en: "Contact us" },
  followUs: { fr: "Nous suivre", en: "Follow us" },
  hours: { fr: "Du lundi au vendredi, 9h - 19h", en: "Monday to Friday, 9am - 7pm" },
};

export const CLOSING = {
  title: { fr: "Prêt à faire renaître ta marque ?", en: "Ready to bring your brand back to life?" },
  sub: { fr: "Quelques lignes suffisent, on te répond sous 48 h.", en: "A few lines are enough, we reply within 48 hours." },
};

export const FOOTER = {
  services: { fr: "Services", en: "Services" },
  pages: { fr: "Pages", en: "Pages" },
  contact: { fr: "Contact", en: "Contact" },
  follow: { fr: "Nous suivre", en: "Follow us" },
  rights: { fr: "Tous droits réservés.", en: "All rights reserved." },
  legal: { fr: "Mentions légales", en: "Legal notice" },
  privacy: { fr: "Confidentialité", en: "Privacy" },
};

export const COMMON = {
  context: { fr: "Contexte", en: "Context" },
  challenge: { fr: "Problématique", en: "Challenge" },
  solution: { fr: "La solution Reborn", en: "The Reborn solution" },
  results: { fr: "Résultats", en: "Results" },
  gallery: { fr: "Galerie", en: "Gallery" },
  sector: { fr: "Secteur", en: "Sector" },
  year: { fr: "Année", en: "Year" },
  scope: { fr: "Périmètre", en: "Scope" },
  nextProject: { fr: "Projet suivant", en: "Next project" },
  viewProject: { fr: "Voir le projet", en: "View project" },
};
