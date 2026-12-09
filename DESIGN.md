---
name: "Le Drop — IRADI Amir"
description: "Portfolio d'alternance mis en scène comme le drop d'une capsule streetwear : noir textile tissé, gris chiné, carton d'étiquette, et le blanc pur des pièces de la capsule."
colors:
  blanc: "#ffffff"
  chine: "#8a8a87"
  noir: "#0b0b0b"
  tisse: "#141414"
  carton: "#efefec"
  trame: "#2a2a29"
  graphite: "#4a4a47"
  lisiere: "#262626"
  surpiqure: "#3b3b3a"
  impression-noir: "#151515"
  impression-tisse: "#1f1f1e"
typography:
  display:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "8.5rem"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.01em"
    fontVariation: '"wdth" 62'
  headline:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "5.75rem"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.01em"
    fontVariation: '"wdth" 62'
  title:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 850
    lineHeight: 1.05
    fontVariation: '"wdth" 72'
  body:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: '"wdth" 100'
  body-lead:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: '"wdth" 100'
  chiffre:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 900
    lineHeight: 0.9
    fontVariation: '"wdth" 62'
  label:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.16em"
    fontVariation: '"wdth" 100'
  label-bouton:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    lineHeight: 1.55
    letterSpacing: "0.18em"
    fontVariation: '"wdth" 100'
  label-tissee:
    fontFamily: "Archivo, 'Arial Narrow', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0.28em"
    fontVariation: '"wdth" 112'
rounded:
  none: "0px"
spacing:
  u: "16px"
  gouttiere: "16px"
  gouttiere-tablette: "32px"
  gouttiere-bureau: "64px"
  souffle-haut-min: "96px"
  souffle-haut-max: "184px"
  souffle-bas-min: "48px"
  souffle-bas-max: "88px"
components:
  bouton-plein:
    backgroundColor: "{colors.carton}"
    textColor: "{colors.noir}"
    typography: "{typography.label-bouton}"
    rounded: "{rounded.none}"
    padding: "0px 22px"
    height: "52px"
  bouton-plein-hover:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.noir}"
  bouton:
    backgroundColor: "transparent"
    textColor: "{colors.blanc}"
    typography: "{typography.label-bouton}"
    rounded: "{rounded.none}"
    padding: "0px 22px"
    height: "52px"
  bouton-hover:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.noir}"
  menu-bouton:
    backgroundColor: "{colors.tisse}"
    textColor: "{colors.carton}"
    rounded: "{rounded.none}"
    padding: "0px 16px"
    height: "44px"
  tissee:
    backgroundColor: "{colors.tisse}"
    textColor: "{colors.carton}"
    typography: "{typography.label-tissee}"
    rounded: "{rounded.none}"
    padding: "11px 22px 10px 28px"
  nav-lien:
    textColor: "{colors.chine}"
  nav-lien-hover:
    textColor: "{colors.carton}"
  nav-lien-actif:
    textColor: "{colors.blanc}"
  etiquette:
    backgroundColor: "{colors.carton}"
    textColor: "{colors.noir}"
    rounded: "{rounded.none}"
    padding: "3.875em 2.125em 1.75em"
    width: "24.5em"
  souche:
    backgroundColor: "{colors.noir}"
    textColor: "{colors.blanc}"
    rounded: "{rounded.none}"
    padding: "0px 2.125em"
    height: "6.375em"
  tag-piece:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.noir}"
    rounded: "{rounded.none}"
    padding: "48px 28px 28px"
  mini-tag:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.noir}"
    rounded: "{rounded.none}"
    padding: "30px 18px 16px"
    width: "190px"
  index-piece:
    textColor: "{colors.blanc}"
    typography: "{typography.title}"
  collab-titre:
    textColor: "{colors.blanc}"
  collab-titre-archive:
    textColor: "{colors.chine}"
  entretien-plie:
    backgroundColor: "{colors.tisse}"
    textColor: "{colors.carton}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0px 20px"
    height: "52px"
  lien-via:
    backgroundColor: "{colors.tisse}"
    textColor: "{colors.blanc}"
    rounded: "{rounded.none}"
    padding: "6px 12px 5px"
  contact-lien:
    textColor: "{colors.blanc}"
    padding: "22px 0px"
  contact-lien-hover:
    backgroundColor: "{colors.carton}"
    textColor: "{colors.noir}"
    padding: "22px 16px"
  tag-vitrine:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.noir}"
    rounded: "{rounded.none}"
    padding: "56px 32px 30px"
  suivi:
    backgroundColor: "{colors.tisse}"
    textColor: "{colors.carton}"
    typography: "{typography.chiffre}"
    rounded: "{rounded.none}"
    padding: "18px 20px 18px 34px"
  ecran:
    backgroundColor: "{colors.tisse}"
    rounded: "{rounded.none}"
  ecran-bouton:
    backgroundColor: "{colors.tisse}"
    textColor: "{colors.carton}"
    rounded: "{rounded.none}"
    padding: "0px 16px"
    height: "44px"
  ecran-bouton-hover:
    textColor: "{colors.blanc}"
  cousu:
    backgroundColor: "{colors.tisse}"
    textColor: "{colors.carton}"
    rounded: "{rounded.none}"
  suite-retour:
    textColor: "{colors.carton}"
  suite-retour-hover:
    textColor: "{colors.blanc}"
---

# Design System: Le Drop — IRADI Amir

## Overview

**Creative North Star: "Le Drop"**

Le portfolio est mis en scène comme le drop d'une capsule streetwear. Amir est l'étiquette suspendue : un carton qui pend à son cordon au centre du premier écran, imprimé des faits de l'alternance comme une étiquette d'entretien, et dont la souche détachable est le CV. Les projets sont les pièces de la capsule, chacune étiquetée (composition, statut, entretien) et reliée aux autres par ses vraies interfaces ; les entreprises sont des collabs ; le contact est la prochaine collab, un emplacement encore vide. Tout le vocabulaire visuel vient de la confection et du merch de rap : étiquettes cartonnées à œillet et cordon, étiquettes tissées surpiquées, étiquettes d'entretien, codes-barres, perforations, sachet scellé.

L'atmosphère tient dans les mots d'Amir : sombre, artistique, esthétique rappeur en noir, blanc et gris, minimaliste. Le fond est un noir textile tissé en sergé, les objets sont en carton ou en tissu, et la couleur n'existe que dans les captures et les sessions filmées des projets, révélée quand on les regarde. Une seule famille, Archivo, va du condensé noir des noms au large des étiquettes tissées. La densité est celle d'un lookbook : peu d'objets par écran, des titres immenses, et de petits libellés en capitales espacées qui jouent l'impression sur le carton.

Le monde refuse le portfolio de développeur par défaut : la grille de cartes égales, les pastilles de technos, le dégradé néon sur noir. L'accueil écrit deux moments, un objet à chaque bout de la page : en haut, l'étiquette qui se balance et se retourne, avec le pendentif « IA » en chrome refermé sur son cordon, qui se tord quand on la pousse ; en bas, au contact, le même pendentif en grand, qui fait un tour en arrivant. Le reste est visible d'emblée ; les pièces de la capsule pendent comme l'étiquette, reliées par leurs cordons, et se balancent un peu quand elles arrivent ; une pellicule de grain passe sur tout, sauf sur les captures.

Le chrome est le seul métal du monde, la quincaillerie du merch : le monogramme « IA » en capitales noires condensées, gonflé comme un coussin, avec sa bélière. Il est calculé en direct par un shader (ni image ni bibliothèque) et reflète un studio noir et blanc : il reste achromatique comme le reste.

Deux pièces ont aussi leur vitrine, une page à elles (`/projets/garden/`, `/projets/tcgarden/`) : la pièce une fois ouverte. Le sachet de la capsule y est déchiré à son pointillé, sa tête arrachée pend de travers, et le produit en sort déjà en marche, filmé sur une vraie session dans un téléphone ou une fenêtre de navigateur. Le même monde, sans changement de matière : l'étiquette blanche de la pièce, une étiquette de suivi tissée pour la preuve d'usage, les looks du produit en lookbook alterné, puis l'étiquette d'entretien dépliée. Là, le moment écrit n'est plus l'étiquette mais le produit qui tourne dans son écran.

**Key Characteristics:**
- Achromatique : noir textile, gris chiné, carton d'étiquette, blanc pur ; aucune couleur hors des captures et des écrans filmés.
- Les pièces sont toutes en blanc pur, sur leur étiquette comme dans l'index du hero, leur statut en toutes lettres ; pour les collabs, le statut se lit dans la matière : blanc pour la collab en cours, gris chiné pour l'archive, contour vide pour la prochaine.
- Une seule famille, Archivo, pilotée par son axe de largeur (wdth 62 à 115) et sa graisse (300 à 900).
- Les composants sont des objets de confection : étiquette cartonnée, étiquette tissée, étiquette d'entretien, code-barres, sachet scellé, sachet ouvert ; une seule pièce de métal, le pendentif chromé « IA ».
- Angles droits ; le carton a ses coins hauts coupés ; seuls l'œillet et la bélière du pendentif sont ronds.
- Plat : la profondeur vient de la matière (sergé, ton sur ton, carton qui pend, métal qui reflète), pas des ombres ; un grain de pellicule passe sur tout, sauf sur les captures.
- Des moments comptés : sur l'accueil, l'étiquette suspendue et sa breloque en haut, le pendentif qui tourne au contact en bas ; sur une vitrine, le produit filmé dans son écran. Chacun a un chemin sans mouvement.

## Colors

Une palette achromatique de matières (tissu, fil, carton) où le blanc pur n'est jamais un accent : c'est le carton des pièces, et ailleurs un statut.

### Primary
- **Blanc pur** (#ffffff): Les pièces : les étiquettes de pièce (accueil, vitrine, suite) et les mini-étiquettes du portant sont toutes blanches, que la pièce tourne ou non, et leur nom s'écrit en blanc dans l'index du hero (décidé avec Amir le 2026-12-09 ; leur statut se lit en toutes lettres sur l'étiquette). Sur une collab, il veut dire « en cours » : son titre et son état. Hors statut, il reste l'encre la plus haute sur le noir (19,7:1) : titres de section et de contact, valeurs de contact, interfaces du fil, lien courant de la navigation, anneau de focus, survol des boutons. Le contrat de direction disait « blanc pur réservé à ce qui tourne en production » ; cette réserve ne vaut plus que pour les collabs, plus pour les pièces.

### Secondary
- **Gris chiné** (#8a8a87): L'archive et le secondaire. Le titre des collabs terminées, « Hors-série », et toute l'information de second rang sur le noir : métadonnées, légendes, index, navigation au repos, phrases du fil, remplissage de l'axe. 5,7:1 sur noir, 5,3:1 sur tissé.

### Neutral
- **Noir textile** (#0b0b0b): Le tissu. Fond de page sous le sergé, encre de tout ce qui s'imprime sur carton, souche du CV, panneau du menu, couleur de thème du navigateur.
- **Noir tissé** (#141414): Un cran au-dessus du tissu. Étiquettes tissées (logo, bouton Menu, étiquette d'entretien, interfaces du fil), cadres des captures, corps du sachet.
- **Carton d'étiquette** (#efefec): Le texte courant sur noir (17:1), le bouton plein, la sélection de texte, les cordons du fil et le trait du patron. L'étiquette du hero en est la version modelée (dégradé #f2f2ef vers #e7e7e3 et reflet radial).
- **Trame** (#2a2a29): Filets et coutures. Séparateurs des collabs, des réalisations et du contact, bord de l'en-tête plein, cadres des captures et du patron, pointillé du hors-série, trait de l'axe des sections, poignée de la barre de défilement.
- **Graphite** (#4a4a47): Les traits discrets : le sachet scellé (contour, soudures, déchirure) et le tiret des repères de l'axe au repos.
- **Lisière** (#262626) et **Surpiqûre** (#3b3b3a): Le bord et la couture pointillée de chaque étiquette tissée. Ce sont des littéraux de `globals.css` (pas de variable `@theme`), repris à l'identique sur toutes les étiquettes tissées.
- **Impression noir** (#151515) et **Impression tissé** (#1f1f1e): Les encres ton sur ton (voir la règle plus bas).
- **Chrome** : le pendentif n'a pas de couleur à lui. Il reflète un studio en niveaux de gris (fond de 0,035 à 0,16 vers le haut, une grande boîte à lumière à droite, une petite à gauche, réflecteurs, plafond, liserés, horizon), passé par une tonalité ACES puis un gamma de 2,2 : du noir au blanc, rien d'autre.
- Les petits rendus de matière restent des littéraux locaux : cordon (#d4d4cf, #b9b9b3), anneaux d'œillet (#9c9c98, #d8d8d4, #77776f), perforation (#9e9e98), barre du portant (#6b6b68 vers #3a3a38), papier du patron (#0e0e0e), note de la souche (#a3a39e, 7,8:1 sur noir), repli des étiquettes tissées et dos du sachet ouvert (#0f0f0f), texte secondaire sur tissé (#c9c9c5 : étiquette d'entretien dépliée, détail des faits de suivi, coutures et interfaces d'une vitrine).

### Named Rules
**The Pure White Rule.** Les pièces de la capsule sont en blanc pur, toutes, qu'elles tournent ou non : le carton de leur étiquette, l'encre de leur nom dans l'index du hero ; leur statut se lit en toutes lettres sur l'étiquette. Ailleurs, le blanc pur marque la collab en cours ; le gris chiné marque l'archive et le secondaire ; la prochaine collab est un contour vide (`-webkit-text-stroke` blanc, remplissage transparent) qui ne se remplit qu'au survol ou au focus. La loi est portée par l'objet lui-même (le carton, l'encre du nom, le contour), jamais par un badge ou une pastille.

**The Color In Captures Rule.** La couleur n'existe que dans ce que les pièces montrent d'elles-mêmes : les captures de la capsule et les écrans filmés des vitrines. Au repos, ils sont en `grayscale(1) contrast(1.08) brightness(0.9)` et prennent leur couleur quand on les regarde (survol, ou 60 % à l'écran au toucher, en 0.8s). Une seule exception : l'écran qui sort du sachet ouvert, sujet du premier écran d'une vitrine, est regardé dès l'arrivée et reste en couleur. Les logos s'impriment en noir sur le carton (niveaux de gris et `multiply`).

**The Tone-on-Tone Rule.** Les impressions ton sur ton sont un décor de l'OWN-WORLD, un cran au-dessus de leur fond : « DROP 26 » en #151515 sur le noir du hero (1,08:1), « TCGarden » en #1f1f1e sur le sachet #141414 (1,12:1), et le nom de la pièce en #1f1f1e sur la face du sachet ouvert d'une vitrine (« GARDEN », « TCGARDEN », 128 unités de la grille du sachet). Elles sont `aria-hidden` et répètent un texte lisible posé juste à côté (« Drop 2026 » sur l'étiquette, le nom de la pièce sur son étiquette). Le détecteur les signale toujours, en conseil pour « DROP 26 » : c'est un écart accepté (du texte purement décoratif, hors des exigences de contraste), pas un contraste validé, et aucune information ne repose jamais sur elles.

## Typography

**Display Font:** Archivo (repli "Arial Narrow", system-ui, sans-serif)
**Body Font:** Archivo (la même famille)
**Label/Mono Font:** Archivo en capitales espacées ; `code` hérite de la famille

**Character:** Une seule famille variable, chargée par next/font avec son axe de largeur (wdth 62 à 125) en plus de la graisse. Le condensé noir des noms (wdth 62, 900) frappe comme un print de merch, le large des étiquettes tissées (wdth 110 à 115) se lit comme une couture ; toute la hiérarchie se règle dans la famille, par la largeur, la graisse et la casse.

### Hierarchy
- **Display** (900, wdth 62, clamp(3.5rem, 10.5vw, 8.5rem), 0.84, -0.01em, capitales): Titres de section, en blanc. La même voix porte le nom sur l'étiquette du hero (7.375 u, 0.82, -0.02em), les titres de collab (clamp(3rem, 9vw, 8rem), 0.86), le titre de contact (clamp(4rem, 15vw, 13rem), 0.82, -0.015em) et les liens du menu mobile (clamp(2.75rem, 13vw, 4.5rem), 0.95). Le frontmatter retient le plafond du clamp.
- **Headline** (900, wdth 62, clamp(3rem, 6.2vw, 5.75rem), 0.84, -0.01em, capitales): Le nom d'une pièce sur son étiquette. « Hors-série » prend cette voix en gris chiné (clamp(2.5rem, 6vw, 4.5rem), 0.9). Sur une vitrine : le nom de la pièce, h1 de la page (clamp(3.75rem, 6.4vw, 5.75rem) ; clamp(3rem, 5vw, 4.5rem) sur un écran bas), le nom d'un look (même clamp que la pièce, 0.86, `balance`), le nom de l'autre pièce dans la suite (clamp(3rem, 5.4vw, 4.75rem)) et « Retour à la capsule » en carton (clamp(2.75rem, 7vw, 6rem), 0.9).
- **Chiffre** (900, wdth 62, clamp(2.5rem, 3.6vw, 3.5rem), 0.9, carton): Les faits d'usage datés de l'étiquette de suivi d'une vitrine (« 61 », « 1,16 M ») ; 2.5rem sur un écran bas. Le frontmatter retient le plafond.
- **Title** (850, wdth 72, 26px, 1.05, capitales): Les noms en liste (index de la capsule, dernière collab du hero) ; les valeurs de contact montent à clamp(1.5rem, 4.4vw, 3.25rem). Voisins de largeur : la mini-étiquette (26px, 900, wdth 66), la prochaine collab (wdth 80), l'entrée et la sortie du patron (18px, 850, wdth 80), la souche (1.6875 u, 900, wdth 92).
- **Body** (400, wdth 100, 16px, 1.55): Texte courant en carton. Introductions en clamp(1.0625rem, 1.35vw, 1.25rem) sur 58ch au plus, résumés de collab en 18px sur 52ch, accroches de pièce en 18px, 600, 1.4, sur 34ch. Sur une vitrine, la légende d'un look prend la voix d'introduction sur 42ch, l'introduction de « Comment c'est cousu » la même en 1.6 sur 58ch ; composition, interfaces et coutures en 15px, 1.6 (détails en #c9c9c5, 14 à 15px). `text-wrap: pretty` sur les paragraphes, `balance` sur les titres.
- **Label** (700, 12px, 0.16em, capitales): L'impression du carton et des coutures : métadonnées, légendes, libellés de contact, sommaires. C'est une famille de 11 à 13px, en 600 à 800, interlettrée de 0.12 à 0.28em : boutons en 13px, 800, 0.18em ; étiquette tissée en 15px (13px au téléphone), 800, wdth 112, 0.28em ; ligne de rôle en wdth 115 ; libellés d'entretien en wdth 110. Index et numéros en `tabular-nums`. Sur une vitrine : libellés de suivi (11px, 800, 0.12em, chiné), bouton Pause / Lecture (11px, 700, 0.2em), mention des données sous un look (12px, 700, 0.16em, chiné), titres de l'étiquette cousue (12px, 800, wdth 110, 0.18em, chiné), titres des coutures (13px, 800, 0.12em). L'adresse de la barre du navigateur filmé est la seule ligne en bas de casse de cette famille (11px, 600, 0.02em, chiné) : c'est l'adresse réelle de la démo.

### Named Rules
**The One Family Rule.** Archivo seulement. La hiérarchie se règle par la largeur (wdth 62 pour les noms, 66 à 92 pour les noms en liste, 100 pour le texte et les libellés, 110 à 115 pour les étiquettes tissées), la graisse et la casse, jamais par une seconde famille.

**The 11px Floor Rule.** Aucun texte fonctionnel sous 11px. Une taille relative à l'étiquette (en em de `--u`) passe par `max(11px, …)`.

**The Unbroken Line Rule.** Une ligne ne commence jamais par « · », « / », « : », « ; », « ? », « ! » ou « » », un guillemet ne quitte pas son contenu, un nombre ne quitte pas ce qu'il compte (« 100 % », « 18 mois ») et une période (« mai 2025 — octobre 2026 ») ne se coupe pas. Tout texte qui peut en porter passe par `insecable()` (`src/lib/typo.ts`) : texte courant, libellés, métadonnées, légendes, titre ponctué (« On en parle ? »). Une composition passe par `composition()` et `<MotsComposes>`, qui gardent aussi entiers les mots composés (« full-stack ») des libellés.

## Layout

L'accueil est une colonne de sections : 00 Le drop (le hero, 100svh), 01 La capsule, 02 Les collabs, 03 Contact, puis le pied. Chaque vitrine (`/projets/<id>/`, une page statique par pièce qui en a une) est une autre colonne : le sachet ouvert (premier écran), Les looks, Comment c'est cousu, La suite, puis le même Contact et le même pied. Le contenu tient dans 1440px au plus, centré.

- **Gouttières :** 16px au téléphone, 32px dès 640px, 64px dès 1024px. Au bureau, 64px est aussi l'écart entre colonnes et la marge des coins du hero.
- **Souffle :** un seul souffle entre deux sections, clamp(96px, 13vw, 184px) en haut et clamp(48px, 6vw, 88px) en bas (environ 270px à 1440px). Chaque pièce prend clamp(88px, 11vw, 160px) au-dessus d'elle ; le hors-série s'en détache par clamp(96px, 12vw, 176px) et un pointillé de 2px en trame.
- **Lookbook :** dès 1024px, une pièce est une grille 5/7 (étiquette, visuel), inversée en 7/5 une pièce sur deux, la colonne d'étiquette collée à 104px du haut ; au téléphone, une colonne. Les collabs reprennent la grille 5/7 (résumé, réalisations).
- **Hero :** l'étiquette pend au centre. Sous 1024px, une colonne : l'étiquette, puis les coins. De 1024 à 1279px, les deux coins passent côte à côte sous l'étiquette. Dès 1280px, la composition du croquis : étiquette centrée, index de la capsule au sol à gauche, collab au sol à droite, à 64px des bords.
- **Unité de l'étiquette :** `--u` règle toute l'étiquette ; min(16px, 80vw / 24.5) au téléphone, clamp(12px, (100svh - 100px) / 50, 18px) au bureau, (100svh - 60px) / 50 sous 760px de haut. À u = 16 (900px de haut), l'étiquette fait environ 392 × 650px, les mesures du croquis. Au téléphone elle prend 80vw : le contrat visait 86 %, le build garde 80vw pour que la souche, penchée, reste dans l'écran.
- **Cadre fixe :** en-tête à 16px des bords (40px et 64px au bureau), axe des sections à 40px du bord gauche dès 1024px. Les ancres s'arrêtent sous l'en-tête (`scroll-padding-top: 88px`, décalage égal à la hauteur de l'en-tête plus 12px).
- **Réagencements :** le portant est une chaîne sous 1280px (les pièces enfilées sur un cordon qui descend de la barre, les interfaces à côté) et une rangée dès 1280px (les pièces côte à côte sous la barre, reliées d'œillet en œillet) ; le contact gagne une colonne de libellés de 140px dès 768px ; le gabarit du patron perd ses dernières colonnes sous 560px ; l'impression « DROP 26 » disparaît sous 640px, où elle ne serait que des fragments.
- **Premier écran d'une vitrine :** dès 1024px, une grille 7/5 de 100svh au moins (padding 120px 64px 48px, 1440px de contenu) : le sachet ouvert centré sur les 7 colonnes, et sur les 5 autres, centrées verticalement, l'étiquette de la pièce, l'étiquette de suivi puis l'action (480px au plus, 24px d'écart). Sur un écran bas (1024px et plus, 860px de haut au plus), l'étiquette se resserre pour que l'action reste dans le premier écran. Au téléphone, une colonne dans l'ordre de l'œil : le sachet, la preuve, l'action, puis l'étiquette (480px au plus, 22px d'écart).
- **Scène du sachet :** une grille de 600 unités de large (`--u` = 100cqw / 600, conteneur de requête), haute de 760 pour un téléphone et 572 pour un navigateur ; sa largeur suit la hauteur de l'écran (min(100 %, (100svh - 176px) × 600 / h) au bureau, min(100 %, 560px, 43svh × 600 / h) au téléphone).
- **Looks :** un look par rangée, séparés par clamp(72px, 9vw, 136px). Dès 1024px, grille 5/7 (écran, texte) alternée ; un écran de navigateur, plus large, prend les 7 colonnes et l'alternance s'inverse en conséquence. Un téléphone filmé fait 340px au plus, un navigateur toute sa colonne.
- **Étiquette cousue :** un bloc tissé, 4/8 dès 1024px (composition, interfaces et sources ; coutures), les coutures en deux colonnes dès 720px.
- **La suite :** 5/7 dès 1024px, l'étiquette de l'autre pièce (480px au plus) puis « Retour à la capsule », alignés en bas.

**The Lookbook Rule.** Jamais de grille de cartes égales : une pièce occupe toute la largeur du contenu, étiquette et visuel en 5/7, et le sens alterne d'une pièce à la suivante. Les looks d'une vitrine suivent la même loi : un moment du produit par rangée, écran et texte en 5/7, en alternance, jamais une grille de fonctionnalités.

## Elevation & Depth

Plat, en couches de matière plutôt qu'en ombres. Le tissu est un sergé, `repeating-linear-gradient(45deg, rgb(255 255 255 / 0.018) 0 1px, transparent 1px 3px)` posé sur le noir : c'est une texture voulue de l'OWN-WORLD, que le détecteur relève en avertissement, et elle reste parce qu'elle est le tissu. Par-dessus viennent trois strates : le noir (le tissu), le tissé #141414 un cran plus haut (étiquettes tissées, cadres), puis le carton et le blanc des étiquettes qui pendent. Le patron est un papier quadrillé (grille de 24px à 3,5 % de blanc sur #0e0e0e). L'en-tête devient plein et opaque (noir, filet trame) dès 24px de défilement. Par-dessus la page passe la pellicule, un grain qui ne prend aucun clic et épargne les captures (voir La pellicule). Pile : axe 30, pellicule 35, en-tête 40, menu 60 ; l'en-tête plein et le menu portent leur propre grain.

### Shadow Vocabulary
- **Ombre de l'étiquette pendue** (`filter: drop-shadow(0 1.75em 2.25em rgb(0 0 0 / 0.55))`, en em de `--u`): Sous l'étiquette suspendue du hero, qui pend dans le vide.
- **Ombre de l'autocollant** (`box-shadow: 0 10px 24px rgb(0 0 0 / 0.45)`): Sous l'autocollant posé de travers sur le sachet : « Scellé » dans la capsule, « Échantillon » sur le sachet ouvert d'une vitrine.
- **Ombre de la breloque** (`filter: drop-shadow(0 calc(var(--u) * 0.3) calc(var(--u) * 0.35) rgb(0 0 0 / 0.35))`): Sous le pendentif qui pend devant le carton de l'étiquette. Le pendentif du contact tourne dans le noir, sans ombre.

Le sachet ouvert se lit en trois plans sans ombre : le dos (#0f0f0f, contour graphite) et sa tête arrachée, puis l'écran qui sort de l'ouverture, puis la face (tissé, contour graphite) qui passe devant l'écran sans lui voler le survol ; l'autocollant et le bouton Pause par-dessus.

### Named Rules
**The No Glass Rule.** Rien ne transparaît : ni verre, ni flou d'arrière-plan, ni panneau translucide. L'en-tête est transparent en haut de page puis plein, le menu mobile est un panneau noir opaque.

**The Physical Shadow Rule.** Une ombre n'existe que sous un objet physique qui se détache du tissu (l'étiquette qui pend, la breloque qui pend devant elle, l'autocollant posé). L'écran filmé n'a pas d'ombre : il est posé dans le sachet, cadré de lisière. Pas d'ombre d'élévation sur un bloc, un bouton ou une étiquette posée à plat.

## Shapes

Angles droits partout (`border-radius: 0`). Les étiquettes cartonnées ont leurs deux coins hauts coupés à 45° par `clip-path` : 2.125 u sur l'étiquette du hero (34px à u = 16), 28px sur l'étiquette de pièce d'une vitrine (œillet de 24px), 22px sur l'étiquette de pièce de la capsule et de la suite, 14px sur la mini-étiquette. Seul l'œillet est rond (anneaux concentriques en dégradé radial), avec la bélière du pendentif, un anneau de métal ; les lettres du pendentif gardent des arêtes nettes sous leur gonflement. La barre du portant n'est adoucie que de 2px. La ligne de déchirure se dessine par un pointillé de 2px (#9e9e98) et deux encoches demi-rondes (0.625 u) taillées par `mask` là où la souche se détache. Les coutures sont des bordures pointillées de 1px posées à 3 ou 4px à l'intérieur du bord. Le sachet a des bords dentelés (dents de 16px), des plis de scellage et une encoche. Ouvert, il garde ses dents, ses soudures et ses plis, mais son bord haut est déchiré à la main (accrocs irréguliers de ±3,5 unités tous les 25) sur le dos comme sur la face, et sa tête arrachée (une bande dentelée de 340 × 70, plis et soudure) pend du coin haut droit. Les filets séparent : 1px trame sur le noir, 2px noir sur le carton. Les objets posés ou suspendus penchent, chacun d'un angle fixe : l'étiquette du hero repose à -3,5°, les mini-étiquettes à ±1,5° en alternance, l'autocollant « Scellé » à -3° ; sur une vitrine, le sachet ouvert à -2,5°, sa tête à 17°, l'écran à +1,5° dans l'ouverture, l'autocollant « Échantillon » à +3,5°, et l'étiquette de la pièce à +1,5° dès 1024px (droite au téléphone). L'écran filmé est un rectangle à angles droits cadré de 1px lisière ; le navigateur a une barre de 30px et un champ d'adresse noir, sans boutons de fenêtre.

**The Clipped Corner Rule.** Une étiquette cartonnée a ses deux coins hauts coupés, jamais arrondis, et tout autre conteneur reste à angles droits. Seuls l'œillet et la bélière du pendentif sont ronds : ce sont des anneaux, pas des conteneurs.

## Components

### Buttons
Imprimés, carrés, en capitales espacées : un bouton est un libellé qu'on presse.
- **Shape:** Angles droits (0), 52px de haut, padding 0 22px, 12px entre le libellé et l'icône (18px).
- **Primary:** Le bouton plein : carton, encre noire, libellé 13px, 800, 0.18em, capitales (« On en parle », « Télécharger le CV » au contact et au pied du menu).
- **Hover / Focus:** Le plein passe au blanc ; le contour se remplit de blanc et son libellé passe au noir (0.3s ease). Focus : anneau blanc de 2px décalé de 4px, noir sur le carton (`.sur-clair`).
- **Secondary:** Le bouton en contour : bord 1px blanc, libellé blanc, fond transparent.
- **Menu:** Une étiquette tissée de 44px de haut (12px, 700, 0.24em) et trois barres de 1.5px dessinées ; « Fermer » prend la même forme avec la croix.
- **Retourner:** Un bouton texte imprimé sur le carton (11px, 800, 0.16em), dont l'icône tourne de 180° au survol ; il n'existe que si JS tourne (classe `.js`).
- **Pause / Lecture:** Sous chaque écran filmé, une petite étiquette tissée de 44px (lisière 1px, padding 0 16px, 11px, 700, 0.2em, carton) avec le picto pause ou lecture ; au survol le libellé passe au blanc et le bord au graphite (0.25s). Sur le sachet ouvert, elle est posée en bas à droite de la face ; quand la scène fait 330px ou moins, elle ne montre que son picto (44 × 44) et garde son nom pour les lecteurs d'écran.
- L'action d'une vitrine est un bouton plein sous la preuve : « Ouvrir la démo » (flèche droite) ou « Voir les looks » (flèche bas, ancre).
- L'action principale de la page, la souche du CV, n'est pas un bouton mais un morceau de l'étiquette (voir L'étiquette suspendue).

### Cards / Containers
Pas de cartes : des étiquettes.
- **Corner Style:** Angles droits ; coins hauts coupés pour le carton (voir Shapes).
- **Background:** Blanc pour l'étiquette de pièce, quel que soit son statut ; tissé pour l'étiquette d'entretien et les cadres de capture ; papier quadrillé #0e0e0e pour le patron.
- **Shadow Strategy:** Aucune (voir Elevation & Depth).
- **Border:** Lisière 1px et surpiqûre pointillée à 3 ou 4px pour les étiquettes tissées ; 1px trame pour les cadres de capture et le patron ; rien sur le carton.
- **Internal Padding:** Étiquette de pièce 48px 28px 28px ; sommaire d'entretien 0 20px sur 52px, contenu 6px 20px 26px ; patron clamp(20px, 3vw, 36px).

### Navigation
- **En-tête :** fixe ; étiquette tissée (nom, « Montpellier · 34 ») en haut à gauche ; dès 1024px, liens en haut à droite (13px, 600, 0.18em, capitales, chiné ; survol carton ; lien courant en blanc, souligné de 1px à 8px). Transparent en haut de page, plein (noir, filet trame) dès 24px.
- **Téléphone :** le bouton Menu ouvre un panneau noir plein écran (dialogue modal, focus piégé, Échap ou « Fermer ») ; liens en Display blanc avec leur index chiné de 12px, bouton plein du CV posé en bas.
- **Axe des sections (dès 1024px) :** trait de 1px en trame à 40px du bord gauche, repères 00 à 03 (11px, 600, 0.12em, chiné, tiret de 9px en graphite), rempli en chiné au fil de la lecture ; le repère courant passe en blanc avec un tiret de 14px. Il double la navigation pour la souris (`aria-hidden`).
- **Index de la capsule :** en bas à gauche du hero, les pièces en Title, toutes blanches (hors-série compris), soulignées de 2px au survol.
- **Sur une vitrine :** l'étiquette tissée ramène à l'accueil ; les liens deviennent « ← La capsule » (flèche gauche), les pièces qui ont une vitrine (la courante en blanc soulignée, `aria-current="page"`), puis Contact. Le menu du téléphone porte les mêmes liens, les pièces précédées de leur index. L'axe des sections, propre à l'accueil, disparaît. Dans la capsule, une pièce qui a une vitrine y mène par le premier de ses liens (« Ouvrir la pièce », « Ouvrir le sachet », flèche droite qui glisse de 3px) ; ailleurs, `adressePiece()` envoie vers la vitrine si elle existe, sinon vers la pièce dans la capsule.
- **Pied de page :** l'étiquette tissée (nom, « Grind · © 2026 ») et « Retour en haut » en Label chiné, qui remonte au drop ou au haut de la vitrine.

### Icons
- SVG d'`Icon.tsx` seulement : viewBox 24, trait 1.75, bouts carrés, sans remplissage, `aria-hidden` (le texte voisin porte le sens). Flèches (bas, haut, droite, gauche, diagonale), retourner, plus, fermer, pause et lecture (le triangle de lecture est fermé mais reste au trait, sans remplissage), et cinq pictos d'entretien au dos de l'étiquette (lavage, sans chlore, sans séchage, repassage, sans nettoyage).
- Trois compensations optiques existent : 2.75 sur la flèche de la souche (à côté d'un 900), 1.5 sur la flèche en contour de la prochaine collab et sur les grandes flèches du contact. Elles ne valent pas permission de varier le trait ailleurs.

### L'étiquette suspendue (signature)
Le moment de la page : une étiquette cartonnée pend par son cordon au centre du premier écran (`HangTag`, `Drop`).
- **Cordon :** deux traits SVG (#d4d4cf, #b9b9b3) de 2px non mis à l'échelle, qui partent du bord haut et convergent vers l'œillet ; sous 1280px, un masque les fait sortir du noir juste sous l'en-tête. Il pend d'une attache hors du cadre, 14 u au-dessus du bord, et bouge avec l'étiquette.
- **Œillet :** cercle de 1.625 u, trou noir et anneaux de métal en dégradé radial.
- **Corps :** carton modelé, coins hauts coupés à 2.125 u, padding 3.875 u 2.125 u 1.75 u, encre noire, hauteur minimale 34.375 u.
- **Avant :** le nom (h1 en Display, 7.375 u), la ligne de rôle (Label en 750, wdth 100 : le poste tient sur une ligne dès 390px, « en alternance » passe dessous), un filet noir de 0.125 u, l'étiquette d'entretien des faits de l'alternance (Taille, Coupe, École, Composition, Statut dans une colonne de 7.25 u, la disponibilité en 850), puis le pied : code-barres et ses codes (11px, 600, 0.14em, capitales, interligne 1.15), et bouton Retourner.
- **Dos :** la phrase (2.125 u, 900, wdth 62), deux paragraphes (max(13px, 0.8125em), 1.5), la ligne Focus sous un filet, et les cinq pictos d'entretien.
- **Souche :** le CV. Noir, « Télécharger le CV » en blanc (1.6875 u, 900, wdth 92) avec sa flèche, note « Détacher ici · PDF » ; perforation et encoches au-dessus. Au survol ou au focus elle se détache : `translateY(0.45em) rotate(1.4deg)` en 0.5s.
- **Mouvement :** la suspension (cordon, breloque et étiquette) tourne autour de l'attache, le pendule autour de l'œillet, l'étiquette porte le retournement. Un pendule double, linéarisé (cordon de 25 u, étiquette de 24,5 × 41 u), qui bouge de deux façons : le balancement, cordon et étiquette ensemble (1,6 s par aller-retour, amortissement 0,25, l'étiquette penchant 1,26 fois le cordon), et le sursaut, l'étiquette qui pivote sur son œillet à contre-sens du cordon (0,52 s, amortissement 0,35). L'accroche lance un balancement pur, sans sursaut : l'étiquette penche de 1,3° au plus, une vingtaine de pixels au pied, 7 à l'œillet, et se pose en 5 s. Le pointeur qui la frôle l'entraîne sans la pousser plus vite que lui (il rattrape 20 % par seconde de l'écart de vitesse au point frôlé : près du pied elle pivote, près de l'œillet c'est le cordon qui part) ; chaque façon de bouger a son amplitude maximale, et le pied ne dépasse pas une trentaine de pixels. Le bouton qui la retourne la pousse là où il est (6 px au pied). Le défilement ne la touche pas. Retourner : `rotateY(180deg)` en 0.9s `cubic-bezier(0.2, 0.75, 0.25, 1)`, le focus suit la face visible et la face cachée est `inert`.
- **Breloque :** le pendentif chromé, refermé sur les deux brins du cordon juste au-dessus de l'œillet (voir Le pendentif chromé). Elle pend et bouge avec le cordon ; chaque poussée lui est annoncée et la tord d'autant plus que l'étiquette se balance.
- **Sans mouvement :** elle pend, immobile, à -3,5°, et se retourne sans rotation ; la breloque est une image fixe, de trois quarts.

**The One Moment Rule.** Des moments comptés, un objet à chaque bout de la page. Sur l'accueil, en haut, l'étiquette qui tombe, se balance et se retourne, et sa breloque qui se tord avec elle ; en bas, au contact, le pendentif qui fait un tour en arrivant puis se pose ; les seuls autres mouvements sont ceux des pièces du portant, qui pendent comme l'étiquette et se balancent un peu à leur arrivée ou quand on les frôle. Le contact et son pendentif terminent aussi chaque vitrine. Sur une vitrine, le produit qui tourne dans son écran : des sessions réelles en boucle muette, qui ne jouent que visibles (20 % à l'écran), s'arrêtent d'un bouton Pause et restent sur leur affiche sous `prefers-reduced-motion` (le bouton dit alors « Lecture » et le choix revient au visiteur) ; le sachet est déjà ouvert à l'arrivée, sans animation de déchirure. Le reste se limite à des transitions d'état (couleur, souche qui se détache, captures et écrans qui prennent leur couleur, flèches qui glissent), tout est visible par défaut, et chaque mouvement a un chemin `prefers-reduced-motion` où le contenu est déjà là. La pellicule n'est pas un moment : c'est la matière de l'image, partout sauf sur les captures, et toujours pareille.

### Le pendentif chromé
Le monogramme « IA » en métal (`Pendentif`, `lib/chrome.ts`), la seule pièce de quincaillerie du monde.
- **Objet :** un I et un A en capitales noires condensées, dans l'esprit d'Archivo 900 en wdth 62, gonflés comme un coussin (bord arrondi, puis un dôme à pente finie) ; la bélière, un anneau, est fondue en haut du I. Calculé à chaque image par un shader WebGL 2 (lancer de rayons sur une distance signée, 200 pas au plus), sans image ni bibliothèque, éclairé par le studio de la ligne Chrome (voir Colors), bords lissés par couverture partielle.
- **Breloque :** au cordon de l'étiquette, sa bélière sur les deux brins juste au-dessus de l'œillet, devant le carton ; en 3:2 de 5.3 u de large, cadrée sur l'axe de la bélière (à 18,4 % du haut). Elle tourne autour de sa bélière : un ressort de torsion (raideur 6, amortissement 2.4) que chaque poussée relance de 0,62 rad/s par u/s de balancement donné au pied de l'étiquette ; l'accroche la tord d'une cinquantaine de degrés, un frôlement ou un retournement bien moins, et elle se pose moins de 5 s plus tard.
- **Signature :** au contact, à la place de l'ancienne impression « IRADI » ; carrée, de min(60vw, 260px) calée à droite sous l'introduction au téléphone, de clamp(260px, 25vw, 380px) dans la colonne de droite sous le titre dès 1024px, l'introduction restant collée au titre. La première fois qu'elle est visible à 35 %, elle fait un tour : un ressort vers un tour plus loin (raideur 4, amortissement 3.2), 90 % du tour en 1,5 s, 5° de dépassement, à 2° près en 3,5 s, immobile à 4,3 s. Le défilement (0,8 rad/s au plus) et le pointeur qui passe dessus (2 rad/s au plus) la font tressaillir de quelques degrés.
- **Repos :** de trois quarts (0,3 rad), la grande boîte à lumière dans la face ; penchés vers l'avant de 0,06 rad (breloque) et 0,08 rad (signature).
- **Relais :** le métal est là dès le premier affichage. Une image rendue d'avance par le shader, au repos (`public/chrome/pendentif-*.webp`, chargée tout de suite, provenance dans le `.webp.json` voisin), tient la place pendant que le shader se compile sans bloquer la page : la breloque dès l'arrivée, la signature à un écran de distance, en 0,2 s sur un PC sous Windows (une seule passe d'ombrage, et des boucles que le compilateur ne recopie pas). Prêt, le canvas dessine le repos et remplace l'image dans la même image, sans fondu ; le mouvement ne commence qu'après. Une poussée reçue entre-temps attend le relais en s'usant (elle perd la moitié en 1 s) ; le tour de la signature part au relais si elle est déjà en vue.
- **Sobriété :** aucun calcul hors de l'écran ni au repos. Si, pendant le mouvement, les images restent nettement plus lentes que l'écran ne le permet (plus de 24 ms, ou plus d'une fois et demie l'intervalle le plus court vu, pour un écran qui bat à 30 Hz), la définition baisse par paliers de 0,75, jusqu'à la moitié ; l'image de repos est toujours dessinée en pleine définition.
- **Sans mouvement :** l'image seule, de trois quarts, sans shader. **Sans WebGL 2 :** l'image reste. **À l'impression :** l'image, un canvas WebGL s'imprimant souvent vide.

### La pellicule
Un grain de film posé sur la page, sauf sur les preuves (`Grain`).
- Une texture de 160px tirée au hasard par la page, un point par pixel de l'écran (deux par pixel CSS au plus) : des points clairs et sombres presque tous transparents (alpha de 0,4 × (|r − 0,5| × 2)^2,2 pour les clairs, 0,55 × la même valeur pour les sombres), sur un calque à 30 % d'opacité.
- Le calque couvre la page et suit son défilement, au-dessus du contenu (35), sans prendre aucun clic, `aria-hidden`. La texture est tirée après le premier affichage : le calque se développe en fondu (opacité, 0.6s `ease-out`) au lieu d'apparaître d'un coup sur le carton. Elle saute ensuite dix fois par seconde entre sept positions (`steps(1)`, 0.7s) dans un débord de 80px, sans jamais découvrir un bord.
- **Les preuves restent nettes :** le calque découpe la place de chaque capture et de chaque écran filmé (`data-net`), relevée à leurs coins (rotations comprises) et suivie à chaque changement de mise en page. L'écran du sachet ouvert n'est découpé que jusqu'au bord de la face (`data-bord`) : la face qui passe devant garde son grain.
- **En-tête et menu :** fixes, au-dessus du calque, ils portent leur propre grain, la même texture peinte dans leur boîte aux mêmes positions : l'en-tête quand il est plein, le menu ouvert toujours.
- **Sans mouvement :** le grain reste, immobile (le fondu d'arrivée, une simple opacité, aussi). **Sans JavaScript :** pas de grain. **À l'impression :** masqué.

### Le portant et ses cordons
Les pièces qui pendent, reliées par leurs vraies interfaces (`Portant`).
- Barre de 3px (dégradé gris) en haut. Dès 1280px, chaque pièce y pend à sa ficelle (64px jusqu'au carton) ; en dessous, les pièces sont enfilées sur un même cordon qui descend de la barre et passe derrière chaque carton, de son œillet à la pièce suivante. Ficelles et cordons en 1.5px, de la couleur du cordon du hero (#d4d4cf) : ils vont toujours d'un objet à l'autre, jamais dans le vide.
- Mini-étiquettes de 190px (172 à 190px entre 1280 et 1440px, marges de 16px), coins coupés à 14px, œillet de 12px au milieu du haut, penchées de ±1,5° en alternance, toutes blanches ; elles descendent de 3px au survol, et l'anneau de focus se pose dans le carton.
- Entre deux pièces, le cordon porte l'interface réelle dans une petite étiquette tissée (`code`, 13px, 750, blanc sur tissé, surpiqûre à 3px ; 12px au portant), enfilée dessus, et une phrase en chiné (13.5px, 34ch au plus à côté du cordon ; 26ch centrée sous l'interface au portant). Au portant, le cordon va d'œillet en œillet derrière les cartons, en parabole de longueur fixe (36px de flèche au repos), et l'interface pend à son point le plus bas.
- **Mouvement :** les pièces pendent pour de vrai. Au portant, chaque pendule (ficelle et carton) tourne autour de son accroche (1,4 s par aller-retour, amortissement 0,24) et entraîne un peu ses voisines par les cordons, qui se tendent ou se relâchent ; à la chaîne, chaque carton tourne autour de son œillet (1 s, amortissement 0,2), le cordon ne bouge pas. Quand le portant est à moitié à l'écran, les pièces partent l'une après l'autre (140 ms d'écart, une vague de gauche à droite, 2° au plus, ~6 px au pied, posées en 6 s) ; à la chaîne, chacune quand elle arrive à moitié à l'écran. Le pointeur qui les frôle les entraîne sans aller plus vite que lui (il rattrape 20 % par seconde de l'écart de vitesse ; 4° au plus au portant, 5° à la chaîne). Le défilement ne les touche pas. Sans mouvement : immobiles, cordons tracés.

### La pièce
Une pièce en lookbook : son étiquette, l'étiquette d'entretien pliée dessous, et le visuel (`Piece`).
- **Étiquette de pièce :** œillet de 20px, logo en haut à droite (28px de haut, imprimé en noir), nom en Headline, ligne index, nature et année (11px, 700, 0.2em), accroche, filet de 2px, liste Composition, Statut, Relié à (libellés 11.5px, 800, colonne de 112px), liens soulignés en capitales (12.5px, 800, 0.14em) dont la flèche diagonale glisse de 2px.
- **Étiquette d'entretien pliée :** un `details` tissé ; sommaire « Lire l'étiquette d'entretien » en Label et « + » qui tourne de 45° à l'ouverture ; hauteur animée en 0.5s là où `::details-content` est pris en charge ; contenu en 15px, 1.6, titres des points forts en blanc (12px, 800).
- **Galerie :** cadre 1px trame sur tissé ; image en `grayscale(1) contrast(1.08) brightness(0.9)`, en couleur au survol (0.8s) ou, au toucher, quand elle est visible à 60 % ; légende en Label chiné, sans numéro. La capture qui prouve le plus passe devant (chez Arirang, les notes avant la tierlist encore vide). Deux grandes captures : la seconde décalée à 78 % sur la droite ; de petites captures (Discord) restent côte à côte à leur taille réelle. Les captures (`public/projects/*`) et les logos (`public/logos/*`) sont ceux d'Amir, leur origine est inscrite dans les métadonnées de chaque fichier, et aucune image n'est générée ; `logo-loli.jpg` n'est plus utilisé par la page.
- **Patron :** la fiche technique d'une pièce sans capture, dessinée sur papier quadrillé : étapes encadrées de 1px carton sur noir (15px, 650), entrée et sortie en capitales (18px, 850, wdth 80), la sortie remplie de blanc, flèches tracées en chiné ; gabarit de sortie en tableau (11px, 0.12em, lignes pointillées, l'équipe rouge en chiné). Le gabarit est un décor `aria-hidden` : la sortie est dite en clair au-dessus.
- **Sachet scellé :** dans la capsule, une pièce privée se montre fermée (TCGarden) ; sa vitrine l'ouvre, avec des cartes fictives (voir La vitrine). Dessin SVG de 400 × 500 : corps tissé, contour, soudures et déchirure en graphite, plis de scellage en trame, bords dentelés, nom imprimé ton sur ton ; autocollant blanc « Scellé » posé à -3° (titre 900, wdth 62 ; note 14px). Ni reflet ni transparence.

### La vitrine
La pièce de la capsule une fois ouverte, à sa propre adresse (`Vitrine`, `Ecran`).
- **Sachet ouvert :** le dessin du sachet scellé, déchiré au pointillé, sur sa grille de 600 unités (voir Shapes) : dos et tête arrachée derrière, écran au milieu, face devant avec le nom imprimé ton sur ton, plis et soudure. Autocollant blanc « Échantillon » en bas à gauche de la face (236 unités, 150px au moins ; titre 900, wdth 62, 40 unités, 20px au moins ; note 14 unités, 12px au moins) qui dit ce que sont les données (« Ligue fictive, données de démonstration. », « Cartes fictives, session filmée en local. »).
- **Écran filmé :** un téléphone (9:19,5, 318 unités de large) ou une fenêtre de navigateur (16:10, 452 unités, barre de 30px avec l'adresse de la démo). Fond tissé, lisière 1px, vidéo WebM VP9 muette en boucle avec son affiche WebP, dimensions réelles posées pour ne rien décaler ; l'`aria-label` dit ce que montre la session. Couleur selon la Color In Captures Rule.
- **Étiquette de la pièce :** l'étiquette de pièce, en plus grand (padding 56px 32px 30px, coins à 28px, œillet de 24px, nom en h1), blanche comme toutes les pièces ; la liste dit Statut, Échantillon (la nature des données montrées) et Relié à (chaque interface en `code`, une par ligne).
- **Étiquette de suivi :** la preuve, une étiquette tissée à repli gauche de 9px et surpiqûre à 4px : deux faits datés côte à côte, séparés d'un filet lisière ; libellé chiné, chiffre en Chiffre carton, détail daté en 13px #c9c9c5. Un fait n'y entre que daté et vérifiable.
- **Look :** un moment du produit dans son écran (Pause dessous, centré), puis son nom en Headline, sa légende, et la mention des données en Label chiné (« Session réelle filmée en local · ligue fictive »). Chaque look porte cette mention.
- **Comment c'est cousu :** l'étiquette d'entretien dépliée en grand bloc tissé (repli gauche de 14px, surpiqûre à 6px) : à gauche Composition (15px, 600, la casse des outils gardée), Interfaces (lien vers la pièce reliée, `code`, phrase en #c9c9c5) et Sources ; à droite les coutures, des choix d'ingénierie chiffrés, séparées par des filets lisière, sans numéro.
- **La suite :** l'étiquette de l'autre pièce entière, cliquable (« Ouvrir la pièce » sous un filet noir de 2px, flèche qui glisse de 4px), et « Retour à la capsule » en Headline carton, flèche gauche qui recule de 6px, blanc au survol.
- **Démo figée :** `/projets/garden/demo/` est une copie figée de Garden servie telle quelle, avec ses propres styles et son bandeau « Démo figée ». C'est un artefact extérieur embarqué, pas une surface de ce système : rien de ce fichier ne s'y applique, et rien de ses styles ne revient ici.

### Les collabs
La loi de couleur à l'état pur (`Collabs`).
- Titre « IRADI × Marque » en Display (clamp(3rem, 9vw, 8rem), 0.86) : blanc si la collab est en cours, chiné si elle est terminée ; le « × » en 300, wdth 100.
- Corps en 5/7. À gauche, l'étiquette d'entretien de la collab, tissée (440px au plus ; tissé, lisière et surpiqûre ; libellés 12px, 800, wdth 110, chiné ; valeurs 12px, 600, carton, capitales) : État (« En cours » en blanc, « Archive » en chiné), Poste, Lieu, Période, Durée, Contrat ; puis le résumé (18px) et la composition en chiné. À droite, les réalisations, sans numéro (leur ordre ne dit rien), séparées par des filets trame.
- L'emplacement vide : « Iradi × ta boîte » en contour blanc de 1.5px (1px pour le ×), « Prochaine collab : la tienne » en chiné (clamp(1.25rem, 2.2vw, 1.75rem), 850, wdth 80, capitales), puis son étiquette d'entretien pas encore cousue (sans fond ni surpiqûre, un contour pointillé chiné) qui porte les termes : contrat, rythme, début ; enfin les deux boutons (plein : « On en parle » ; contour : le CV).
- Dans le hero, la même loi : la dernière collab en bas à droite (Title, chinée si terminée) et « Prochaine collab : la tienne » en contour de 1px, qui se remplit de blanc au survol ou au focus.

### Les lignes de contact
- Titre « On en parle ? » en Display, jusqu'à 13rem. Lignes séparées par des filets trame, padding 22px 0 : libellé en Label chiné (colonne de 140px dès 768px), valeur en Title blanc (jusqu'à 3.25rem, coupure possible partout), flèche diagonale au trait 1.5.
- Au survol, la ligne se remplit de carton, glisse de 16px vers l'intérieur et passe à l'encre noire (0.35s).
- Sous le titre, à droite, le pendentif chromé en grand (voir Le pendentif chromé) : la signature du bas, celui que la breloque porte en petit sur le cordon en haut de page. Il remplace l'impression ton sur ton « IRADI » d'avant.

## Do's and Don'ts

### Do:
- **Do** imprimer toutes les pièces en blanc pur, sur leur étiquette comme dans l'index du hero, statut en toutes lettres ; réserver ailleurs le blanc, comme marque de statut, à la collab en cours ; passer le reste en gris chiné (#8a8a87) et la prochaine collab en contour vide.
- **Do** bâtir un nouvel élément à partir des objets existants (étiquette cartonnée, étiquette tissée, étiquette d'entretien, code-barres, sachet) plutôt qu'avec une carte générique.
- **Do** régler la hiérarchie par l'axe wdth d'Archivo : 62 pour les noms, 100 pour le texte, 110 à 115 pour les étiquettes tissées.
- **Do** écrire une stack comme une ligne de composition séparée par « · ».
- **Do** garder les captures et les écrans filmés en `grayscale(1) contrast(1.08) brightness(0.9)` au repos et les révéler au survol, ou à l'écran au toucher ; seul l'écran du sachet ouvert, sujet du premier écran d'une vitrine, est en couleur dès l'arrivée.
- **Do** laisser les captures et les écrans filmés hors de la pellicule : ce sont les preuves, elles restent nettes.
- **Do** montrer un produit en marche par une vraie session filmée (WebM muet en boucle, affiche WebP, provenance dans le `.webp.json` voisin), avec la mention de ses données sous chaque look et un bouton Pause.
- **Do** mettre en tête d'une galerie la capture qui prouve le plus : une vue remplie avant une vue vide.
- **Do** écrire le texte dans `src/data/content.ts` et le passer par `insecable()`, `composition()` ou `<MotsComposes>`.
- **Do** donner à chaque mouvement un chemin `prefers-reduced-motion` où le contenu est déjà là.
- **Do** faire bouger un pendentif parce qu'on le pousse (l'étiquette, le défilement, le pointeur) ou une fois en arrivant, puis le laisser se poser.
- **Do** garder le focus visible : anneau blanc de 2px décalé de 4px, noir sur le carton.

### Don't:
- **Don't** poser de kicker ou de surtitre au-dessus d'un titre.
- **Don't** numéroter ce dont l'ordre ne dit rien (légendes, réalisations) : seuls les repères de l'axe et les pièces de la capsule portent un numéro.
- **Don't** descendre sous 11px pour un texte fonctionnel.
- **Don't** descendre sous 4,5:1 pour un texte qui porte une information : le chiné sur noir, à 5,7:1, est le plancher pratique.
- **Don't** utiliser d'icône glyphe, d'emoji ou de police d'icônes : seulement les SVG d'`Icon.tsx`, au trait 1.75 et bouts carrés.
- **Don't** exprimer un statut par un badge, une pastille ou un point de couleur, ni une stack par des pastilles de technos.
- **Don't** introduire de couleur hors des captures et des écrans filmés : ni accent, ni dégradé néon sur noir.
- **Don't** aligner les projets en grille de cartes égales.
- **Don't** arrondir un conteneur, un bouton ou une étiquette : seuls l'œillet et la bélière du pendentif sont ronds.
- **Don't** ajouter de verre, de flou d'arrière-plan ou d'ombre d'élévation.
- **Don't** confier une information à une impression ton sur ton : elle répète toujours un texte lisible posé à côté.
- **Don't** ajouter un moment de plus : sur l'accueil, l'étiquette et sa breloque en haut, le pendentif au contact en bas, et les pièces du portant qui se balancent les seuls autres mouvements ; sur une vitrine, le produit filmé, puis le pendentif du contact qui la termine ; le sachet ne se déchire pas sous les yeux.
- **Don't** laisser une ficelle ou un cordon finir dans le vide : ils vont de la barre, d'un œillet ou d'une interface à un autre objet, passent derrière les cartons, ou sortent du cadre.
- **Don't** faire tourner l'étiquette sous un cordon immobile, ni la balancer de plus d'une trentaine de pixels au pied : elle pend, lourde, au bout de son cordon, et ils bougent ensemble.
- **Don't** faire tourner un pendentif en boucle ni hors de l'écran : il se pose toujours, de trois quarts.
- **Don't** laisser vide la place d'un pendentif ni le faire apparaître en fondu : un métal à demi transparent devient du verre. L'image rendue d'avance tient la place, le canvas la relaie au repos, dans la même image.
- **Don't** ajouter un second métal, une couleur au chrome ou un reflet coloré : le studio est en noir et blanc.
- **Don't** lancer une vidéo hors de l'écran ou sous `prefers-reduced-motion` : elle reste sur son affiche jusqu'à ce que le visiteur la lance.
- **Don't** montrer une carte TCGarden réelle (les cartes sont de vraies personnes) : dans la capsule la pièce reste en sachet scellé, et sa vitrine ne filme que des cartes fictives, dites comme telles sur l'autocollant, l'étiquette et chaque look.
- **Don't** générer d'image : les captures, les sessions filmées et les logos sont ceux d'Amir, les images de secours du pendentif sont rendues par son propre shader, et chacun porte sa provenance dans ses métadonnées.
