# Reborn — site de l'agence de branding

Site vitrine bilingue (FR / EN) de **Reborn**, agence de branding : « On fait renaître les marques. »

## Stack

- [Next.js 15](https://nextjs.org) (App Router, export statique) + React 19
- Tailwind CSS 4
- Motion (animations au scroll, transitions de pages en rideau, curseur personnalisé, boutons magnétiques, segmented control, toggle de langue)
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
| `lib/content.ts` | Tous les textes FR/EN (accueil, agence, contact, footer) |
| `lib/projects.ts` | Les 10 projets et leurs études de cas (avec chapitres optionnels : affiches, portraits, feed, détails) |
| `lib/services.ts` | Les 6 services |
| `lib/bot.ts` | Réponses et mots-clés du bot (FR/EN) |
| `public/projets/etape-rose/` | Visuels de l'étude de cas L'étape Rose |
| `public/projets/racing-club-chambery/` | Visuels de l'étude de cas Racing Club Chambéry |

## À remplacer avant la mise en ligne

Certains contenus sont des **exemples** à remplacer par de vraies informations (faux avis et chiffres inventés = pratique commerciale trompeuse) :

- Chiffres clés (120+ projets, 12 ans, 98 %) — `lib/content.ts` → `HOME.stats`
- Témoignages clients — `HOME.testimonials`
- Équipe (4 membres fictifs, photos Unsplash) — `AGENCY.team`
- Projets fictifs (Orbe, Maison Ardoise, Lueur, RC Vallée, Hôtel Céleste, Atelier Nomade, Kōen, Volta) et leurs résultats — `lib/projects.ts`
- Logos « Ils nous font confiance » (noms des projets fictifs)
- Téléphone, adresse et liens réseaux sociaux — `CONTACT`
- Fourchettes de prix et délais donnés par le bot — `lib/bot.ts`
- FAQ de la page Services (prix, délais, travail à l'international, suivi après livraison) — `SERVICES_PAGE.faq`
- Avant / Après de l'accueil (« Le Bistrot du 11e » → Maison Ardoise, projet fictif) — `components/BeforeAfter.tsx`

Deux études de cas sont de vrais projets : **L'étape Rose**, présentée comme projet conceptuel de fin d'études (LISAA), et **Racing Club Chambéry**, client régulier (affiches de match, résultats, media day ; visuels dans `public/projets/racing-club-chambery/`).

Le formulaire « Démarrer un projet » simule l'envoi : à brancher sur un service (Formspree, Resend, etc.) dans `components/views/ContactView.tsx`.
