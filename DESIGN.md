---
name: "Le Drop — IRADI Amir"
description: "Portfolio d'alternance mis en scène comme le drop d'une capsule streetwear : noir textile tissé, gris chiné, carton d'étiquette, et un blanc pur réservé à ce qui tourne en production."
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
    backgroundColor: "{colors.chine}"
    textColor: "{colors.noir}"
    rounded: "{rounded.none}"
    padding: "48px 28px 28px"
  tag-piece-live:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.noir}"
  mini-tag:
    backgroundColor: "{colors.chine}"
    textColor: "{colors.noir}"
    rounded: "{rounded.none}"
    padding: "30px 18px 16px"
    width: "190px"
  mini-tag-live:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.noir}"
  index-piece:
    textColor: "{colors.chine}"
    typography: "{typography.title}"
  index-piece-live:
    textColor: "{colors.blanc}"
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
---

# Design System: Le Drop — IRADI Amir

## Overview

**Creative North Star: "Le Drop"**

Le portfolio est mis en scène comme le drop d'une capsule streetwear. Amir est l'étiquette suspendue : un carton qui pend à son cordon au centre du premier écran, imprimé des faits de l'alternance comme une étiquette d'entretien, et dont la souche détachable est le CV. Les projets sont les pièces de la capsule, chacune étiquetée (composition, statut, entretien) et reliée aux autres par ses vraies interfaces ; les entreprises sont des collabs ; le contact est la prochaine collab, un emplacement encore vide. Tout le vocabulaire visuel vient de la confection et du merch de rap : étiquettes cartonnées à œillet et cordon, étiquettes tissées surpiquées, étiquettes d'entretien, codes-barres, perforations, sachet scellé.

L'atmosphère tient dans les mots d'Amir : sombre, artistique, esthétique rappeur en noir, blanc et gris, minimaliste. Le fond est un noir textile tissé en sergé, les objets sont en carton ou en tissu, et la couleur n'existe que dans les captures des projets, révélée quand on les regarde. Une seule famille, Archivo, va du condensé noir des noms au large des étiquettes tissées. La densité est celle d'un lookbook : peu d'objets par écran, des titres immenses, et de petits libellés en capitales espacées qui jouent l'impression sur le carton.

Le monde refuse le portfolio de développeur par défaut : la grille de cartes égales, les pastilles de technos, le dégradé néon sur noir. Un seul moment est écrit, l'étiquette qui se balance et se retourne ; le reste est visible d'emblée, et seuls les liens de la capsule se tracent au défilement.

**Key Characteristics:**
- Achromatique : noir textile, gris chiné, carton d'étiquette, blanc pur ; aucune couleur hors des captures.
- Le statut se lit dans la matière : blanc pour ce qui tourne en production ou la collab en cours, gris chiné pour l'archive, contour vide pour la prochaine collab.
- Une seule famille, Archivo, pilotée par son axe de largeur (wdth 62 à 115) et sa graisse (300 à 900).
- Les composants sont des objets de confection : étiquette cartonnée, étiquette tissée, étiquette d'entretien, code-barres, sachet scellé.
- Angles droits ; le carton a ses coins hauts coupés, seul l'œillet est rond.
- Plat : la profondeur vient de la matière (sergé, ton sur ton, carton qui pend), pas des ombres.
- Un seul moment écrit, l'étiquette suspendue, avec un chemin sans mouvement.

## Colors

Une palette achromatique de matières (tissu, fil, carton) où le blanc pur n'est pas un accent mais un statut.

### Primary
- **Blanc de production** (#ffffff): Le signal de statut. Sur un objet qui porte un statut, il veut dire « tourne en production » ou « collab en cours » : le carton des étiquettes de pièce et des mini-étiquettes dont le statut contient « production » (aujourd'hui le Bot Discord ; Garden et TCGarden, hors ligne depuis décembre 2026, sont passés en chiné), l'encre de leur nom dans l'index du hero, le titre et l'état d'une collab en cours. Hors statut, il reste l'encre la plus haute sur le noir (19,7:1) : titres de section et de contact, valeurs de contact, interfaces du fil, lien courant de la navigation, anneau de focus, survol des boutons. Le contrat de direction disait « blanc pur réservé à ce qui tourne en production » ; le build applique cette réserve aux marques de statut.

### Secondary
- **Gris chiné** (#8a8a87): L'archive et le secondaire. Le carton gris des pièces hors production (Garden et TCGarden tant que leur hébergement est en pause, Replay-service, BTS Tierlist), le titre des collabs terminées, « Hors-série », et toute l'information de second rang sur le noir : métadonnées, légendes, index, navigation au repos, phrases du fil, remplissage de l'axe. 5,7:1 sur noir, 5,3:1 sur tissé ; le noir imprimé sur chiné tient aussi 5,7:1.

### Neutral
- **Noir textile** (#0b0b0b): Le tissu. Fond de page sous le sergé, encre de tout ce qui s'imprime sur carton, souche du CV, panneau du menu, couleur de thème du navigateur.
- **Noir tissé** (#141414): Un cran au-dessus du tissu. Étiquettes tissées (logo, bouton Menu, étiquette d'entretien, interfaces du fil), cadres des captures, corps du sachet.
- **Carton d'étiquette** (#efefec): Le texte courant sur noir (17:1), le bouton plein, la sélection de texte, les cordons du fil et le trait du patron. L'étiquette du hero en est la version modelée (dégradé #f2f2ef vers #e7e7e3 et reflet radial).
- **Trame** (#2a2a29): Filets et coutures. Séparateurs des collabs, des réalisations et du contact, bord de l'en-tête plein, cadres des captures et du patron, pointillé du hors-série, trait de l'axe des sections, poignée de la barre de défilement.
- **Graphite** (#4a4a47): Les traits discrets : le sachet scellé (contour, soudures, déchirure) et le tiret des repères de l'axe au repos.
- **Lisière** (#262626) et **Surpiqûre** (#3b3b3a): Le bord et la couture pointillée de chaque étiquette tissée. Ce sont des littéraux de `globals.css` (pas de variable `@theme`), repris à l'identique sur toutes les étiquettes tissées.
- **Impression noir** (#151515) et **Impression tissé** (#1f1f1e): Les encres ton sur ton (voir la règle plus bas).
- Les petits rendus de matière restent des littéraux locaux : cordon (#d4d4cf, #b9b9b3), anneaux d'œillet (#9c9c98, #d8d8d4, #77776f), perforation (#9e9e98), barre du portant (#6b6b68 vers #3a3a38), papier du patron (#0e0e0e), note de la souche (#a3a39e, 7,8:1 sur noir), texte de l'étiquette d'entretien dépliée (#c9c9c5).

### Named Rules
**The Production White Rule.** Le blanc pur marque seulement ce qui tourne en production ou la collab en cours ; le gris chiné marque l'archive et le secondaire ; la prochaine collab est un contour vide (`-webkit-text-stroke` blanc, remplissage transparent) qui ne se remplit qu'au survol ou au focus. La loi est portée par l'objet lui-même (le carton, l'encre du nom, le contour), jamais par un badge ou une pastille.

**The Color In Captures Rule.** La couleur n'existe que dans les captures des pièces : en niveaux de gris au repos, révélée quand on les regarde. Les logos s'impriment en noir sur le carton (niveaux de gris et `multiply`).

**The Tone-on-Tone Rule.** Les impressions ton sur ton sont un décor de l'OWN-WORLD, un cran au-dessus de leur fond : « DROP 26 » en #151515 sur le noir du hero (1,08:1), « IRADI » en #151515 derrière le contact (1,08:1), « TCGarden » en #1f1f1e sur le sachet #141414 (1,12:1). Elles sont `aria-hidden` et répètent un texte lisible posé juste à côté (« Drop 2026 » sur l'étiquette, l'étiquette tissée IRADI AMIR toujours à l'écran, le nom de la pièce sur son étiquette). Le détecteur les signale toujours, en conseil pour « DROP 26 » et en avertissement pour « IRADI » : c'est un écart accepté (du texte purement décoratif, hors des exigences de contraste), pas un contraste validé, et aucune information ne repose jamais sur elles.

## Typography

**Display Font:** Archivo (repli "Arial Narrow", system-ui, sans-serif)
**Body Font:** Archivo (la même famille)
**Label/Mono Font:** Archivo en capitales espacées ; `code` hérite de la famille

**Character:** Une seule famille variable, chargée par next/font avec son axe de largeur (wdth 62 à 125) en plus de la graisse. Le condensé noir des noms (wdth 62, 900) frappe comme un print de merch, le large des étiquettes tissées (wdth 110 à 115) se lit comme une couture ; toute la hiérarchie se règle dans la famille, par la largeur, la graisse et la casse.

### Hierarchy
- **Display** (900, wdth 62, clamp(3.5rem, 10.5vw, 8.5rem), 0.84, -0.01em, capitales): Titres de section, en blanc. La même voix porte le nom sur l'étiquette du hero (7.375 u, 0.82, -0.02em), les titres de collab (clamp(3rem, 9vw, 8rem), 0.86), le titre de contact (clamp(4rem, 15vw, 13rem), 0.82, -0.015em) et les liens du menu mobile (clamp(2.75rem, 13vw, 4.5rem), 0.95). Le frontmatter retient le plafond du clamp.
- **Headline** (900, wdth 62, clamp(3rem, 6.2vw, 5.75rem), 0.84, -0.01em, capitales): Le nom d'une pièce sur son étiquette. « Hors-série » prend cette voix en gris chiné (clamp(2.5rem, 6vw, 4.5rem), 0.9).
- **Title** (850, wdth 72, 26px, 1.05, capitales): Les noms en liste (index de la capsule, dernière collab du hero) ; les valeurs de contact montent à clamp(1.5rem, 4.4vw, 3.25rem). Voisins de largeur : la mini-étiquette (26px, 900, wdth 66), la prochaine collab (wdth 80), l'entrée et la sortie du patron (18px, 850, wdth 80), la souche (1.6875 u, 900, wdth 92).
- **Body** (400, wdth 100, 16px, 1.55): Texte courant en carton. Introductions en clamp(1.0625rem, 1.35vw, 1.25rem) sur 58ch au plus, résumés de collab en 18px sur 52ch, accroches de pièce en 18px, 600, 1.4, sur 34ch. `text-wrap: pretty` sur les paragraphes, `balance` sur les titres.
- **Label** (700, 12px, 0.16em, capitales): L'impression du carton et des coutures : métadonnées, légendes, libellés de contact, sommaires. C'est une famille de 11 à 13px, en 600 à 800, interlettrée de 0.12 à 0.28em : boutons en 13px, 800, 0.18em ; étiquette tissée en 15px (13px au téléphone), 800, wdth 112, 0.28em ; ligne de rôle en wdth 115 ; libellés d'entretien en wdth 110. Index et numéros en `tabular-nums`.

### Named Rules
**The One Family Rule.** Archivo seulement. La hiérarchie se règle par la largeur (wdth 62 pour les noms, 66 à 92 pour les noms en liste, 100 pour le texte et les libellés, 110 à 115 pour les étiquettes tissées), la graisse et la casse, jamais par une seconde famille.

**The 11px Floor Rule.** Aucun texte fonctionnel sous 11px. Une taille relative à l'étiquette (en em de `--u`) passe par `max(11px, …)`.

**The Unbroken Line Rule.** Une ligne ne commence jamais par « · », « / », « : », « ; », « ? », « ! » ou « » », un guillemet ne quitte pas son contenu, un nombre ne quitte pas ce qu'il compte (« 100 % », « 18 mois ») et une période (« mai 2025 — octobre 2026 ») ne se coupe pas. Tout texte qui peut en porter passe par `insecable()` (`src/lib/typo.ts`) : texte courant, libellés, métadonnées, légendes, titre ponctué (« On en parle ? »). Une composition passe par `composition()` et `<MotsComposes>`, qui gardent aussi entiers les mots composés (« full-stack ») des libellés.

## Layout

Une page, une colonne de sections : 00 Le drop (le hero, 100svh), 01 La capsule, 02 Les collabs, 03 Contact, puis le pied. Le contenu tient dans 1440px au plus, centré.

- **Gouttières :** 16px au téléphone, 32px dès 640px, 64px dès 1024px. Au bureau, 64px est aussi l'écart entre colonnes et la marge des coins du hero.
- **Souffle :** un seul souffle entre deux sections, clamp(96px, 13vw, 184px) en haut et clamp(48px, 6vw, 88px) en bas (environ 270px à 1440px). Chaque pièce prend clamp(88px, 11vw, 160px) au-dessus d'elle ; le hors-série s'en détache par clamp(96px, 12vw, 176px) et un pointillé de 2px en trame.
- **Lookbook :** dès 1024px, une pièce est une grille 5/7 (étiquette, visuel), inversée en 7/5 une pièce sur deux, la colonne d'étiquette collée à 104px du haut ; au téléphone, une colonne. Les collabs reprennent la grille 5/7 (résumé, réalisations).
- **Hero :** l'étiquette pend au centre. Sous 1024px, une colonne : l'étiquette, puis les coins. De 1024 à 1279px, les deux coins passent côte à côte sous l'étiquette. Dès 1280px, la composition du croquis : étiquette centrée, index de la capsule au sol à gauche, collab au sol à droite, à 64px des bords.
- **Unité de l'étiquette :** `--u` règle toute l'étiquette ; min(16px, 80vw / 24.5) au téléphone, clamp(12px, (100svh - 100px) / 50, 18px) au bureau, (100svh - 60px) / 50 sous 760px de haut. À u = 16 (900px de haut), l'étiquette fait environ 392 × 650px, les mesures du croquis. Au téléphone elle prend 80vw : le contrat visait 86 %, le build garde 80vw pour que la souche, penchée, reste dans l'écran.
- **Cadre fixe :** en-tête à 16px des bords (40px et 64px au bureau), axe des sections à 40px du bord gauche dès 1024px. Les ancres s'arrêtent sous l'en-tête (`scroll-padding-top: 88px`, décalage égal à la hauteur de l'en-tête plus 12px).
- **Réagencements :** le portant est vertical au téléphone (barre à gauche, pièces pendues à droite) et horizontal dès 1200px (barre en haut, pièces qui pendent dessous) ; le contact gagne une colonne de libellés de 140px dès 768px ; le gabarit du patron perd ses dernières colonnes sous 560px ; l'impression « DROP 26 » disparaît sous 640px, où elle ne serait que des fragments.

**The Lookbook Rule.** Jamais de grille de cartes égales : une pièce occupe toute la largeur du contenu, étiquette et visuel en 5/7, et le sens alterne d'une pièce à la suivante.

## Elevation & Depth

Plat, en couches de matière plutôt qu'en ombres. Le tissu est un sergé, `repeating-linear-gradient(45deg, rgb(255 255 255 / 0.018) 0 1px, transparent 1px 3px)` posé sur le noir : c'est une texture voulue de l'OWN-WORLD, que le détecteur relève en avertissement, et elle reste parce qu'elle est le tissu. Par-dessus viennent trois strates : le noir (le tissu), le tissé #141414 un cran plus haut (étiquettes tissées, cadres), puis le carton et le blanc des étiquettes qui pendent. Le patron est un papier quadrillé (grille de 24px à 3,5 % de blanc sur #0e0e0e). L'en-tête devient plein et opaque (noir, filet trame) dès 24px de défilement. Pile : axe 30, en-tête 40, menu 60.

### Shadow Vocabulary
- **Ombre de l'étiquette pendue** (`filter: drop-shadow(0 1.75em 2.25em rgb(0 0 0 / 0.55))`, en em de `--u`): Sous l'étiquette suspendue du hero, qui pend dans le vide.
- **Ombre de l'autocollant** (`box-shadow: 0 10px 24px rgb(0 0 0 / 0.45)`): Sous l'autocollant « Scellé » posé de travers sur le sachet.

### Named Rules
**The No Glass Rule.** Rien ne transparaît : ni verre, ni flou d'arrière-plan, ni panneau translucide. L'en-tête est transparent en haut de page puis plein, le menu mobile est un panneau noir opaque.

**The Physical Shadow Rule.** Une ombre n'existe que sous un objet physique qui se détache du tissu (l'étiquette qui pend, l'autocollant posé). Pas d'ombre d'élévation sur un bloc, un bouton ou une étiquette posée à plat.

## Shapes

Angles droits partout (`border-radius: 0`). Les étiquettes cartonnées ont leurs deux coins hauts coupés à 45° par `clip-path` : 2.125 u sur l'étiquette du hero (34px à u = 16), 22px sur l'étiquette de pièce, 14px sur la mini-étiquette. Seul l'œillet est rond (anneaux concentriques en dégradé radial) ; la barre du portant n'est adoucie que de 2px. La ligne de déchirure se dessine par un pointillé de 2px (#9e9e98) et deux encoches demi-rondes (0.625 u) taillées par `mask` là où la souche se détache. Les coutures sont des bordures pointillées de 1px posées à 3 ou 4px à l'intérieur du bord. Le sachet a des bords dentelés (dents de 16px), des plis de scellage et une encoche. Les filets séparent : 1px trame sur le noir, 2px noir sur le carton. Les objets suspendus penchent : l'étiquette du hero repose à -3,5°, les mini-étiquettes à ±1,5° en alternance, l'autocollant du sachet à -3°.

**The Clipped Corner Rule.** Une étiquette cartonnée a ses deux coins hauts coupés, jamais arrondis, et tout autre conteneur reste à angles droits. Seul l'œillet est rond.

## Components

### Buttons
Imprimés, carrés, en capitales espacées : un bouton est un libellé qu'on presse.
- **Shape:** Angles droits (0), 52px de haut, padding 0 22px, 12px entre le libellé et l'icône (18px).
- **Primary:** Le bouton plein : carton, encre noire, libellé 13px, 800, 0.18em, capitales (« On en parle », « Télécharger le CV » au contact et au pied du menu).
- **Hover / Focus:** Le plein passe au blanc ; le contour se remplit de blanc et son libellé passe au noir (0.3s ease). Focus : anneau blanc de 2px décalé de 4px, noir sur le carton (`.sur-clair`).
- **Secondary:** Le bouton en contour : bord 1px blanc, libellé blanc, fond transparent.
- **Menu:** Une étiquette tissée de 44px de haut (12px, 700, 0.24em) et trois barres de 1.5px dessinées ; « Fermer » prend la même forme avec la croix.
- **Retourner:** Un bouton texte imprimé sur le carton (11px, 800, 0.16em), dont l'icône tourne de 180° au survol ; il n'existe que si JS tourne (classe `.js`).
- L'action principale de la page, la souche du CV, n'est pas un bouton mais un morceau de l'étiquette (voir L'étiquette suspendue).

### Cards / Containers
Pas de cartes : des étiquettes.
- **Corner Style:** Angles droits ; coins hauts coupés pour le carton (voir Shapes).
- **Background:** Blanc ou chiné selon le statut pour l'étiquette de pièce ; tissé pour l'étiquette d'entretien et les cadres de capture ; papier quadrillé #0e0e0e pour le patron.
- **Shadow Strategy:** Aucune (voir Elevation & Depth).
- **Border:** Lisière 1px et surpiqûre pointillée à 3 ou 4px pour les étiquettes tissées ; 1px trame pour les cadres de capture et le patron ; rien sur le carton.
- **Internal Padding:** Étiquette de pièce 48px 28px 28px ; sommaire d'entretien 0 20px sur 52px, contenu 6px 20px 26px ; patron clamp(20px, 3vw, 36px).

### Navigation
- **En-tête :** fixe ; étiquette tissée (nom, « Montpellier · 34 ») en haut à gauche ; dès 1024px, liens en haut à droite (13px, 600, 0.18em, capitales, chiné ; survol carton ; lien courant en blanc, souligné de 1px à 8px). Transparent en haut de page, plein (noir, filet trame) dès 24px.
- **Téléphone :** le bouton Menu ouvre un panneau noir plein écran (dialogue modal, focus piégé, Échap ou « Fermer ») ; liens en Display blanc avec leur index chiné de 12px, bouton plein du CV posé en bas.
- **Axe des sections (dès 1024px) :** trait de 1px en trame à 40px du bord gauche, repères 00 à 03 (11px, 600, 0.12em, chiné, tiret de 9px en graphite), rempli en chiné au fil de la lecture ; le repère courant passe en blanc avec un tiret de 14px. Il double la navigation pour la souris (`aria-hidden`).
- **Index de la capsule :** en bas à gauche du hero, les pièces en Title, blanches en production, chinées sinon, soulignées de 2px au survol.
- **Pied de page :** l'étiquette tissée (nom, « Grind · © 2026 ») et « Retour en haut » en Label chiné.

### Icons
- SVG d'`Icon.tsx` seulement : viewBox 24, trait 1.75, bouts carrés, sans remplissage, `aria-hidden` (le texte voisin porte le sens). Flèches (bas, haut, droite, diagonale), retourner, plus, fermer, et cinq pictos d'entretien au dos de l'étiquette (lavage, sans chlore, sans séchage, repassage, sans nettoyage).
- Trois compensations optiques existent : 2.75 sur la flèche de la souche (à côté d'un 900), 1.5 sur la flèche en contour de la prochaine collab et sur les grandes flèches du contact. Elles ne valent pas permission de varier le trait ailleurs.

### L'étiquette suspendue (signature)
Le moment de la page : une étiquette cartonnée pend par son cordon au centre du premier écran (`HangTag`, `Drop`).
- **Cordon :** deux traits SVG (#d4d4cf, #b9b9b3) de 2px non mis à l'échelle, qui partent du bord haut et convergent vers l'œillet ; sous 1280px, un masque les fait sortir du noir juste sous l'en-tête.
- **Œillet :** cercle de 1.625 u, trou noir et anneaux de métal en dégradé radial.
- **Corps :** carton modelé, coins hauts coupés à 2.125 u, padding 3.875 u 2.125 u 1.75 u, encre noire, hauteur minimale 34.375 u.
- **Avant :** le nom (h1 en Display, 7.375 u), la ligne de rôle (Label en 750, wdth 100 : le poste tient sur une ligne dès 390px, « en alternance » passe dessous), un filet noir de 0.125 u, l'étiquette d'entretien des faits de l'alternance (Taille, Coupe, École, Composition, Statut dans une colonne de 7.25 u, la disponibilité en 850), puis le pied : code-barres et ses codes (11px, 600, 0.14em, capitales, interligne 1.15), et bouton Retourner.
- **Dos :** la phrase (2.125 u, 900, wdth 62), deux paragraphes (max(13px, 0.8125em), 1.5), la ligne Focus sous un filet, et les cinq pictos d'entretien.
- **Souche :** le CV. Noir, « Télécharger le CV » en blanc (1.6875 u, 900, wdth 92) avec sa flèche, note « Détacher ici · PDF » ; perforation et encoches au-dessus. Au survol ou au focus elle se détache : `translateY(0.45em) rotate(1.4deg)` en 0.5s.
- **Mouvement :** le pendule porte la rotation, l'étiquette porte le retournement. Ressort amorti (raideur 34, amortissement 2.1) autour de -3,5°, avec une impulsion quand elle vient d'être accrochée ; le pointeur qui la frôle la pousse (bras de levier plus fort vers le bas) ; le défilement la secoue à peine. Retourner : `rotateY(180deg)` en 0.9s `cubic-bezier(0.2, 0.75, 0.25, 1)`, le focus suit la face visible et la face cachée est `inert`.
- **Sans mouvement :** elle pend, immobile, à -3,5°, et se retourne sans rotation.

**The One Moment Rule.** Un seul moment écrit : l'étiquette qui tombe, se balance et se retourne. Le seul autre mouvement est le fil de la capsule qui se trace au défilement ; le reste se limite à des transitions d'état (couleur, souche qui se détache, captures qui prennent leur couleur), tout est visible par défaut, et chaque mouvement a un chemin `prefers-reduced-motion` où le contenu est déjà là.

### Le portant et le fil
Les pièces pendues côte à côte, reliées par leurs vraies interfaces (`Capsule`).
- Barre de 3px (dégradé gris), verticale à gauche au téléphone, horizontale en haut dès 1200px ; ficelles de 1px.
- Mini-étiquettes de 190px, coins coupés à 14px, œillet de 12px, penchées de ±1,5° en alternance, blanches en production et chinées sinon ; elles descendent de 3px au survol.
- Entre deux pièces, un cordon SVG (1.5px, carton) porte l'interface réelle dans une petite étiquette tissée (`code`, 13px, 750, blanc sur tissé, surpiqûre à 3px) et une phrase en chiné (13.5px, 34ch au plus ; 26ch centrée à l'horizontale).
- Au défilement, quand le portant entre à 72 % de l'écran, les cordons se tracent (1.2s, expo.out, décalés de 0.22s) puis les libellés montent de 8px en fondu ; sans mouvement, tout est déjà tracé.

### La pièce
Une pièce en lookbook : son étiquette, l'étiquette d'entretien pliée dessous, et le visuel (`Piece`).
- **Étiquette de pièce :** œillet de 20px, logo en haut à droite (28px de haut, imprimé en noir), nom en Headline, ligne index, nature et année (11px, 700, 0.2em), accroche, filet de 2px, liste Composition, Statut, Relié à (libellés 11.5px, 800, colonne de 112px), liens soulignés en capitales (12.5px, 800, 0.14em) dont la flèche diagonale glisse de 2px.
- **Étiquette d'entretien pliée :** un `details` tissé ; sommaire « Lire l'étiquette d'entretien » en Label et « + » qui tourne de 45° à l'ouverture ; hauteur animée en 0.5s là où `::details-content` est pris en charge ; contenu en 15px, 1.6, titres des points forts en blanc (12px, 800).
- **Galerie :** cadre 1px trame sur tissé ; image en `grayscale(1) contrast(1.08) brightness(0.9)`, en couleur au survol (0.8s) ou, au toucher, quand elle est visible à 60 % ; légende en Label chiné, sans numéro. La capture qui prouve le plus passe devant (chez Arirang, les notes avant la tierlist encore vide). Deux grandes captures : la seconde décalée à 78 % sur la droite ; de petites captures (Discord) restent côte à côte à leur taille réelle. Les captures (`public/projects/*`) et les logos (`public/logos/*`) sont ceux d'Amir, leur origine est inscrite dans les métadonnées de chaque fichier, et aucune image n'est générée ; `logo-loli.jpg` n'est plus utilisé par la page.
- **Patron :** la fiche technique d'une pièce sans capture, dessinée sur papier quadrillé : étapes encadrées de 1px carton sur noir (15px, 650), entrée et sortie en capitales (18px, 850, wdth 80), la sortie remplie de blanc, flèches tracées en chiné ; gabarit de sortie en tableau (11px, 0.12em, lignes pointillées, l'équipe rouge en chiné). Le gabarit est un décor `aria-hidden` : la sortie est dite en clair au-dessus.
- **Sachet scellé :** une pièce privée se montre fermée. Dessin SVG de 400 × 500 : corps tissé, contour, soudures et déchirure en graphite, plis de scellage en trame, bords dentelés, nom imprimé ton sur ton ; autocollant blanc « Scellé » posé à -3° (titre 900, wdth 62 ; note 14px). Ni reflet ni transparence.

### Les collabs
La loi de couleur à l'état pur (`Collabs`).
- Titre « IRADI × Marque » en Display (clamp(3rem, 9vw, 8rem), 0.86) : blanc si la collab est en cours, chiné si elle est terminée ; le « × » en 300, wdth 100.
- Corps en 5/7. À gauche, l'étiquette d'entretien de la collab, tissée (440px au plus ; tissé, lisière et surpiqûre ; libellés 12px, 800, wdth 110, chiné ; valeurs 12px, 600, carton, capitales) : État (« En cours » en blanc, « Archive » en chiné), Poste, Lieu, Période, Durée, Contrat ; puis le résumé (18px) et la composition en chiné. À droite, les réalisations, sans numéro (leur ordre ne dit rien), séparées par des filets trame.
- L'emplacement vide : « Iradi × ta boîte » en contour blanc de 1.5px (1px pour le ×), « Prochaine collab : la tienne » en chiné (clamp(1.25rem, 2.2vw, 1.75rem), 850, wdth 80, capitales), puis son étiquette d'entretien pas encore cousue (sans fond ni surpiqûre, un contour pointillé chiné) qui porte les termes : contrat, rythme, début ; enfin les deux boutons (plein : « On en parle » ; contour : le CV).
- Dans le hero, la même loi : la dernière collab en bas à droite (Title, chinée si terminée) et « Prochaine collab : la tienne » en contour de 1px, qui se remplit de blanc au survol ou au focus.

### Les lignes de contact
- Titre « On en parle ? » en Display, jusqu'à 13rem. Lignes séparées par des filets trame, padding 22px 0 : libellé en Label chiné (colonne de 140px dès 768px), valeur en Title blanc (jusqu'à 3.25rem, coupure possible partout), flèche diagonale au trait 1.5.
- Au survol, la ligne se remplit de carton, glisse de 16px vers l'intérieur et passe à l'encre noire (0.35s).
- Derrière le titre, l'impression ton sur ton « IRADI » (40vw, 900, wdth 62, #151515) : la signature du bas, comme « DROP 26 » en haut ; masquée sous 640px.

## Do's and Don'ts

### Do:
- **Do** réserver le blanc pur, comme marque de statut, aux pièces en production et à la collab en cours ; passer tout le reste en gris chiné (#8a8a87) et la prochaine collab en contour vide.
- **Do** bâtir un nouvel élément à partir des objets existants (étiquette cartonnée, étiquette tissée, étiquette d'entretien, code-barres, sachet) plutôt qu'avec une carte générique.
- **Do** régler la hiérarchie par l'axe wdth d'Archivo : 62 pour les noms, 100 pour le texte, 110 à 115 pour les étiquettes tissées.
- **Do** écrire une stack comme une ligne de composition séparée par « · ».
- **Do** garder les captures en `grayscale(1) contrast(1.08) brightness(0.9)` au repos et les révéler au survol, ou à l'écran au toucher.
- **Do** mettre en tête d'une galerie la capture qui prouve le plus : une vue remplie avant une vue vide.
- **Do** écrire le texte dans `src/data/content.ts` et le passer par `insecable()`, `composition()` ou `<MotsComposes>`.
- **Do** donner à chaque mouvement un chemin `prefers-reduced-motion` où le contenu est déjà là.
- **Do** garder le focus visible : anneau blanc de 2px décalé de 4px, noir sur le carton.

### Don't:
- **Don't** poser de kicker ou de surtitre au-dessus d'un titre.
- **Don't** numéroter ce dont l'ordre ne dit rien (légendes, réalisations) : seuls les repères de l'axe et les pièces de la capsule portent un numéro.
- **Don't** descendre sous 11px pour un texte fonctionnel.
- **Don't** descendre sous 4,5:1 pour un texte qui porte une information : le chiné sur noir, à 5,7:1, est le plancher pratique.
- **Don't** utiliser d'icône glyphe, d'emoji ou de police d'icônes : seulement les SVG d'`Icon.tsx`, au trait 1.75 et bouts carrés.
- **Don't** exprimer un statut par un badge, une pastille ou un point de couleur, ni une stack par des pastilles de technos.
- **Don't** introduire de couleur hors des captures : ni accent, ni dégradé néon sur noir.
- **Don't** aligner les projets en grille de cartes égales.
- **Don't** arrondir un conteneur, un bouton ou une étiquette : seul l'œillet est rond.
- **Don't** ajouter de verre, de flou d'arrière-plan ou d'ombre d'élévation.
- **Don't** confier une information à une impression ton sur ton : elle répète toujours un texte lisible posé à côté.
- **Don't** ajouter un second moment écrit : l'étiquette reste le seul, le fil qui se trace est le seul autre mouvement.
- **Don't** montrer une carte TCGarden réelle : une pièce privée se montre en sachet scellé.
- **Don't** générer d'image : les captures et les logos sont ceux d'Amir, avec leur provenance dans leurs métadonnées.
