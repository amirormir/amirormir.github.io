# Portfolio

Portfolio de développeur — sobre, sombre, typographique. Construit comme la
**documentation d'un système** : filets lumineux, annotations en monospace, et
les projets rendus comme des fiches techniques. Garden et Replay-service sont
reliés par un connecteur tracé au scroll pour matérialiser leur écosystème.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS 4** (thème par tokens, mode sombre)
- **GSAP** + **ScrollTrigger** (reveals, parallaxe, tracé de ligne)
- **Lenis** (smooth scroll)
- Polices : Bricolage Grotesque (display) · Hanken Grotesk (texte) · JetBrains Mono (données)

Aucune image : tout repose sur la typographie, le mouvement et la mise en page.
`prefers-reduced-motion` est respecté (animations désactivées, état final figé).

## Lancer le projet

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Autres commandes :

```bash
pnpm build      # export statique dans out/
pnpm lint       # vérifications
```

## Déploiement

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui build
l'export statique et le publie sur GitHub Pages : https://amirormir.github.io

## ✏️ Modifier mon contenu

**Tout le texte et toutes les données vivent dans un seul fichier :**

```
src/data/content.ts
```

Aucune chaîne n'est écrite en dur dans les composants. Pour tout changer
(nom, titre, bio, projets, liens…), tu n'édites que ce fichier.

Repère les marqueurs **`TODO`** : ce sont les placeholders perso à remplir.

- `identity` — ton nom, ton rôle, l'accroche du hero, l'intro.
- `about` — la déclaration, ta bio (paragraphes) et les « faits » annexes.
- `projects` — le tableau des projets : chaque fiche (nom, accroche, stack,
  points forts, liens). Le champ `linkedTo` relie un projet à un autre et
  déclenche le connecteur d'écosystème tracé au scroll.
- `contact` — l'invite et tes liens (email, GitHub, LinkedIn, Discord…).
- `site` / `footer` — titre d'onglet, description, mentions.

Les types (`Content`, `Project`, etc.) sont exportés en bas du fichier ; ton
éditeur t'autocomplète et signale toute erreur de structure.

## Structure

```
src/
├─ app/
│  ├─ layout.tsx        # polices, métadonnées, habillage (Frame), Motion, Footer
│  ├─ page.tsx          # assemblage des sections
│  └─ globals.css       # tokens du thème, grain, filets, états d'animation
├─ components/
│  ├─ Motion.tsx        # Lenis + GSAP/ScrollTrigger (toute l'orchestration)
│  ├─ Frame.tsx         # nav fixe + barre de progression + annotations
│  ├─ Hero.tsx          # accroche + reveal typographique d'entrée
│  ├─ About.tsx         # à propos
│  ├─ Projects.tsx      # section projets + connecteur d'écosystème
│  ├─ ProjectCard.tsx   # fiche projet réutilisable
│  ├─ Contact.tsx       # liens cliquables
│  └─ Footer.tsx
├─ data/
│  └─ content.ts        # ← LE fichier à éditer
└─ lib/
   └─ gsap.ts           # enregistrement des plugins GSAP
```
