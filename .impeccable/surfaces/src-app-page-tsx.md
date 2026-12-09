---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/components","src/data/content.ts"]
---

# Accueil du portfolio (page unique)

- Portée : la page d'accueil entière (`src/app/page.tsx` et ses sections). Mode visiteur : Experience.
- Public et tâche : un recruteur d'alternance qui scanne en quelques secondes (rôle, durée, rythme, dispo), puis prend le CV ou le contact ; s'il est convaincu, il parcourt les projets.
- Action principale : télécharger le CV. Secondaire : contact (email, LinkedIn, GitHub).
- Preuve : les captures réelles de `content.ts`, les liens réels entre projets (interfaces citées dans `content.ts` et le README de TCGarden), l'alternance chez Equans Ineo (mai 2025 – octobre 2026).
- Contraintes : export statique, tout le texte dans `content.ts`, aucune carte TCGarden réelle (membres du serveur), aucun prix ni panier malgré l'univers.
- Moment mémorable : l'étiquette suspendue qui se balance, se retourne, et dont la souche est le CV ; le pendentif « IA » en chrome qui la suit sur son cordon, et qui revient en grand au contact.
- Décisions ouvertes : textes TCGarden à relire par Amir. Tranché le 2026-12-08 : Garden et TCGarden, hors ligne (Vercel répond 402), ne sont plus « en production » ; les pseudos réels des captures restent visibles. Tranché le 2026-12-09 avec Amir : un pendentif « IA » en chrome (shader WebGL 2, sans image) en breloque sur le cordon de l'étiquette et en grand au contact, à la place de l'impression « IRADI », qui ajoute un second moment en bas de page ; et un grain de pellicule animé sur tout le site (fixe sous prefers-reduced-motion). Puis, sur les retours d'Amir : l'étiquette pend avec son cordon (un pendule double, une vingtaine de pixels au pied au lieu d'une soixantaine, le défilement ne la touche plus), et la pellicule épargne les captures et les écrans filmés. Puis, à sa demande : toutes les étiquettes de pièce en blanc pur, même hors production (le statut se lit en toutes lettres) ; et le portant, où les pièces pendent pour de vrai (ficelles et cordons reliés d'œillet en œillet, chaîne au téléphone, léger balancement à l'arrivée et au frôlement) au lieu d'un fil qui se trace et s'arrêtait dans le vide ; enfin, toutes les pièces en blanc dans l'index du hero aussi. DESIGN.md suit.

## Direction contract

THESIS : le portfolio est le drop d'une capsule. Chaque projet est une pièce étiquetée (composition, entretien, statut) et l'alternance est la sortie en cours. Refuse le portfolio de dev par défaut : accroche « Salut, je suis », grille de cartes égales, pastilles de technos, dégradé néon sur noir.

OWN-WORLD : noir textile #0b0b0b tissé en sergé, gris chiné #8a8a87, carton d'étiquette #efefec, blanc pur réservé à ce qui tourne en production ; impressions ton sur ton. Étiquettes cartonnées à œillet et cordon, étiquettes tissées surpiquées, étiquettes d'entretien, codes-barres, perforations, sachet scellé. Une seule famille, Archivo, du condensé noir (noms) au large (étiquettes tissées). La couleur n'existe que dans les captures des pièces, révélée quand on les regarde.

STORY : le recruteur lit l'étiquette (qui, alternance 24 mois, rythme 3/1, dispo immédiate), détache la souche (CV), parcourt la capsule Garden dont les pièces sont reliées par leurs vraies interfaces, voit sa dernière collab (Equans Ineo, terminée en octobre 2026), et finit sur « Prochaine collab : la tienne » (contact).

FIRST VIEWPORT : une étiquette cartonnée (environ 400 × 650 px sur ordinateur, 86 % de la largeur au téléphone) pend au centre par un cordon depuis le bord haut, inclinée de -3,5°, devant « DROP 26 » imprimé ton sur ton. Sa souche noire « Télécharger le CV » est l'action principale. Étiquette tissée IRADI AMIR en haut à gauche, navigation en haut à droite, capsule listée en bas à gauche, collab Equans et « Prochaine collab » en bas à droite, axe vertical des sections à gauche.

FORM : drop streetwear et merch de rap, candidat 7 de ma liste ordonnée, seed:511b7ba1298b517b. Interaction signature : l'étiquette tombe et se balance (ressort amorti), réagit à la vitesse du pointeur et se retourne au clic pour montrer son dos (entretien). Grammaire du mouvement : un seul moment écrit, l'étiquette ; le reste est visible par défaut, et les liens de la capsule se tracent au scroll.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
