# Reborn — site de l'agence de branding

Site vitrine bilingue (FR / EN) de **Reborn**, agence de branding : « On fait renaître les marques. »

## Stack

- [Next.js 15](https://nextjs.org) (App Router, export statique) + React 19
- Tailwind CSS 4
- Motion (animations au scroll, transitions de pages en rideau, curseur personnalisé, boutons magnétiques, ateliers interactifs, toggle de langue)
- Lenis (scroll fluide)
- Three.js (forme organique bleu azur du hero, chargée à la demande)
- LottieFiles (`@lottiefiles/dotlottie-react`, animation de confirmation du formulaire, WASM auto-hébergé dans `public/lottie`)
- Lucide (icônes)
- Police Poppins (300 à 800) via `next/font`

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # génère le site statique dans /out
```

Déploiement conseillé : importer le dépôt sur Vercel (aucune configuration nécessaire). Le dossier `out/` peut aussi être servi par n'importe quel hébergeur statique.

## Structure

| Dossier | Contenu |
| --- | --- |
| `app/` | Pages : accueil, `projets/` (+ études de cas `projets/[slug]`), `services/`, `agence/`, `demarrer-un-projet/` |
| `components/` | Header iOS, toggle FR/EN, preloader, bot « Mon copain Reborn », footer, cartes… |
| `components/views/` | Contenu de chaque page |
| `components/play/` | Le point vivant de « reborn. » (`DotFace`, `LivingTitle`), les sauts (`hop.ts`) et le petit moteur physique (`physics.ts`) |
| `components/projects/` | Page Projets : filtres métier / secteur, mosaïque, « Surprends-moi », archives |
| `components/agency/` | Page L'agence : phrase qui s'écroule, portraits, équipe, planche à dessin, valeurs en points lumineux, photos suspendues, mur des marques |
| `components/services/` | Page Services : bac de mots, un atelier par service, process en escalier, cartes des secteurs |
| `lib/content.ts` | Tous les textes FR/EN (accueil, projets, agence, services, contact, footer) |
| `lib/projects.ts` | Les 9 projets et leurs études de cas (avec chapitres optionnels : affiches, portraits, feed, détails), les secteurs ; `archived` range un projet dans « Et celles d'avant » |
| `lib/services.ts` | Les 6 services |
| `lib/bot.ts` | Réponses et mots-clés du bot (FR/EN) |
| `public/projets/etape-rose/` | Visuels de l'étude de cas L'étape Rose |
| `public/projets/racing-club-chambery/` | Visuels de l'étude de cas Racing Club Chambéry |

## Le point

Le point bleu de « reborn. » termine le titre de chaque page et y a un rôle : il choisit un projet au hasard (Projets), fait tomber la phrase pour la faire renaître (L'agence), plonge dans le bac de mots (Services). Chaque interaction a un équivalent au clavier, et tout s'affiche à l'arrêt si le visiteur a demandé moins de mouvement.

Sur la page Services, le nom de marque saisi suit tous les ateliers, puis préremplit le formulaire de contact (gardé dans l'onglet seulement, `sessionStorage`).

Liens utiles : `/projets/?metier=identity` et `/projets/?secteur=sport` ouvrent la page Projets déjà filtrée.

## À remplacer avant la mise en ligne

Certains contenus sont des **exemples** à remplacer par de vraies informations (faux avis et chiffres inventés = pratique commerciale trompeuse) :

- Chiffres clés (120+ projets, 12 ans, 98 %) — `lib/content.ts` → `HOME.stats`
- Témoignages clients — `HOME.testimonials`
- Équipe (4 membres fictifs, photos Unsplash ; au survol, chaque portrait devient un point) — `AGENCY.team`
- Projets fictifs (Orbe, Maison Ardoise, Lueur, Hôtel Céleste, Atelier Nomade, Kōen, Volta) et leurs résultats — `lib/projects.ts`
- Logos « Ils nous font confiance » et « Les marques derrière nos projets » (noms des projets fictifs tant que `CLIENT_LOGOS` est vide) — `lib/content.ts`
- Téléphone, adresse et liens réseaux sociaux — `CONTACT`
- Fourchettes de prix et délais donnés par le bot — `lib/bot.ts`
- FAQ de la page Services (prix, délais, travail à l'international, suivi après livraison) — `SERVICES_PAGE.faq`
- Avant / Après de l'accueil (« Le Bistrot du 11e » → Maison Ardoise, projet fictif) — `components/BeforeAfter.tsx`

Deux études de cas sont de vrais projets : **L'étape Rose**, présentée comme projet conceptuel de fin d'études (LISAA), et **Racing Club Chambéry**, client régulier (affiches de match, résultats, media day ; visuels dans `public/projets/racing-club-chambery/`).

Le formulaire « Démarrer un projet » simule l'envoi : à brancher sur un service (Formspree, Resend, etc.) dans `components/views/ContactView.tsx`.
