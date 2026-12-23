import type { L } from "./i18n";

export type Service = {
  id: string;
  title: L;
  /** Le problème du client, en une phrase */
  problem: L;
  description: L;
  deliverables: L[];
  image: { src: string; alt: L; position?: string };
};

export const SERVICES: Service[] = [
  {
    id: "strategie",
    title: { fr: "Stratégie de marque", en: "Brand strategy" },
    problem: { fr: "Tu parles à tout le monde, alors personne n'écoute.", en: "You talk to everyone, so no one listens." },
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
    image: { src: "/projets/racing-club-chambery/detail-etendard.jpg", alt: { fr: "L'étendard vert du Racing Club Chambéry et son blason pomme de pin", en: "Racing Club Chambéry's green banner with its pine cone crest" }, position: "50% 45%" },
  },
  {
    id: "identite",
    title: { fr: "Identité visuelle", en: "Visual identity" },
    problem: { fr: "On te confond avec le concurrent d'à côté.", en: "People mix you up with the competitor next door." },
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
    image: { src: "/projets/etape-rose/maillot.jpg", alt: { fr: "Le maillot L'étape Rose 2026 tenu par plusieurs mains", en: "The L'étape Rose 2026 jersey held by several hands" }, position: "50% 50%" },
  },
  {
    id: "naming",
    title: { fr: "Naming", en: "Naming" },
    problem: { fr: "Ton nom ne raconte rien de toi.", en: "Your name says nothing about you." },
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
    image: { src: "/projets/etape-rose/tote.jpg", alt: { fr: "Le nom L'étape Rose sur des dizaines de tote bags", en: "The name L'étape Rose on dozens of tote bags" }, position: "50% 46%" },
  },
  {
    id: "direction-artistique",
    title: { fr: "Direction artistique", en: "Art direction" },
    problem: { fr: "Tes images pourraient être celles de n'importe qui.", en: "Your images could belong to anyone." },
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
    image: { src: "/projets/racing-club-chambery/ibra-joshua.jpg", alt: { fr: "Ibra et Joshua se saluent en studio pendant le media day du Racing Club Chambéry", en: "Ibra and Joshua greeting each other in the studio during Racing Club Chambéry's media day" }, position: "50% 26%" },
  },
  {
    id: "digital",
    title: { fr: "Site web & Digital", en: "Website & Digital" },
    problem: { fr: "On visite ton site, puis on l'oublie.", en: "People visit your site, then forget it." },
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
    image: { src: "/projets/reborn/site.jpg", alt: { fr: "Le site de Reborn sur ordinateur et sur téléphone", en: "The Reborn website on a laptop and a phone" } },
  },
  {
    id: "contenu",
    title: { fr: "Contenu & Réseaux sociaux", en: "Content & Social media" },
    problem: { fr: "Tu publies, et il ne se passe rien.", en: "You post, and nothing happens." },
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
    image: { src: "/projets/etape-rose/mosaique.jpg", alt: { fr: "Mosaïque de publications L'étape Rose pour les réseaux sociaux", en: "L'étape Rose social media grid" }, position: "50% 40%" },
  },
];
