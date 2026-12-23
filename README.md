# Reborn — site de l'agence de branding

Site vitrine bilingue (FR / EN) de **Reborn**, agence de branding : « On fait renaître les marques. »

## Stack

- [Next.js 15](https://nextjs.org) (App Router, export statique) + React 19
- Tailwind CSS 4 (échelle typographique, couleurs et espacements dans `app/globals.css`)
- Motion (tout ce qui avance avec le défilement)
- Lenis (défilement fluide)
- Three.js (lumière lente du fond azur de l'accueil, chargée à la demande)
- LottieFiles (`@lottiefiles/dotlottie-react`, animation de confirmation du formulaire, WASM auto-hébergé dans `public/lottie`)
- Lucide (icônes)
- Police Poppins (400, 500, 600, 800) via `next/font`

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # génère le site statique dans /out
```

Déploiement conseillé : importer le dépôt sur Vercel (aucune configuration nécessaire). Le dossier `out/` peut aussi être servi par n'importe quel hébergeur statique.

## Parti pris

L'essentiel d'abord : une idée par écran, peu de mots, les visuels des projets en très grand. Rien à manipuler pour comprendre le site, le mouvement vient seulement du défilement :

- le point azur de « reborn. » termine le titre de chaque page ; sur l'accueil, il grandit jusqu'à remplir l'écran ;
- les phrases importantes s'allument mot à mot (`LightText`) ;
- les images s'ouvrent jusqu'aux bords de l'écran (`Unfold`) ou se posent dans leur cadre (`Settle`) ;
- les projets de l'accueil s'empilent, les rangées avancent de côté (`Glide`).

Si le visiteur a demandé moins de mouvement, tout s'affiche à l'arrêt. Le menu s'efface quand on descend et revient quand on remonte ; il prend la couleur de la section qu'il survole (`data-theme` dans `components/Header.tsx`).

## Structure

| Dossier | Contenu |
| --- | --- |
| `app/` | Pages : accueil, `projets/` (+ études de cas `projets/[slug]`), `services/`, `agence/`, `demarrer-un-projet/` |
| `components/views/` | Contenu de chaque page |
| `components/home/` | Ouverture de l'accueil : photo, point azur, phrase, projets empilés |
| `components/motion/` | Les quelques mouvements du site et le défilement fluide |
| `components/ui.tsx` | Bouton, lien, titre de page, image |
| `components/ProjectVisuals.tsx` | Visuels et grandes cartes des projets |
| `components/CaseChapters.tsx` | Chapitres des études de cas : affiches, portraits, feed, détails |
| `components/` | Menu, pied de page, toggle FR/EN, FAQ, bot « Mon copain Reborn » |
| `lib/content.ts` | Tous les textes FR/EN (accueil, projets, agence, services, contact, footer) |
| `lib/projects.ts` | Les 9 projets et leurs études de cas ; `FEATURED` choisit ceux de l'accueil |
| `lib/services.ts` | Les 6 services |
| `lib/bot.ts` | Réponses et mots-clés du bot (FR/EN) |
| `public/projets/` | Visuels de L'étape Rose, du Racing Club Chambéry et du site Reborn |

Liens utiles : `/projets/?metier=identity` ouvre la page Projets déjà filtrée, `/services/#naming` mène à un service, `/demarrer-un-projet/?type=digital` préremplit le type de projet.

## À remplacer avant la mise en ligne

Certains contenus sont des **exemples** à remplacer par de vraies informations (des clients, une équipe ou des résultats inventés = pratique commerciale trompeuse) :

- Équipe (4 membres fictifs, photos Unsplash) : `AGENCY.team` dans `lib/content.ts`
- Projets fictifs (Orbe, Maison Ardoise, Lueur, Hôtel Céleste, Atelier Nomade, Kōen, Volta) et leurs résultats : `lib/projects.ts`
- « Ils nous font confiance » : la section affiche les noms des projets, fictifs compris, tant que `CLIENT_LOGOS` est vide dans `lib/content.ts`
- Téléphone, adresse et liens des réseaux sociaux : `CONTACT` dans `lib/content.ts`
- Mentions légales et politique de confidentialité : annoncées dans le pied de page, pages à écrire
- Fourchettes de prix et délais donnés par le bot : `lib/bot.ts`
- FAQ et durées des étapes de la page Services (prix, délais, travail à l'international, suivi après livraison) : `SERVICES_PAGE` dans `lib/content.ts`

Deux études de cas sont de vrais projets, et ce sont les seules mises en avant sur l'accueil : **L'étape Rose**, présentée comme projet conceptuel de fin d'études (LISAA), et **Racing Club Chambéry**, client régulier (affiches de match, résultats, media day).

Le visuel du service « Site web & Digital » (`public/projets/reborn/site.jpg`) est une capture de l'accueil : à refaire si l'accueil change.

Le formulaire « Démarrer un projet » simule l'envoi : à brancher sur un service (Formspree, Resend, etc.) dans `components/views/ContactView.tsx`.
