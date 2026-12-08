# Portfolio

Portfolio d'alternance mis en scène comme le **drop d'une capsule streetwear** :
noir textile tissé, gris chiné, carton d'étiquette, et un blanc pur réservé à ce
qui tourne en production. Le hero est une étiquette suspendue dont la souche
télécharge le CV. Les projets forment la capsule Garden, reliés par des cordons
qui portent leurs vraies interfaces. Les expériences sont des collabs, chacune
avec son étiquette d'entretien.

## Stack

- **Next.js 15** (App Router, export statique) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (thème par tokens `@theme`)
- **GSAP** + **ScrollTrigger** (axe de lecture, fil de la capsule)
- **Lenis** (smooth scroll)
- Une seule police : **Archivo**, pilotée par son axe de largeur (wdth 62 → 125)

Les captures des projets vivent dans `public/projects/` : en gris au repos, en
couleur au survol. `prefers-reduced-motion` est respecté (l'étiquette pend,
immobile, et rien ne défile tout seul).

## Lancer le projet

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Autres commandes :

```bash
pnpm build                # export statique dans out/
pnpm exec tsc --noEmit    # vérification des types
```

## Déploiement

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui build
l'export statique et le publie sur GitHub Pages : https://amirormir.github.io

## Design

- `PRODUCT.md` : la cible (recruteurs d'alternance), les trois messages, le ton.
- `DESIGN.md` : le système visuel (couleurs, typo, composants, règles), doublé
  de `.impeccable/design.json`.
- `.impeccable/` : le contrat de direction de la page et les croquis de recherche.

## ✏️ Modifier mon contenu

**Tout le texte et toutes les données vivent dans un seul fichier :**

```
src/data/content.ts
```

Aucune chaîne n'est écrite en dur dans les composants. Pour tout changer
(nom, poste, projets, expériences, liens…), tu n'édites que ce fichier.

- `site` : titre d'onglet, description, année.
- `identity` / `availability` : ton nom, ton poste et l'alternance recherchée
  (durée, rythme, école, début, CV).
- `drop` : l'étiquette du hero (impression ton sur ton, édition, origine,
  libellés d'entretien, codes, souche).
- `nav` : les entrées du menu.
- `about` : la déclaration et ta bio, au dos de l'étiquette.
- `work` / `projects` : la capsule. Chaque pièce a son nom, son statut, son
  accroche, sa composition, ses points forts, ses captures et ses liens. Un
  statut qui contient « production » imprime l'étiquette en blanc ; sinon elle
  passe en gris chiné.
- `experience` : les collabs (poste, lieu, période, durée, contrat,
  réalisations) et l'emplacement de la prochaine.
- `contact` : l'invite, tes liens et l'impression ton sur ton du bas.
- `footer` / `ui` : mentions et libellés d'interface.

Les types (`Content`, `Project`, etc.) sont définis en haut du fichier ; ton
éditeur t'autocomplète et signale toute erreur de structure.

## Structure

```
src/
├─ app/
│  ├─ layout.tsx        # police Archivo, métadonnées, Frame, Motion, Footer
│  ├─ page.tsx          # assemblage : Drop, Capsule, Collabs, Contact
│  └─ globals.css       # tokens du thème, sergé, étiquettes, états d'animation
├─ components/
│  ├─ Motion.tsx        # Lenis + GSAP/ScrollTrigger (tout ce qui bouge hors étiquette)
│  ├─ Frame.tsx         # habillage fixe : étiquette tissée, navigation, axe des sections
│  ├─ Menu.tsx          # navigation au téléphone, panneau plein écran
│  ├─ Drop.tsx          # hero : l'étiquette, son avant et son dos
│  ├─ HangTag.tsx       # l'étiquette suspendue : balancement amorti, retournement
│  ├─ CodeBarres.tsx    # le code-barres du pied d'étiquette
│  ├─ Capsule.tsx       # les projets : le portant, les pièces, le hors-série
│  ├─ Piece.tsx         # une pièce : étiquette, captures, étiquette d'entretien
│  ├─ Collabs.tsx       # les expériences et la prochaine collab
│  ├─ Contact.tsx
│  ├─ Footer.tsx        # l'étiquette tissée cousue au bas
│  ├─ Icon.tsx          # les pictos SVG
│  └─ MotsComposes.tsx  # un mot à trait d'union ne se coupe pas
├─ data/
│  └─ content.ts        # ← LE fichier à éditer
└─ lib/
   ├─ gsap.ts           # enregistrement des plugins GSAP
   └─ typo.ts           # espaces insécables du texte affiché
```
