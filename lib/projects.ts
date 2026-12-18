import type { L } from "./i18n";

export type Category = "identity" | "art" | "strategy" | "digital" | "naming";

export const CATEGORIES: { id: Category | "all"; label: L }[] = [
  { id: "all", label: { fr: "Tous", en: "All" } },
  { id: "identity", label: { fr: "Identité visuelle", en: "Visual identity" } },
  { id: "art", label: { fr: "Direction artistique", en: "Art direction" } },
  { id: "strategy", label: { fr: "Stratégie", en: "Strategy" } },
  { id: "digital", label: { fr: "Digital", en: "Digital" } },
  { id: "naming", label: { fr: "Naming", en: "Naming" } },
];

export type GalleryItem =
  | { kind: "img"; src: string; alt: L; span?: "wide" | "tall" }
  | { kind: "wordmark"; span?: "wide" | "tall" }
  | { kind: "palette"; span?: "wide" | "tall" };

/** Visuel d'un chapitre : `caption` et `sub` s'affichent sous l'image (ou en pastille), `ratio` fixe les proportions d'un détail. */
export type Shot = { src: string; alt: L; caption?: L; sub?: L; big?: boolean; position?: string; ratio?: string };

/**
 * Chapitres d'une étude de cas, affichés entre les résultats et la galerie :
 * affiches en défilement horizontal, portraits en mosaïque, mise en situation sur téléphone, détails du système graphique.
 */
export type Chapter = {
  kind: "posters" | "portraits" | "feed" | "details";
  kicker: L;
  title: L;
  text: L;
  items: Shot[];
  /** Publication mise en avant dans la maquette de téléphone (chapitre « feed ») */
  post?: Shot;
  /** Photo de profil du compte dans la maquette de téléphone (chapitre « feed ») */
  avatar?: string;
};

export type Project = {
  slug: string;
  name: string;
  category: Category;
  year: string;
  yearLabel?: L;
  sector: L;
  tagline: L;
  highlight: L;
  cover: string;
  coverPosition?: string;
  /** Visuel dévoilé au survol (sinon : le logotype de la marque) */
  hoverImage?: string;
  brand: { bg: string; fg: string; accent: string; colors: { hex: string; name: L }[] };
  wordmarkStyle?: string;
  scope: L;
  context: L;
  challenge: L;
  solution: L[];
  results: { value: string; label: L }[];
  gallery: GalleryItem[];
  chapters?: Chapter[];
  note?: L;
  dark?: boolean;
};

const u = (id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const same = (s: string): L => ({ fr: s, en: s });

export const PROJECTS: Project[] = [
  {
    slug: "etape-rose",
    name: "L'étape Rose",
    category: "identity",
    year: "2026",
    yearLabel: { fr: "Projet d'études", en: "Student project" },
    sector: { fr: "Sport & caritatif", en: "Sport & charity" },
    tagline: {
      fr: "Une identité de compétition pour une course caritative de 24h en relais.",
      en: "A race-ready identity for a 24-hour charity relay.",
    },
    highlight: { fr: "Un système du maillot au magazine", en: "One system, from jersey to magazine" },
    cover: "/projets/etape-rose/hero.jpg",
    coverPosition: "50% 40%",
    hoverImage: "/projets/etape-rose/maillot.jpg",
    brand: {
      bg: "#1d1a1c",
      fg: "#ffffff",
      accent: "#EA4993",
      colors: [
        { hex: "#EA4993", name: { fr: "Rose étape", en: "Stage pink" } },
        { hex: "#231F20", name: { fr: "Noir piste", en: "Track black" } },
        { hex: "#FFFFFF", name: { fr: "Blanc", en: "White" } },
      ],
    },
    scope: {
      fr: "Identité, maillot, édition, merchandising, signalétique, campagne",
      en: "Identity, jersey, editorial, merchandise, signage, campaign",
    },
    context: {
      fr: "L'étape Rose réunit professionnels et amateurs licenciés pour une course de 24 heures en relais sur le circuit des 24h du Mans. Chaque équipe se relaie, et la collecte va à la Ligue contre le cancer, en particulier à la recherche sur le cancer du sein. Projet conceptuel réalisé dans le cadre d'un projet de fin d'études (LISAA).",
      en: "L'étape Rose brings together professional and licensed amateur riders for a 24-hour relay race on the Le Mans circuit. Teams take turns, and the funds raised go to the French League Against Cancer, especially breast cancer research. A concept project created as a final-year school project (LISAA).",
    },
    challenge: {
      fr: "Faire d'une cause une course qu'on a envie de courir, pas seulement de soutenir. La cause est souvent racontée avec les mêmes codes : rose pastel, ruban, ton compassionnel. Il fallait recruter des équipes de licenciés et mobiliser des donateurs, avec une marque aussi crédible qu'un événement sportif majeur.",
      en: "Turn a cause into a race people want to ride, not just support. The cause is often told with the same codes: pastel pink, ribbon, a compassionate tone. The brand had to recruit licensed teams and rally donors, with the credibility of a major sporting event.",
    },
    solution: [
      {
        fr: "Partir du relais : le discours parle d'équipe, de régularité et de coopération plutôt que de pathos.",
        en: "Start from the relay: the story is about team, consistency and cooperation rather than pathos.",
      },
      {
        fr: "Un rose qui a du nerf : un rose franc #EA4993, un noir chaud et un dégradé nuit vers rose qui évoque la course de jour comme de nuit.",
        en: "A pink with grit: a bold #EA4993 pink, a warm black and a night-to-pink gradient evoking the race by day and by night.",
      },
      {
        fr: "Un logotype de compétition : capitales très grasses et serrées, millésime dans un cartouche arrondi, motif damier en filigrane.",
        en: "A competition logotype: heavy, tight capitals, the year in a rounded tag, a chequered pattern in the background.",
      },
      {
        fr: "Décliner sur le terrain : maillot, drapeaux de piste, tote bags, bannières et magazine A4 de 12 pages.",
        en: "Roll it out on the ground: jersey, track flags, tote bags, banners and a 12-page A4 magazine.",
      },
    ],
    results: [
      { value: "6", label: { fr: "familles de supports déclinées", en: "families of touchpoints designed" } },
      { value: "12", label: { fr: "pages de magazine éditées", en: "magazine pages designed" } },
      { value: "24h", label: { fr: "de course, de jour comme de nuit", en: "of racing, day and night" } },
    ],
    note: {
      fr: "Projet conceptuel de fin d'études (LISAA). Les marques partenaires visibles sur les supports sont une mise en situation, sans commande de leur part.",
      en: "Concept project created for a final-year school project (LISAA). Partner brands shown on the visuals are a mock-up, not a commission from them.",
    },
    gallery: [
      { kind: "img", src: "/projets/etape-rose/maillot.jpg", alt: { fr: "Le maillot L'étape Rose 2026 tenu par plusieurs mains", en: "The L'étape Rose 2026 jersey held by several hands" }, span: "wide" },
      { kind: "img", src: "/projets/etape-rose/kv.jpg", alt: { fr: "Visuel clé L'étape Rose 2026", en: "L'étape Rose 2026 key visual" }, span: "tall" },
      { kind: "img", src: "/projets/etape-rose/magazine.jpg", alt: { fr: "Magazine A4 L'étape Rose", en: "L'étape Rose A4 magazine" }, span: "wide" },
      { kind: "img", src: "/projets/etape-rose/drapeau.jpg", alt: { fr: "Cycliste portant un drapeau L'étape Rose", en: "Rider carrying an L'étape Rose flag" } },
      { kind: "img", src: "/projets/etape-rose/doublepage.jpg", alt: { fr: "Double page du magazine", en: "Magazine spread" }, span: "wide" },
      { kind: "img", src: "/projets/etape-rose/tote.jpg", alt: { fr: "Tote bags des participants", en: "Participant tote bags" } },
      { kind: "img", src: "/projets/etape-rose/bannieres.jpg", alt: { fr: "Bannières du village départ", en: "Start village banners" }, span: "wide" },
      { kind: "img", src: "/projets/etape-rose/mosaique.jpg", alt: { fr: "Mosaïque pour les réseaux sociaux", en: "Social media grid" } },
    ],
    dark: true,
  },
  {
    slug: "racing-club-chambery",
    name: "Racing Club Chambéry",
    category: "art",
    year: "2026",
    yearLabel: { fr: "Saisons 25/26 et 26/27", en: "2025/26 & 2026/27 seasons" },
    sector: { fr: "Sport · Football amateur", en: "Sport · Grassroots football" },
    tagline: {
      fr: "Une identité à faire vivre chaque week-end : affiches de match, résultats et media day pour un club de Régional 2.",
      en: "An identity to bring to life every weekend: match posters, results and a media day for a Régional 2 football club.",
    },
    highlight: { fr: "Une saison d'affiches et un media day", en: "A season of posters and a media day" },
    cover: "/projets/racing-club-chambery/cover.jpg",
    hoverImage: "/projets/racing-club-chambery/survol.jpg",
    brand: {
      bg: "#0F2A1B",
      fg: "#ECE3D5",
      accent: "#267556",
      colors: [
        { hex: "#267556", name: { fr: "Vert club", en: "Club green" } },
        { hex: "#0F2A1B", name: { fr: "Vert sapin", en: "Pine green" } },
        { hex: "#AE8149", name: { fr: "Or", en: "Gold" } },
        { hex: "#ECE3D5", name: { fr: "Papier crème", en: "Cream paper" } },
        { hex: "#141414", name: { fr: "Noir", en: "Black" } },
      ],
    },
    wordmarkStyle: "condensed",
    scope: {
      fr: "Affiches de match, résultats du week-end, media day, direction artistique",
      en: "Match posters, weekend results, media day, art direction",
    },
    context: {
      fr: "Fondé en 1971, le Racing Club Chambéry joue dans la Ligue de football de Nouvelle-Aquitaine et vient d'être promu en Régional 2. Client régulier depuis la saison 2025/26, le club nous confie ses affiches de match, les résultats de toutes ses équipes et l'organisation de son media day.",
      en: "Founded in 1971, Racing Club Chambéry plays in the Nouvelle-Aquitaine football league and has just been promoted to Régional 2. A regular client since the 2025/26 season, the club trusts us with its match posters, the results of all its teams and the organisation of its media day.",
    },
    challenge: {
      fr: "Tenir une identité forte au rythme d'un club amateur : une affiche pour chaque rencontre, les scores de toutes les équipes chaque week-end, et des joueurs à mettre en avant. Chaque compétition devait avoir son ambiance sans jamais perdre le fil, pour que chaque visuel soit reconnu au premier coup d'œil.",
      en: "Keep a strong identity at the pace of an amateur club: a poster for every fixture, the scores of every team each weekend, and players to put in the spotlight. Each competition needed its own mood without ever losing the thread, so that every visual is recognised at a glance.",
    },
    solution: [
      {
        fr: "Une affiche pour chaque rencontre, du championnat aux coupes, avec un univers propre à chaque compétition.",
        en: "A poster for every fixture, from league to cup, each competition with a world of its own.",
      },
      {
        fr: "Les résultats du week-end : les scores de toutes les équipes du club, publiés dans le même fil visuel.",
        en: "Weekend results: the scores of every team in the club, published within the same visual thread.",
      },
      {
        fr: "Un media day en début de saison : l'organisation du shooting studio de tout l'effectif.",
        en: "A media day at the start of the season: organising the studio shoot of the whole squad.",
      },
      {
        fr: "Des signatures qui reviennent d'une affiche à l'autre : titrage gothique, bandeau « Fierté et Honneur » et blason pomme de pin.",
        en: "Signature elements that come back from one poster to the next: blackletter titles, the “Fierté et Honneur” banner and the pine cone crest.",
      },
    ],
    results: [
      { value: "10", label: { fr: "affiches de match, du championnat aux coupes", en: "match posters, from league to cup" } },
      { value: "912", label: { fr: "photos prises au media day", en: "photos taken at the media day" } },
      { value: "2", label: { fr: "saisons de collaboration", en: "seasons working together" } },
    ],
    gallery: [],
    chapters: [
      {
        kind: "posters",
        kicker: { fr: "Chapitre I", en: "Chapter I" },
        title: { fr: "Les affiches de match", en: "Match posters" },
        text: {
          fr: "Dix affiches, du championnat aux coupes. Chaque compétition a son univers, et la saison 2026/27 a sa série Gameday : titrage gothique, papier crème, noir et or.",
          en: "Ten posters, from league to cup. Each competition has its own world, and the 2026/27 season has its Gameday series: blackletter titles, cream paper, black and gold.",
        },
        items: [
          {
            src: "/projets/racing-club-chambery/affiche-classico.jpg",
            caption: same("Classico Villenavais"),
            sub: { fr: "Coupe de France, 4e tour", en: "Coupe de France, 4th round" },
            alt: { fr: "Affiche Classico Villenavais, Jeunesse Villenavaise contre Racing Club Chambéry", en: "Classico Villenavais poster, Jeunesse Villenavaise v Racing Club Chambéry" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-chamois-niortais.jpg",
            caption: { fr: "Jour de coupe", en: "Cup day" },
            sub: { fr: "Coupe de France, 7e tour : une première pour le club", en: "Coupe de France, 7th round: a first for the club" },
            alt: { fr: "Affiche Jour de coupe, Racing Club Chambéry contre Chamois Niortais Saint Flo", en: "Cup day poster, Racing Club Chambéry v Chamois Niortais Saint Flo" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-biscarrosse.jpg",
            caption: same("Gameday · Biscarrosse"),
            sub: { fr: "Régional 2, saison 2026/27", en: "Régional 2, 2026/27 season" },
            alt: { fr: "Affiche Gameday, Racing Club Chambéry contre Biscarrosse", en: "Gameday poster, Racing Club Chambéry v Biscarrosse" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-saint-bruno.jpg",
            caption: same("Gameday · Saint-Bruno"),
            sub: { fr: "Régional 2, 10e journée", en: "Régional 2, matchday 10" },
            alt: { fr: "Affiche Gameday, US Saint-Bruno contre Racing Club Chambéry", en: "Gameday poster, US Saint-Bruno v Racing Club Chambéry" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-gironde-gameday.jpg",
            caption: same("Gameday · Mérignac"),
            sub: { fr: "Coupe de Gironde, demi-finale", en: "Coupe de Gironde, semi-final" },
            alt: { fr: "Affiche Gameday, demi-finale de Coupe de Gironde contre le Sport Athlétique Mérignacais", en: "Gameday poster, Coupe de Gironde semi-final against Sport Athlétique Mérignacais" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-gironde-jour-de-match.jpg",
            caption: { fr: "Jour de match", en: "Matchday" },
            sub: { fr: "Coupe de Gironde, demi-finale", en: "Coupe de Gironde, semi-final" },
            alt: { fr: "Affiche Jour de match, demi-finale de Coupe de Gironde", en: "Matchday poster, Coupe de Gironde semi-final" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-seignosse.jpg",
            caption: same("Game · Seignosse"),
            sub: same("Coupe Nouvelle-Aquitaine"),
            alt: { fr: "Affiche Game, Racing Club Chambéry contre FC Seignosse Capbreton Soustons", en: "Game poster, Racing Club Chambéry v FC Seignosse Capbreton Soustons" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-mauleon.jpg",
            caption: same("Gameday · Mauléon"),
            sub: same("Régional 3"),
            alt: { fr: "Affiche Gameday, Racing Club Chambéry contre SAM Mauléon", en: "Gameday poster, Racing Club Chambéry v SAM Mauléon" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-martignas.jpg",
            caption: same("Gameday · Martignas"),
            sub: { fr: "Régional 3, 6e journée", en: "Régional 3, matchday 6" },
            alt: { fr: "Affiche Gameday, Martignas Illac FC contre Racing Club Chambéry", en: "Gameday poster, Martignas Illac FC v Racing Club Chambéry" },
          },
          {
            src: "/projets/racing-club-chambery/affiche-saint-pierre-du-mont.jpg",
            caption: same("Gameday · Saint-Pierre-du-Mont"),
            sub: same("Régional 3"),
            alt: { fr: "Affiche Gameday, SPC Saint-Pierre-du-Mont contre Racing Club Chambéry", en: "Gameday poster, SPC Saint-Pierre-du-Mont v Racing Club Chambéry" },
          },
        ],
      },
      {
        kind: "portraits",
        kicker: { fr: "Chapitre II", en: "Chapter II" },
        title: { fr: "Le media day", en: "The media day" },
        text: {
          fr: "Un shooting studio en début de saison avec tout l'effectif : 912 photos, la matière première de toute la saison. Chacun joue avec l'objectif.",
          en: "A studio shoot at the start of the season with the whole squad: 912 photos, the raw material for the entire season. Everyone plays to the camera.",
        },
        items: [
          { src: "/projets/racing-club-chambery/corentin-jaune.jpg", caption: same("Corentin"), big: true, position: "50% 30%", alt: { fr: "Corentin, gardien en maillot jaune et noir, gants tendus vers l'objectif", en: "Corentin, goalkeeper in a yellow and black kit, gloves stretched towards the camera" } },
          { src: "/projets/racing-club-chambery/hynsa.jpg", caption: same("Hynsa"), alt: { fr: "Hynsa, en maillot noir et or, avance la main vers l'objectif", en: "Hynsa, in the black and gold kit, reaching towards the camera" } },
          { src: "/projets/racing-club-chambery/matheo-selfie.jpg", caption: same("Mathéo"), alt: { fr: "Mathéo, grand sourire, en maillot vert et blanc, cadré au grand angle", en: "Mathéo, all smiles in the green and white kit, shot wide angle" } },
          { src: "/projets/racing-club-chambery/cire.jpg", caption: same("Ciré"), alt: { fr: "Ciré, bras croisés en X sur la poitrine, maillot vert et blanc", en: "Ciré, arms crossed in an X over his chest, green and white kit" } },
          { src: "/projets/racing-club-chambery/neil.jpg", caption: same("Neil"), alt: { fr: "Neil, cheveux bouclés, ballon sur l'épaule, maillot vert et blanc", en: "Neil, curly hair, ball on his shoulder, green and white kit" } },
          { src: "/projets/racing-club-chambery/joshua.jpg", caption: same("Joshua"), alt: { fr: "Joshua, en maillot noir et or, la main sur l'écusson", en: "Joshua, in the black and gold kit, hand on the crest" } },
          { src: "/projets/racing-club-chambery/abdoulaye.jpg", caption: same("Abdoulaye"), position: "50% 40%", alt: { fr: "Abdoulaye, les mains en lunettes devant les yeux, maillot vert et blanc", en: "Abdoulaye, hands shaped like glasses over his eyes, green and white kit" } },
          { src: "/projets/racing-club-chambery/aymane.jpg", caption: same("Aymane"), alt: { fr: "Aymane, en maillot noir et or, tend le ballon vers l'objectif", en: "Aymane, in the black and gold kit, holding the ball out to the camera" } },
          { src: "/projets/racing-club-chambery/romain.jpg", caption: same("Romain"), alt: { fr: "Romain, grand sourire, cadré au grand angle en maillot vert et blanc", en: "Romain, big smile, shot wide angle in the green and white kit" } },
          { src: "/projets/racing-club-chambery/sabri.jpg", caption: same("Sabri"), alt: { fr: "Sabri, souriant, pointe l'écusson de son maillot vert et blanc", en: "Sabri, smiling, pointing at the crest on his green and white kit" } },
          { src: "/projets/racing-club-chambery/benjamin.jpg", caption: same("Benjamin"), alt: { fr: "Benjamin, gardien en maillot jaune et noir, gants tendus vers l'objectif", en: "Benjamin, goalkeeper in a yellow and black kit, gloves stretched towards the camera" } },
          { src: "/projets/racing-club-chambery/ibra-joshua.jpg", caption: same("Ibra & Joshua"), big: true, position: "50% 32%", alt: { fr: "Ibra et Joshua, en maillot noir et or, se saluent en studio", en: "Ibra and Joshua, in the black and gold kit, greeting each other in the studio" } },
          { src: "/projets/racing-club-chambery/corentin-vert.jpg", caption: same("Corentin"), alt: { fr: "Corentin, gardien en maillot vert clair, gants tendus vers l'objectif", en: "Corentin, goalkeeper in a light green kit, gloves stretched towards the camera" } },
          { src: "/projets/racing-club-chambery/matheo-poing.jpg", caption: same("Mathéo"), alt: { fr: "Mathéo, poing levé et grand sourire, en maillot noir et or", en: "Mathéo, fist raised and smiling, in the black and gold kit" } },
        ],
      },
      {
        kind: "feed",
        kicker: { fr: "Diffusion", en: "Distribution" },
        avatar: "/projets/racing-club-chambery/avatar.jpg",
        title: { fr: "Pensées pour le feed", en: "Designed for the feed" },
        text: {
          fr: "Format 4:5, lisibles en vignette comme en plein écran, pour les réseaux sociaux du club.",
          en: "4:5 format, legible as a thumbnail and full screen, made for the club's social media.",
        },
        post: {
          src: "/projets/racing-club-chambery/affiche-saint-bruno.jpg",
          caption: { fr: "Gameday. Samedi 19:00, Stade Monséjour.", en: "Gameday. Saturday 7pm, Stade Monséjour." },
          alt: { fr: "Publication : affiche Gameday contre l'US Saint-Bruno", en: "Post: Gameday poster against US Saint-Bruno" },
        },
        items: [
          { src: "/projets/racing-club-chambery/affiche-biscarrosse.jpg", alt: { fr: "Vignette : Gameday contre Biscarrosse", en: "Thumbnail: Gameday v Biscarrosse" } },
          { src: "/projets/racing-club-chambery/affiche-saint-bruno.jpg", alt: { fr: "Vignette : Gameday contre l'US Saint-Bruno", en: "Thumbnail: Gameday v US Saint-Bruno" } },
          { src: "/projets/racing-club-chambery/affiche-chamois-niortais.jpg", alt: { fr: "Vignette : Jour de coupe contre Chamois Niortais", en: "Thumbnail: Cup day v Chamois Niortais" } },
          { src: "/projets/racing-club-chambery/affiche-classico.jpg", alt: { fr: "Vignette : Classico Villenavais", en: "Thumbnail: Classico Villenavais" } },
          { src: "/projets/racing-club-chambery/affiche-seignosse.jpg", alt: { fr: "Vignette : Game contre Seignosse Capbreton Soustons", en: "Thumbnail: Game v Seignosse Capbreton Soustons" } },
          { src: "/projets/racing-club-chambery/affiche-saint-pierre-du-mont.jpg", alt: { fr: "Vignette : Gameday contre Saint-Pierre-du-Mont", en: "Thumbnail: Gameday v Saint-Pierre-du-Mont" } },
          { src: "/projets/racing-club-chambery/affiche-gironde-gameday.jpg", alt: { fr: "Vignette : Gameday, Coupe de Gironde", en: "Thumbnail: Gameday, Coupe de Gironde" } },
          { src: "/projets/racing-club-chambery/affiche-gironde-jour-de-match.jpg", alt: { fr: "Vignette : Jour de match, Coupe de Gironde", en: "Thumbnail: Matchday, Coupe de Gironde" } },
          { src: "/projets/racing-club-chambery/affiche-mauleon.jpg", alt: { fr: "Vignette : Gameday contre Mauléon", en: "Thumbnail: Gameday v Mauléon" } },
        ],
      },
      {
        kind: "details",
        kicker: { fr: "Système graphique", en: "Graphic system" },
        title: { fr: "Les signatures", en: "Signature elements" },
        text: {
          fr: "Un titrage gothique, un bandeau « Fierté et Honneur » et le blason pomme de pin reviennent d'une affiche à l'autre : c'est le fil qui relie toute la saison.",
          en: "Blackletter titles, the “Fierté et Honneur” banner and the pine cone crest come back from one poster to the next: the thread that ties the whole season together.",
        },
        items: [
          { src: "/projets/racing-club-chambery/detail-gameday-titrage.jpg", ratio: "1600 / 368", caption: { fr: "Titrage gothique de la série Gameday", en: "Blackletter title of the Gameday series" }, alt: { fr: "Détail : titrage gothique Gameday vert sur papier crème", en: "Detail: green blackletter Gameday title on cream paper" } },
          { src: "/projets/racing-club-chambery/detail-classico-titrage.jpg", ratio: "1600 / 575", caption: { fr: "Titrage du Classico Villenavais", en: "Classico Villenavais title" }, alt: { fr: "Détail : titrage gothique Classico Villenavais", en: "Detail: Classico Villenavais blackletter title" } },
          { src: "/projets/racing-club-chambery/detail-classico-bandeau.jpg", ratio: "1600 / 140", caption: { fr: "Bandeau d'en-tête du Classico", en: "Classico header band" }, alt: { fr: "Détail : bandeau d'en-tête, Jeunesse Villenavaise contre Racing Club Chambéry", en: "Detail: header band, Jeunesse Villenavaise v Racing Club Chambéry" } },
          { src: "/projets/racing-club-chambery/detail-bandeau-fierte.jpg", ratio: "1600 / 64", caption: { fr: "Bandeau « Fierté et Honneur »", en: "“Fierté et Honneur” banner" }, alt: { fr: "Détail : bandeau Fierté et Honneur, Racing Club Chambéry, Club populaire", en: "Detail: Fierté et Honneur banner, Racing Club Chambéry, Club populaire" } },
          { src: "/projets/racing-club-chambery/detail-etendard.jpg", ratio: "4 / 5", big: true, caption: { fr: "Blason pomme de pin", en: "Pine cone crest" }, alt: { fr: "Détail : étendard vert au blason pomme de pin du Racing Club Chambéry", en: "Detail: green banner bearing the Racing Club Chambéry pine cone crest" } },
        ],
      },
    ],
  },
  {
    slug: "orbe",
    name: "Orbe",
    category: "identity",
    year: "2025",
    sector: { fr: "Startup tech · Fintech", en: "Tech startup · Fintech" },
    tagline: { fr: "Une néobanque pour les indépendants, enfin lisible.", en: "A neobank for freelancers, finally legible." },
    highlight: { fr: "+38 % d'inscriptions en 3 mois", en: "+38% sign-ups in 3 months" },
    cover: u("photo-1563013544-824ae1b704d3"),
    brand: {
      bg: "#0B1B3A",
      fg: "#ffffff",
      accent: "#7CF2C4",
      colors: [
        { hex: "#0B1B3A", name: { fr: "Nuit", en: "Night" } },
        { hex: "#7CF2C4", name: { fr: "Menthe", en: "Mint" } },
        { hex: "#F2F4F8", name: { fr: "Brume", en: "Mist" } },
      ],
    },
    wordmarkStyle: "lowercase",
    scope: { fr: "Identité visuelle, motion, design system", en: "Visual identity, motion, design system" },
    context: {
      fr: "Orbe propose un compte pro et des outils de facturation aux freelances. Après une levée de fonds, la startup voulait passer d'une image de side-project à celle d'une marque de confiance.",
      en: "Orbe offers business accounts and invoicing tools to freelancers. After raising funds, the startup wanted to move from a side-project look to a trusted brand.",
    },
    challenge: {
      fr: "Inspirer confiance comme une banque, sans perdre la simplicité et la chaleur qui avaient séduit les premiers utilisateurs.",
      en: "Inspire trust like a bank, without losing the simplicity and warmth that won over its first users.",
    },
    solution: [
      { fr: "Un symbole circulaire qui évoque à la fois une pièce, un cycle et une bulle protectrice.", en: "A circular symbol evoking a coin, a cycle and a protective bubble at once." },
      { fr: "Une palette nuit et menthe, rare dans la fintech, pour se démarquer du bleu générique.", en: "A night and mint palette, rare in fintech, to stand out from generic blue." },
      { fr: "Un design system complet pour l'app et le site, avec des animations douces et rassurantes.", en: "A full design system for the app and website, with soft, reassuring animations." },
    ],
    results: [
      { value: "+38 %", label: { fr: "d'inscriptions en 3 mois", en: "sign-ups in 3 months" } },
      { value: "4,8/5", label: { fr: "note sur les stores", en: "app store rating" } },
      { value: "x2", label: { fr: "taux de conversion du site", en: "website conversion rate" } },
    ],
    gallery: [
      { kind: "wordmark", span: "wide" },
      { kind: "palette" },
      { kind: "img", src: u("photo-1551288049-bebda4e38f71"), alt: { fr: "Tableau de bord de l'application", en: "App dashboard" }, span: "wide" },
      { kind: "img", src: u("photo-1563013544-824ae1b704d3"), alt: { fr: "Paiement par carte", en: "Card payment" } },
    ],
  },
  {
    slug: "maison-ardoise",
    name: "Maison Ardoise",
    category: "naming",
    year: "2024",
    sector: { fr: "Restaurant · Bistronomie", en: "Restaurant · Bistronomy" },
    tagline: { fr: "Un nom et une identité pour une table de quartier exigeante.", en: "A name and identity for a demanding neighbourhood table." },
    highlight: { fr: "Complet 6 semaines après l'ouverture", en: "Fully booked 6 weeks after opening" },
    cover: u("photo-1517248135467-4c7edcad34c4"),
    brand: {
      bg: "#2B2E33",
      fg: "#F3EDE4",
      accent: "#C8A06A",
      colors: [
        { hex: "#2B2E33", name: { fr: "Ardoise", en: "Slate" } },
        { hex: "#F3EDE4", name: { fr: "Lin", en: "Linen" } },
        { hex: "#C8A06A", name: { fr: "Laiton", en: "Brass" } },
      ],
    },
    wordmarkStyle: "serif",
    scope: { fr: "Naming, identité, carte, signalétique", en: "Naming, identity, menu, signage" },
    context: {
      fr: "Un chef passé par de grandes maisons ouvre son premier restaurant dans le 11e arrondissement de Paris. Cuisine de saison, carte courte, ambiance simple et chaleureuse.",
      en: "A chef trained in top kitchens opens his first restaurant in Paris's 11th arrondissement. Seasonal cooking, a short menu, a simple and warm atmosphere.",
    },
    challenge: {
      fr: "Trouver un nom qui évoque l'artisanat et la convivialité, disponible à l'INPI et en .fr, dans un quartier saturé de bistrots.",
      en: "Find a name that evokes craft and conviviality, available as a trademark and a .fr domain, in a neighbourhood full of bistros.",
    },
    solution: [
      { fr: "« Maison Ardoise » : l'ardoise où s'écrit la carte du jour, et la maison où l'on revient.", en: "“Maison Ardoise”: the slate where the daily menu is written, and the house you keep coming back to." },
      { fr: "Une typographie à empattements dessinée à la craie, déclinée sur la carte, les sets et la façade.", en: "A serif typeface with a chalk feel, rolled out on menus, placemats and the storefront." },
      { fr: "Une palette minérale, ardoise, lin et laiton, en écho au décor du lieu.", en: "A mineral palette, slate, linen and brass, echoing the interior." },
    ],
    results: [
      { value: "6 sem.", label: { fr: "pour afficher complet", en: "to be fully booked" } },
      { value: "12k", label: { fr: "abonnés Instagram la 1re année", en: "Instagram followers in year one" } },
      { value: "4,7/5", label: { fr: "note moyenne en ligne", en: "average online rating" } },
    ],
    gallery: [
      { kind: "img", src: u("photo-1414235077428-338989a2e8c0"), alt: { fr: "Assiette dressée", en: "Plated dish" }, span: "wide" },
      { kind: "wordmark" },
      { kind: "palette" },
      { kind: "img", src: u("photo-1517248135467-4c7edcad34c4"), alt: { fr: "Salle du restaurant", en: "Restaurant dining room" }, span: "wide" },
    ],
  },
  {
    slug: "lueur",
    name: "Lueur",
    category: "strategy",
    year: "2025",
    sector: { fr: "Cosmétiques · Soin", en: "Cosmetics · Skincare" },
    tagline: { fr: "Repositionner une marque de soin clean sur le premium.", en: "Repositioning a clean skincare brand as premium." },
    highlight: { fr: "Référencée dans 40 points de vente premium", en: "Listed in 40 premium retailers" },
    cover: u("photo-1556228578-8c89e6adf883"),
    brand: {
      bg: "#F4E9E1",
      fg: "#3A2A22",
      accent: "#D98E6A",
      colors: [
        { hex: "#F4E9E1", name: { fr: "Poudre", en: "Powder" } },
        { hex: "#D98E6A", name: { fr: "Abricot", en: "Apricot" } },
        { hex: "#3A2A22", name: { fr: "Cacao", en: "Cocoa" } },
      ],
    },
    wordmarkStyle: "light",
    scope: { fr: "Stratégie, plateforme de marque, packaging", en: "Strategy, brand platform, packaging" },
    context: {
      fr: "Lueur vendait des soins naturels en ligne avec succès, mais son image « DIY » freinait son entrée chez les distributeurs haut de gamme.",
      en: "Lueur was successfully selling natural skincare online, but its “DIY” image was holding back its entry into high-end retail.",
    },
    challenge: {
      fr: "Monter en gamme sans renier l'engagement clean, et justifier un prix supérieur aux yeux d'une clientèle exigeante.",
      en: "Move upmarket without abandoning its clean commitment, and justify a higher price to a demanding clientele.",
    },
    solution: [
      { fr: "Une plateforme de marque centrée sur « l'éclat naturel », qui relie efficacité et sobriété.", en: "A brand platform built around “natural radiance”, linking efficacy and restraint." },
      { fr: "Une architecture de gamme simplifiée : de 24 à 9 références, plus lisibles en rayon.", en: "A simplified range architecture: from 24 to 9 products, easier to read on shelf." },
      { fr: "Un packaging en verre ambré et des étiquettes typographiques épurées.", en: "Amber glass packaging and clean typographic labels." },
    ],
    results: [
      { value: "40", label: { fr: "points de vente premium", en: "premium retailers" } },
      { value: "+27 %", label: { fr: "de panier moyen", en: "average basket" } },
      { value: "-62 %", label: { fr: "de références", en: "product references" } },
    ],
    gallery: [
      { kind: "palette", span: "wide" },
      { kind: "wordmark" },
      { kind: "img", src: u("photo-1556228578-8c89e6adf883"), alt: { fr: "Flacons de soin", en: "Skincare bottles" }, span: "wide" },
    ],
  },
  {
    slug: "racing-club-vallee",
    name: "RC Vallée",
    category: "identity",
    year: "2024",
    sector: { fr: "Club de sport · Football", en: "Sports club · Football" },
    tagline: { fr: "Un nouveau blason pour un club centenaire.", en: "A new crest for a hundred-year-old club." },
    highlight: { fr: "Record de ventes de maillots", en: "Record jersey sales" },
    cover: u("photo-1431324155629-1a6deb1dec8d"),
    brand: {
      bg: "#0E3B2E",
      fg: "#ffffff",
      accent: "#F5C518",
      colors: [
        { hex: "#0E3B2E", name: { fr: "Vert vallée", en: "Valley green" } },
        { hex: "#F5C518", name: { fr: "Or", en: "Gold" } },
        { hex: "#FFFFFF", name: { fr: "Blanc", en: "White" } },
      ],
    },
    wordmarkStyle: "condensed",
    scope: { fr: "Blason, identité, maillots, billetterie", en: "Crest, identity, kits, ticketing" },
    context: {
      fr: "Le Racing Club Vallée fête ses 100 ans et monte en division supérieure. Son blason, retouché au fil des décennies, était devenu illisible.",
      en: "Racing Club Vallée is celebrating its 100th anniversary and moving up a division. Its crest, tweaked over the decades, had become illegible.",
    },
    challenge: {
      fr: "Moderniser sans trahir l'histoire : les supporters devaient reconnaître leur club au premier coup d'œil.",
      en: "Modernise without betraying history: supporters had to recognise their club at first glance.",
    },
    solution: [
      { fr: "Une consultation des supporters pour identifier les symboles intouchables.", en: "A supporter consultation to identify the untouchable symbols." },
      { fr: "Un blason redessiné, plus simple, lisible du maillot jusqu'à l'icône d'application.", en: "A redrawn, simpler crest, legible from the jersey to the app icon." },
      { fr: "Une typographie condensée sur mesure pour les numéros et la signalétique du stade.", en: "A custom condensed typeface for numbers and stadium signage." },
    ],
    results: [
      { value: "+54 %", label: { fr: "de ventes de maillots", en: "jersey sales" } },
      { value: "87 %", label: { fr: "d'avis favorables des supporters", en: "supporter approval" } },
      { value: "3", label: { fr: "nouveaux partenaires signés", en: "new sponsors signed" } },
    ],
    gallery: [
      { kind: "img", src: u("photo-1431324155629-1a6deb1dec8d"), alt: { fr: "Stade de football", en: "Football stadium" }, span: "wide" },
      { kind: "wordmark" },
      { kind: "img", src: u("photo-1579952363873-27f3bade9f55"), alt: { fr: "Ballon sur la pelouse", en: "Ball on the pitch" } },
      { kind: "palette", span: "wide" },
    ],
  },
  {
    slug: "hotel-celeste",
    name: "Hôtel Céleste",
    category: "digital",
    year: "2025",
    sector: { fr: "Hôtellerie · Boutique-hôtel", en: "Hospitality · Boutique hotel" },
    tagline: { fr: "Un site qui donne envie de réserver en direct.", en: "A website that makes guests book direct." },
    highlight: { fr: "+45 % de réservations directes", en: "+45% direct bookings" },
    cover: u("photo-1566073771259-6a8506099945"),
    brand: {
      bg: "#E9EEF3",
      fg: "#1C2B3A",
      accent: "#5B8DB8",
      colors: [
        { hex: "#E9EEF3", name: { fr: "Ciel", en: "Sky" } },
        { hex: "#5B8DB8", name: { fr: "Azur doux", en: "Soft azure" } },
        { hex: "#1C2B3A", name: { fr: "Minuit", en: "Midnight" } },
      ],
    },
    wordmarkStyle: "serif",
    scope: { fr: "Site web, réservation, direction artistique", en: "Website, booking, art direction" },
    context: {
      fr: "Un boutique-hôtel de 32 chambres sur la côte basque dépendait à 80 % des plateformes de réservation et de leurs commissions.",
      en: "A 32-room boutique hotel on the Basque coast relied on booking platforms, and their commissions, for 80% of its bookings.",
    },
    challenge: {
      fr: "Créer un site qui transmette l'émotion du lieu et rende la réservation directe plus simple que sur les plateformes.",
      en: "Create a website that conveys the emotion of the place and makes direct booking easier than on the platforms.",
    },
    solution: [
      { fr: "Un shooting photo dirigé par Reborn, à l'heure dorée, pour une image singulière.", en: "A photo shoot directed by Reborn, at golden hour, for a distinctive image." },
      { fr: "Un parcours de réservation en 3 étapes, pensé mobile d'abord.", en: "A 3-step booking journey, designed mobile-first." },
      { fr: "Un site bilingue optimisé pour le référencement local.", en: "A bilingual website optimised for local search." },
    ],
    results: [
      { value: "+45 %", label: { fr: "de réservations directes", en: "direct bookings" } },
      { value: "1,2 s", label: { fr: "de temps de chargement", en: "load time" } },
      { value: "-30 %", label: { fr: "de commissions versées", en: "commissions paid" } },
    ],
    gallery: [
      { kind: "img", src: u("photo-1566073771259-6a8506099945"), alt: { fr: "Piscine de l'hôtel", en: "Hotel pool" }, span: "wide" },
      { kind: "img", src: u("photo-1582719478250-c89cae4dc85b"), alt: { fr: "Chambre de l'hôtel", en: "Hotel room" } },
      { kind: "wordmark" },
      { kind: "palette", span: "wide" },
    ],
  },
  {
    slug: "atelier-nomade",
    name: "Atelier Nomade",
    category: "strategy",
    year: "2023",
    sector: { fr: "Mode · Prêt-à-porter", en: "Fashion · Ready-to-wear" },
    tagline: { fr: "Une marque de mode responsable qui assume son style.", en: "A responsible fashion brand that owns its style." },
    highlight: { fr: "Lancement à l'international", en: "International launch" },
    cover: u("photo-1441986300917-64674bd600d8"),
    brand: {
      bg: "#EFE8DD",
      fg: "#1F1D1A",
      accent: "#9C4A2F",
      colors: [
        { hex: "#EFE8DD", name: { fr: "Écru", en: "Ecru" } },
        { hex: "#9C4A2F", name: { fr: "Terre cuite", en: "Terracotta" } },
        { hex: "#1F1D1A", name: { fr: "Encre", en: "Ink" } },
      ],
    },
    wordmarkStyle: "wide",
    scope: { fr: "Stratégie, campagne, e-shop", en: "Strategy, campaign, e-shop" },
    context: {
      fr: "Atelier Nomade fabrique des vêtements en séries limitées dans des ateliers européens. La marque voulait s'exporter, mais son discours se perdait parmi les marques « éthiques ».",
      en: "Atelier Nomade makes limited-run clothing in European workshops. The brand wanted to expand abroad, but its message was lost among “ethical” brands.",
    },
    challenge: {
      fr: "Parler de style avant de parler d'engagement, pour séduire au-delà des convaincus.",
      en: "Talk about style before talking about commitment, to appeal beyond the already convinced.",
    },
    solution: [
      { fr: "Un positionnement « le voyage comme style de vie », porté par une signature forte.", en: "A “travel as a way of life” positioning, carried by a strong tagline." },
      { fr: "Une campagne photo tournée sur trois continents, en lumière naturelle.", en: "A photo campaign shot on three continents, in natural light." },
      { fr: "Un e-shop éditorial où chaque pièce raconte son atelier d'origine.", en: "An editorial e-shop where each piece tells the story of its workshop." },
    ],
    results: [
      { value: "5", label: { fr: "nouveaux pays livrés", en: "new countries served" } },
      { value: "+63 %", label: { fr: "de chiffre d'affaires en ligne", en: "online revenue" } },
      { value: "2,1 M", label: { fr: "de vues pour la campagne", en: "campaign views" } },
    ],
    gallery: [
      { kind: "img", src: u("photo-1490481651871-ab68de25d43d"), alt: { fr: "Portant de vêtements", en: "Clothing rack" }, span: "wide" },
      { kind: "wordmark" },
      { kind: "img", src: u("photo-1441986300917-64674bd600d8"), alt: { fr: "Boutique", en: "Store" } },
      { kind: "palette", span: "wide" },
    ],
  },
  {
    slug: "koen",
    name: "Kōen",
    category: "naming",
    year: "2024",
    sector: { fr: "Boissons · Thé premium", en: "Beverages · Premium tea" },
    tagline: { fr: "Nommer une gamme de thés japonais pour l'Europe.", en: "Naming a Japanese tea range for Europe." },
    highlight: { fr: "Nom déposé dans 12 pays", en: "Name registered in 12 countries" },
    cover: u("photo-1544787219-7f47ccb76574"),
    brand: {
      bg: "#DCE5D3",
      fg: "#1E2A1E",
      accent: "#5E7B4C",
      colors: [
        { hex: "#DCE5D3", name: { fr: "Matcha clair", en: "Light matcha" } },
        { hex: "#5E7B4C", name: { fr: "Sencha", en: "Sencha" } },
        { hex: "#1E2A1E", name: { fr: "Bambou nuit", en: "Night bamboo" } },
      ],
    },
    wordmarkStyle: "light",
    scope: { fr: "Naming, identité, packaging", en: "Naming, identity, packaging" },
    context: {
      fr: "Un importateur lyonnais lance une gamme de thés japonais de producteurs familiaux, destinée aux épiceries fines européennes.",
      en: "A Lyon-based importer is launching a range of Japanese teas from family growers, aimed at European delicatessens.",
    },
    challenge: {
      fr: "Un nom court, prononçable dans toutes les langues européennes, qui évoque le Japon sans cliché.",
      en: "A short name, easy to pronounce in every European language, evoking Japan without clichés.",
    },
    solution: [
      { fr: "« Kōen », le parc en japonais : un lieu de pause, de calme et de partage.", en: "“Kōen”, Japanese for park: a place of pause, calm and sharing." },
      { fr: "Plus de 300 pistes explorées, 12 testées auprès de consommateurs dans 4 pays.", en: "Over 300 routes explored, 12 tested with consumers in 4 countries." },
      { fr: "Un packaging inspiré des cartes de jardins japonais, une couleur par terroir.", en: "Packaging inspired by Japanese garden maps, one colour per terroir." },
    ],
    results: [
      { value: "12", label: { fr: "pays de dépôt", en: "countries registered" } },
      { value: "300+", label: { fr: "noms explorés", en: "names explored" } },
      { value: "92 %", label: { fr: "de mémorisation en test", en: "recall in testing" } },
    ],
    gallery: [
      { kind: "wordmark", span: "wide" },
      { kind: "img", src: u("photo-1544787219-7f47ccb76574"), alt: { fr: "Tasse de thé", en: "Cup of tea" } },
      { kind: "palette", span: "wide" },
    ],
  },
  {
    slug: "volta",
    name: "Volta",
    category: "digital",
    year: "2025",
    sector: { fr: "Mobilité · Vélo électrique", en: "Mobility · E-bike" },
    tagline: { fr: "L'app et le site d'une marque de vélos électriques urbains.", en: "App and website for an urban e-bike brand." },
    highlight: { fr: "50 000 téléchargements", en: "50,000 downloads" },
    cover: u("photo-1485965120184-e220f721d03e"),
    brand: {
      bg: "#111111",
      fg: "#ffffff",
      accent: "#FF5A1F",
      colors: [
        { hex: "#111111", name: { fr: "Carbone", en: "Carbon" } },
        { hex: "#FF5A1F", name: { fr: "Étincelle", en: "Spark" } },
        { hex: "#F2F2F2", name: { fr: "Aluminium", en: "Aluminium" } },
      ],
    },
    wordmarkStyle: "italic",
    scope: { fr: "App mobile, site web, motion", en: "Mobile app, website, motion" },
    context: {
      fr: "Volta conçoit des vélos électriques connectés pour les citadins. La marque lançait son application de location longue durée.",
      en: "Volta designs connected e-bikes for city dwellers. The brand was launching its long-term rental app.",
    },
    challenge: {
      fr: "Rendre l'abonnement aussi simple que de prendre un vélo, et faire de l'app un vrai compagnon de trajet.",
      en: "Make subscribing as simple as grabbing a bike, and turn the app into a true riding companion.",
    },
    solution: [
      { fr: "Un parcours d'abonnement en moins de 2 minutes, testé avec 40 utilisateurs.", en: "A sign-up journey under 2 minutes, tested with 40 users." },
      { fr: "Une interface sombre et contrastée, lisible en plein soleil comme de nuit.", en: "A dark, high-contrast interface, readable in full sun and at night." },
      { fr: "Des micro-animations qui donnent de l'énergie à chaque trajet.", en: "Micro-animations that energise every ride." },
    ],
    results: [
      { value: "50k", label: { fr: "téléchargements", en: "downloads" } },
      { value: "1 min 40", label: { fr: "pour s'abonner", en: "to subscribe" } },
      { value: "4,7/5", label: { fr: "note sur les stores", en: "app store rating" } },
    ],
    gallery: [
      { kind: "img", src: u("photo-1485965120184-e220f721d03e"), alt: { fr: "Vélo en ville", en: "Bike in the city" }, span: "wide" },
      { kind: "wordmark" },
      { kind: "palette", span: "wide" },
    ],
  },
];

export const FEATURED = ["etape-rose", "racing-club-chambery", "maison-ardoise"];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
