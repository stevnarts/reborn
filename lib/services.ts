import type { L } from "./i18n";

export type ServiceIcon = "compass" | "pen" | "type" | "palette" | "monitor" | "megaphone";

export type Service = {
  id: string;
  icon: ServiceIcon;
  title: L;
  short: L;
  /** Le problème du client, en une phrase : accroche du bloc sur la page Services */
  problem: L;
  /** Consigne du petit atelier interactif */
  play: L;
  /** Mots-clés courts qui tombent dans le bac en haut de la page Services */
  words: L[];
  description: L;
  deliverables: L[];
  examples: L[];
  outcome: L;
};

export const SERVICES: Service[] = [
  {
    id: "strategie",
    icon: "compass",
    title: { fr: "Stratégie de marque", en: "Brand strategy" },
    short: { fr: "Positionnement, plateforme et récit de marque.", en: "Positioning, brand platform and narrative." },
    problem: { fr: "Tu parles à tout le monde, alors personne n'écoute.", en: "You talk to everyone, so no one listens." },
    play: { fr: "Déplace le point pour trouver la place de ta marque.", en: "Move the dot to find where your brand belongs." },
    words: [{ fr: "Positionnement", en: "Positioning" }, { fr: "Audit", en: "Audit" }, { fr: "Promesse", en: "Promise" }],
    description: {
      fr: "Avant de dessiner, on clarifie. Qui tu es, pour qui, et pourquoi on devrait te choisir. La stratégie donne un cap à toutes les décisions qui suivent.",
      en: "Before drawing, we clarify. Who you are, who you're for, and why people should choose you. Strategy sets the course for every decision that follows.",
    },
    deliverables: [
      { fr: "Audit de marque et benchmark concurrentiel", en: "Brand audit and competitive benchmark" },
      { fr: "Plateforme de marque (mission, vision, valeurs)", en: "Brand platform (mission, vision, values)" },
      { fr: "Positionnement et promesse", en: "Positioning and promise" },
      { fr: "Personas et architecture de marque", en: "Personas and brand architecture" },
    ],
    examples: [
      { fr: "Repositionnement d'une marque de cosmétiques", en: "Repositioning a cosmetics brand" },
      { fr: "Plateforme de marque d'un club sportif", en: "Brand platform for a sports club" },
    ],
    outcome: {
      fr: "Un document de référence clair que toute l'entreprise peut s'approprier, et une direction partagée par vos équipes.",
      en: "A clear reference document the whole company can own, and a direction shared by your teams.",
    },
  },
  {
    id: "identite",
    icon: "pen",
    title: { fr: "Identité visuelle", en: "Visual identity" },
    short: { fr: "Logo, charte graphique et système visuel.", en: "Logo, brand guidelines and visual system." },
    problem: { fr: "On te confond avec le concurrent d'à côté.", en: "People mix you up with the competitor next door." },
    play: { fr: "Mélange jusqu'à trouver ton style.", en: "Shuffle until you find your style." },
    words: [{ fr: "Logo", en: "Logo" }, { fr: "Couleurs", en: "Colours" }, { fr: "Charte graphique", en: "Guidelines" }],
    description: {
      fr: "Un logo ne suffit pas. On crée un système complet et cohérent, reconnaissable au premier regard et simple à déployer partout.",
      en: "A logo isn't enough. We create a complete, consistent system, recognisable at first glance and easy to roll out everywhere.",
    },
    deliverables: [
      { fr: "Logo et ses déclinaisons", en: "Logo and its variations" },
      { fr: "Palette de couleurs et typographies", en: "Colour palette and typefaces" },
      { fr: "Iconographie et motifs", en: "Iconography and patterns" },
      { fr: "Charte graphique complète", en: "Complete brand guidelines" },
    ],
    examples: [
      { fr: "Identité d'un événement sportif caritatif", en: "Identity for a charity sports event" },
      { fr: "Refonte d'une fintech", en: "Rebrand of a fintech" },
    ],
    outcome: {
      fr: "Une identité forte et tous les fichiers sources, prêts à l'emploi, avec une charte que vos équipes peuvent suivre seules.",
      en: "A strong identity and all source files, ready to use, with guidelines your teams can follow on their own.",
    },
  },
  {
    id: "naming",
    icon: "type",
    title: { fr: "Naming", en: "Naming" },
    short: { fr: "Un nom qui se retient et se dépose.", en: "A name people remember, and you can register." },
    problem: { fr: "Ton nom ne raconte rien de toi.", en: "Your name says nothing about you." },
    play: { fr: "Tire la boule pour lancer la machine.", en: "Pull the ball to start the machine." },
    words: [{ fr: "Nom", en: "Name" }, { fr: "Signature", en: "Tagline" }],
    description: {
      fr: "Le nom est le premier contact avec ta marque. On cherche celui qui raconte ton histoire, sonne juste dans toutes les langues et reste disponible.",
      en: "The name is the first contact with your brand. We look for the one that tells your story, sounds right in every language and is still available.",
    },
    deliverables: [
      { fr: "Pistes de noms argumentées", en: "Reasoned name routes" },
      { fr: "Vérifications linguistiques", en: "Linguistic checks" },
      { fr: "Pré-recherche d'antériorité et de noms de domaine", en: "Trademark and domain pre-checks" },
      { fr: "Signature et baseline", en: "Tagline and baseline" },
    ],
    examples: [
      { fr: "Naming d'un restaurant bistronomique", en: "Naming a bistronomy restaurant" },
      { fr: "Nom d'une gamme de thés premium", en: "Name for a premium tea range" },
    ],
    outcome: {
      fr: "Un nom fort, vérifié et défendable, accompagné de son histoire et de sa signature.",
      en: "A strong, checked and defensible name, with its story and tagline.",
    },
  },
  {
    id: "direction-artistique",
    icon: "palette",
    title: { fr: "Direction artistique", en: "Art direction" },
    short: { fr: "Photo, campagnes et univers visuel.", en: "Photography, campaigns and visual world." },
    problem: { fr: "Tes images pourraient être celles de n'importe qui.", en: "Your images could belong to anyone." },
    play: { fr: "Change l'ambiance : même photo, autre histoire.", en: "Change the mood: same photo, different story." },
    words: [{ fr: "Shooting", en: "Photo shoot" }, { fr: "Campagne", en: "Campaign" }, { fr: "Packaging", en: "Packaging" }],
    description: {
      fr: "On donne à ta marque un regard. Shootings, campagnes, packaging : chaque image raconte la même histoire, avec la même intensité.",
      en: "We give your brand a point of view. Shoots, campaigns, packaging: every image tells the same story, with the same intensity.",
    },
    deliverables: [
      { fr: "Moodboards et intentions", en: "Moodboards and creative intent" },
      { fr: "Direction de shootings photo et vidéo", en: "Photo and video shoot direction" },
      { fr: "Campagnes print et digitales", en: "Print and digital campaigns" },
      { fr: "Packaging et éditions", en: "Packaging and editorial" },
    ],
    examples: [
      { fr: "Campagne de lancement d'une collection de mode", en: "Launch campaign for a fashion collection" },
      { fr: "Magazine d'un événement sportif", en: "Magazine for a sports event" },
    ],
    outcome: {
      fr: "Un univers visuel singulier et une banque d'images qui fait vivre ta marque toute l'année.",
      en: "A distinctive visual world and an image bank that keeps your brand alive all year long.",
    },
  },
  {
    id: "digital",
    icon: "monitor",
    title: { fr: "Site web & Digital", en: "Website & Digital" },
    short: { fr: "Sites, interfaces et expériences en ligne.", en: "Websites, interfaces and online experiences." },
    problem: { fr: "On visite ton site, puis on l'oublie.", en: "People visit your site, then forget it." },
    play: { fr: "Tire sur le bord pour changer d'écran.", en: "Pull the edge to switch screens." },
    words: [{ fr: "Maquettes", en: "Mock-ups" }, { fr: "SEO", en: "SEO" }],
    description: {
      fr: "Ton site est ta vitrine la plus visitée. On conçoit des expériences rapides, élégantes et pensées pour convertir.",
      en: "Your website is your most visited shop window. We design fast, elegant experiences built to convert.",
    },
    deliverables: [
      { fr: "UX, arborescence et maquettes", en: "UX, sitemap and mock-ups" },
      { fr: "Design d'interface responsive", en: "Responsive interface design" },
      { fr: "Développement et intégration", en: "Development and integration" },
      { fr: "SEO et performance", en: "SEO and performance" },
    ],
    examples: [
      { fr: "Site de réservation d'un hôtel", en: "Booking website for a hotel" },
      { fr: "Application d'une marque de mobilité", en: "App for a mobility brand" },
    ],
    outcome: {
      fr: "Un site performant, facile à mettre à jour, et une marque qui brille sur tous les écrans.",
      en: "A high-performing website that's easy to update, and a brand that shines on every screen.",
    },
  },
  {
    id: "contenu",
    icon: "megaphone",
    title: { fr: "Contenu & Réseaux sociaux", en: "Content & Social media" },
    short: { fr: "Ligne éditoriale, contenus et social media.", en: "Editorial line, content and social media." },
    problem: { fr: "Tu publies, et il ne se passe rien.", en: "You post, and nothing happens." },
    play: { fr: "Appuie deux fois pour aimer, glisse pour la suite.", en: "Double-tap to like, swipe for the next one." },
    words: [{ fr: "Ton de voix", en: "Tone of voice" }, { fr: "Vidéos", en: "Videos" }],
    description: {
      fr: "Une marque se construit aussi au quotidien. On définit ta ligne éditoriale et on crée des contenus qui donnent envie de te suivre.",
      en: "A brand is also built day by day. We define your editorial line and create content that makes people want to follow you.",
    },
    deliverables: [
      { fr: "Ligne éditoriale et ton de voix", en: "Editorial line and tone of voice" },
      { fr: "Templates et kits réseaux sociaux", en: "Social media templates and kits" },
      { fr: "Création de contenus (visuels, vidéos)", en: "Content creation (visuals, videos)" },
      { fr: "Calendrier éditorial", en: "Editorial calendar" },
    ],
    examples: [
      { fr: "Lancement Instagram d'une marque de cosmétiques", en: "Instagram launch for a cosmetics brand" },
      { fr: "Mosaïque sociale d'un événement sportif", en: "Social grid for a sports event" },
    ],
    outcome: {
      fr: "Une présence cohérente et régulière, et des outils simples pour que tes équipes publient en autonomie.",
      en: "A consistent, regular presence, and simple tools so your teams can post on their own.",
    },
  },
];
