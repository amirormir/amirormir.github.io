---
version: 1
slug: "src-app-projets-slug-page-tsx"
primary_target: "src/app/projets/[slug]/page.tsx"
related_targets: ["src/components/Vitrine.tsx","src/data/content.ts","public/projets"]
---

# Vitrines des pièces : /projets/garden et /projets/tcgarden

Mode : Experience. Deux pages statiques (export Next.js, GitHub Pages) qui approfondissent deux pièces de la capsule « Le Drop », hors ligne depuis décembre 2026 (hébergement en pause) : la vitrine remplace le site.

- Public : recruteurs d'alternance, arrivés depuis la capsule ou un lien direct, sur ordinateur comme sur téléphone.
- Tâche : comprendre la pièce, la voir tourner, croire qu'elle a servi, puis repartir vers la capsule, l'autre pièce ou le contact.
- Preuve : des sessions réelles filmées en local. TCGarden avec un roster de 59 cartes fictives (aucune carte réelle, les cartes sont de vrais membres). Garden avec sa ligue de démo (seed), en démo figée navigable. Chaque média porte la mention de ses données. Les chiffres d'usage restent datés et vérifiables ; rien d'inventé.
- Contraintes : pas de serveur ; texte dans `src/data/content.ts` ; vidéos WebM VP9 avec affiche pour `prefers-reduced-motion` ; aucune image générée.

## Direction contract

THESIS: La vitrine est la pièce de la capsule une fois ouverte. Le sachet dans lequel elle a été livrée est déchiré à son pointillé, et le produit en sort déjà en marche, filmé sur une vraie session. Elle refuse l'étude de cas par défaut : un titre, une grande capture immobile, une grille de fonctionnalités et des pastilles de technos.

OWN-WORLD: Le Drop sans changement :
- sergé noir #0b0b0b ;
- tissé #141414, lisière #262626, surpiqûre #3b3b3a ;
- étiquette de pièce en carton chiné #8a8a87, coins hauts coupés et œillet ;
- graphite #4a4a47 pour le trait du sachet ;
- ton sur ton #1f1f1e sur le tissé ;
- Archivo seule : wdth 62 pour les noms, 100 pour le texte, 112 pour le tissé.

Le sachet garde ses dents de 16px, ses soudures et ses plis. Une fois ouvert, sa tête arrachée pend de travers. La couleur n'existe que dans l'écran du produit.

STORY: En un écran, le recruteur comprend ce qu'est la pièce et voit qu'elle a tourné : le produit en marche, son étiquette, deux faits d'usage datés. En défilant, il parcourt les looks, des moments du produit nommés et légendés, puis l'étiquette d'entretien : choix d'ingénierie chiffrés, composition, interfaces réelles. Il repart vers l'autre pièce, la capsule ou le contact.

FIRST VIEWPORT:
- Sur 7 colonnes à gauche, le sachet ouvert, penché à -2,5°, la tête arrachée à 17°. L'écran du produit sort de l'ouverture : un téléphone en 9:19,5 pour TCGarden, une fenêtre de navigateur en 16:10 pour Garden. Il joue la vraie session en boucle muette, ou une affiche immobile sans mouvement.
- L'autocollant blanc « Échantillon » est posé de travers sur le corps du sachet.
- Sur 5 colonnes à droite, l'étiquette chinée de la pièce, puis la preuve : deux chiffres datés en carton.
- Action principale, en bouton plein sous la preuve : « Ouvrir la démo » pour Garden, « Voir les looks » pour TCGarden.
- Au téléphone, pour tenir l'essentiel dans un écran : le sachet, la preuve, l'action, puis l'étiquette, qui ne porte aucun lien (relecture de finition, 2026-12-09).

FORM: « Le sachet ouvert », sixième de ma liste ordonnée, tiré en tête. seed:e3dcd15632096352

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Moment

Le sachet est déjà ouvert à l'arrivée, sans animation de déchirure. Le seul mouvement écrit de la page, c'est le produit qui tourne dans son écran. L'écran du sachet, sujet du premier écran, est regardé dès l'arrivée : il est en couleur. Les looks, comme les captures de la capsule, prennent leur couleur quand on les regarde (relecture de finition, 2026-12-09).

## Décisions ouvertes

- « ~220 » (TCGarden) : tranché par Amir le 2026-12-09, « Garder ~220 tel quel ». Le chiffre compte le public du jeu (les membres du serveur, seuls admis à jouer), daté de novembre 2026 d'après le PRODUCT.md de TCGarden ; le fait d'usage daté, 1,16 M appels serveur, passe devant.
- Couleur de l'étiquette : tranché avec Amir le 2026-12-09, elle est blanche comme toutes les pièces, même hors ligne (le statut se lit en toutes lettres) ; le contrat ci-dessus la disait chinée.
- Restent à relire par Amir : 61 joueurs et 1 316 participations (Garden, relevé du 13 mai 2026), 1,16 M appels serveur (TCGarden, novembre 2026), les six coutures de Garden.
- Hébergement de la démo Garden : sous le portfolio, `/projets/garden/demo/`.
