import type { L } from "./i18n";

export const CONTACT = {
  email: "contact@reborn-agency.com",
  phone: "+33 1 84 60 12 34",
  phoneHref: "+33184601234",
  address: { fr: "12 rue de la Renaissance, 75011 Paris", en: "12 rue de la Renaissance, 75011 Paris, France" } as L,
  socials: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    behance: "https://behance.net/",
    x: "https://x.com/",
  },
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
  eyebrow: { fr: "Agence de branding · Paris", en: "Branding agency · Paris" },
  title: { fr: "On fait renaître les marques.", en: "We bring brands back to life." },
  subtitle: {
    fr: "Nouvelle image, nouvelle stratégie, nouvelle énergie. Reborn accompagne les entreprises ambitieuses qui veulent une marque à la hauteur de ce qu'elles deviennent.",
    en: "New image, new strategy, new energy. Reborn partners with ambitious companies that want a brand worthy of who they are becoming.",
  },
  seeWork: { fr: "Voir nos projets", en: "See our work" },
  trust: { fr: "Ils nous font confiance", en: "They trust us" },
  featured: { fr: "Nos projets phares", en: "Featured work" },
  featuredSub: { fr: "Trois marques, trois renaissances.", en: "Three brands, three rebirths." },
  allProjects: { fr: "Tous les projets", en: "All projects" },
  servicesTitle: { fr: "Nos services", en: "Our services" },
  servicesSub: {
    fr: "De la stratégie au dernier pixel, tout ce qu'il faut pour qu'une marque reparte de plus belle.",
    en: "From strategy to the last pixel, everything a brand needs to start again, stronger.",
  },
  allServices: { fr: "Tous les services", en: "All services" },
  manifestoLabel: { fr: "Manifeste", en: "Manifesto" },
  manifesto: {
    fr: "Trop de marques se ressemblent. Elles parlent fort mais ne disent rien. Chez Reborn, on croit qu'une marque peut toujours renaître : retrouver ce qui la rend unique, le dire avec clarté, et le montrer avec audace. On ne fait pas du joli. On fait du juste.",
    en: "Too many brands look alike. They speak loudly but say nothing. At Reborn, we believe a brand can always be reborn: rediscover what makes it unique, say it clearly, and show it boldly. We don't make things pretty. We make them right.",
  },
  statsTitle: { fr: "Les chiffres clés", en: "Key figures" },
  stats: [
    { value: 120, suffix: "+", label: { fr: "projets livrés", en: "projects delivered" } },
    { value: 12, suffix: "", label: { fr: "ans d'expérience", en: "years of experience" } },
    { value: 98, suffix: "%", label: { fr: "de clients satisfaits", en: "satisfied clients" } },
  ],
  testimonialsTitle: { fr: "Ce qu'ils disent de nous", en: "What our clients say" },
  testimonials: [
    {
      quote: {
        fr: "Reborn a compris notre métier en deux réunions. La nouvelle identité a changé la façon dont nos clients nous perçoivent, et dont on se perçoit nous-mêmes.",
        en: "Reborn understood our business in two meetings. The new identity changed how our clients see us, and how we see ourselves.",
      },
      name: "Claire Morel",
      role: { fr: "CEO, Orbe", en: "CEO, Orbe" },
    },
    {
      quote: {
        fr: "Un nom, une histoire, une carte : en trois mois, Maison Ardoise est devenue la table dont tout le quartier parle.",
        en: "A name, a story, a menu: in three months, Maison Ardoise became the table the whole neighbourhood talks about.",
      },
      name: "Julien Ferrand",
      role: { fr: "Chef et fondateur, Maison Ardoise", en: "Chef and founder, Maison Ardoise" },
    },
    {
      quote: {
        fr: "Exigeants, rapides et toujours disponibles. Ils nous ont aidés à assumer une image premium sans perdre notre âme.",
        en: "Demanding, fast and always available. They helped us embrace a premium image without losing our soul.",
      },
      name: "Inès Belkacem",
      role: { fr: "Directrice marketing, Lueur", en: "Marketing director, Lueur" },
    },
  ],
  finalCta: { fr: "Prêt à faire renaître ta marque ?", en: "Ready to bring your brand back to life?" },
  finalCtaSub: {
    fr: "Raconte-nous ton projet. On revient vers toi sous 48h avec une première lecture.",
    en: "Tell us about your project. We'll get back to you within 48 hours with a first take.",
  },
};

export const SERVICES_PAGE = {
  title: { fr: "Nos services", en: "Our services" },
  subtitle: {
    fr: "Six expertises qui se répondent, pour construire une marque cohérente du premier mot à la dernière publication.",
    en: "Six complementary areas of expertise to build a consistent brand, from the first word to the last post.",
  },
  deliverables: { fr: "Livrables", en: "Deliverables" },
  examples: { fr: "Exemples", en: "Examples" },
  youGet: { fr: "Ce que vous obtenez", en: "What you get" },
  processTitle: { fr: "Notre process", en: "Our process" },
  processSub: {
    fr: "Une méthode claire en quatre temps, pour avancer vite sans rien laisser au hasard.",
    en: "A clear four-step method, to move fast without leaving anything to chance.",
  },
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
  faqSub: {
    fr: "Les réponses aux questions qu'on nous pose le plus souvent. Il en manque une ? Écris-nous.",
    en: "Answers to the questions we hear most often. Missing one? Drop us a line.",
  },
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
  title: { fr: "L'agence", en: "The agency" },
  subtitle: {
    fr: "Reborn est née d'une conviction simple : une marque n'est jamais figée. Elle peut toujours repartir, plus forte et plus juste.",
    en: "Reborn was born from a simple belief: a brand is never set in stone. It can always start again, stronger and truer.",
  },
  storyLabel: { fr: "Notre histoire", en: "Our story" },
  storyTitle: { fr: "Une agence pour celles et ceux qui veulent repartir", en: "An agency for those ready to start again" },
  story: [
    {
      fr: "Reborn a été fondée à Paris par des créatifs passés par les agences, les studios et les directions marketing. Partout, le même constat : des marques qui se ressemblent, des process interminables et des créations déconnectées du business.",
      en: "Reborn was founded in Paris by creatives with backgrounds in agencies, studios and marketing departments. Everywhere, the same observation: brands that look alike, endless processes and creative work disconnected from business.",
    },
    {
      fr: "On a voulu faire autrement : une équipe resserrée, des seniors à chaque étape, et une obsession pour la clarté. Aujourd'hui, on accompagne des grands groupes, des organisations sportives, des marques de mode et des entrepreneurs qui ont décidé de passer un cap.",
      en: "We wanted to do things differently: a tight team, senior people at every step, and an obsession with clarity. Today we work with large groups, sports organisations, fashion brands and entrepreneurs who have decided to level up.",
    },
    {
      fr: "Et parce qu'une agence se construit aussi avec ses talents, Reborn s'engage à ouvrir ses portes à celles et ceux qui n'ont pas toujours eu leur chance dans les métiers de la création.",
      en: "And because an agency is also built by its people, Reborn is committed to opening its doors to those who haven't always been given a chance in the creative industries.",
    },
  ],
  valuesTitle: { fr: "Nos valeurs", en: "Our values" },
  values: [
    { title: { fr: "Audace", en: "Boldness" }, text: { fr: "On ose les idées qui font la différence, jamais celles qui font juste du bruit.", en: "We dare ideas that make a difference, never those that only make noise." } },
    { title: { fr: "Clarté", en: "Clarity" }, text: { fr: "Un message simple vaut mieux qu'un discours brillant. On dit les choses, et on les rend lisibles.", en: "A simple message beats a brilliant speech. We say things plainly and make them readable." } },
    { title: { fr: "Exigence", en: "High standards" }, text: { fr: "Chaque détail compte : un kerning, un mot, un délai. On livre ce qu'on promet.", en: "Every detail matters: a kerning, a word, a deadline. We deliver what we promise." } },
    { title: { fr: "Créativité", en: "Creativity" }, text: { fr: "Notre métier, c'est d'inventer. Avec méthode, mais sans jamais tomber dans la formule.", en: "Inventing is our job. With method, but never falling into formulas." } },
  ],
  teamTitle: { fr: "L'équipe", en: "The team" },
  teamSub: { fr: "Des profils complémentaires, une même exigence.", en: "Complementary profiles, the same high standards." },
  team: [
    { name: "Hugo Lefèvre", role: { fr: "Fondateur & directeur de création", en: "Founder & creative director" }, bio: { fr: "Il imagine des identités qui assument leur caractère, du sport à la mode, en passant par le luxe.", en: "He designs identities with character, from sport to fashion and luxury." }, photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop&q=80" },
    { name: "Léa Martin", role: { fr: "Stratège de marque", en: "Brand strategist" }, bio: { fr: "Elle transforme les intuitions en positionnements clairs et en plateformes de marque solides.", en: "She turns intuitions into clear positioning and solid brand platforms." }, photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop&q=80" },
    { name: "Yanis Diallo", role: { fr: "Designer digital", en: "Digital designer" }, bio: { fr: "Interfaces, sites et motion : il fait vivre les marques sur tous les écrans.", en: "Interfaces, websites and motion: he brings brands to life on every screen." }, photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&q=80" },
    { name: "Camille Roux", role: { fr: "Directrice artistique", en: "Art director" }, bio: { fr: "Photo, image, campagnes : elle donne à chaque marque un regard qui lui ressemble.", en: "Photography, imagery, campaigns: she gives each brand a look of its own." }, photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop&q=80" },
  ],
  whyTitle: { fr: "Pourquoi nous choisir ?", en: "Why choose us?" },
  why: [
    { title: { fr: "Des seniors à chaque étape", en: "Senior people at every step" }, text: { fr: "Ceux qui vous rencontrent sont ceux qui créent. Pas d'intermédiaire, pas de perte d'information.", en: "The people you meet are the people who create. No middlemen, nothing lost in translation." } },
    { title: { fr: "Stratégie et création réunies", en: "Strategy and creation together" }, text: { fr: "Chaque choix créatif s'appuie sur un objectif business clair et mesurable.", en: "Every creative choice is backed by a clear, measurable business goal." } },
    { title: { fr: "Un process transparent", en: "A transparent process" }, text: { fr: "Planning, budget et étapes sont fixés dès le départ. Vous savez toujours où on en est.", en: "Schedule, budget and milestones are set from day one. You always know where things stand." } },
    { title: { fr: "Des marques faites pour durer", en: "Brands built to last" }, text: { fr: "On livre des systèmes simples à déployer par vos équipes, longtemps après notre départ.", en: "We deliver systems your teams can roll out easily, long after we're gone." } },
  ],
  cta: { fr: "Envie de travailler avec nous ?", en: "Want to work with us?" },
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

export const FOOTER = {
  tagline: {
    fr: "L'agence de branding qui fait renaître les marques. Stratégie, identité, digital.",
    en: "The branding agency that brings brands back to life. Strategy, identity, digital.",
  },
  pages: { fr: "Pages", en: "Pages" },
  services: { fr: "Services", en: "Services" },
  contact: { fr: "Contact", en: "Contact" },
  rights: { fr: "Tous droits réservés.", en: "All rights reserved." },
  legal: { fr: "Mentions légales", en: "Legal notice" },
  privacy: { fr: "Confidentialité", en: "Privacy" },
};

export const COMMON = {
  backToProjects: { fr: "Retour aux projets", en: "Back to projects" },
  context: { fr: "Contexte", en: "Context" },
  challenge: { fr: "Problématique", en: "Challenge" },
  solution: { fr: "La solution Reborn", en: "The Reborn solution" },
  results: { fr: "Résultats", en: "Results" },
  gallery: { fr: "Galerie", en: "Gallery" },
  client: { fr: "Client", en: "Client" },
  sector: { fr: "Secteur", en: "Sector" },
  year: { fr: "Année", en: "Year" },
  scope: { fr: "Périmètre", en: "Scope" },
  nextProject: { fr: "Projet suivant", en: "Next project" },
  learnMore: { fr: "En savoir plus", en: "Learn more" },
  readCase: { fr: "Voir l'étude de cas", en: "View case study" },
};
