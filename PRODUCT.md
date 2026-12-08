# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruteurs et entreprises qui cherchent un alternant développeur full-stack. Ils voient passer beaucoup de candidatures et donnent quelques secondes à chacune. Ils arrivent depuis un CV, LinkedIn ou une candidature, sur ordinateur comme sur téléphone. En quelques secondes, ils doivent savoir qui est Amir, ce qu'il cherche et quand il est disponible. Ensuite, ils veulent trouver le CV et le contact, puis parcourir les projets s'ils sont convaincus.

## Product Purpose

Portfolio personnel d'IRADI Amir, développeur full-stack à Montpellier. Il sert à décrocher une alternance de 24 mois, au rythme de 3 semaines en entreprise et 1 semaine à l'école (Mastère IA, Développement & Data, IPSSI Montpellier). Amir est disponible immédiatement. Le site réussit quand un recruteur retient le profil, télécharge le CV ou prend contact.

## Positioning

Trois messages à faire retenir, confirmés par Amir :

1. **Livré en production.** Ses projets ont servi de vrais utilisateurs : la plateforme de supervision IoT d'Equans Ineo (techniciens sur le terrain), Garden, le bot Discord et TCGarden, joué par les ~220 membres du serveur Garden. Garden et TCGarden sont hors ligne depuis décembre 2026 (hébergement en pause) : le site ne les dit plus « en production ».
2. **Bâtisseur d'écosystèmes.** Il conçoit des systèmes complets plutôt que des pages : Garden et ses satellites (replay-service, bot Discord) partagent le même vocabulaire et le même rating.
3. **Un dev avec un œil.** Il a une vraie sensibilité design et artistique, et le site lui-même doit en être la preuve.

Ce qu'un autre candidat ne peut pas copier : tout un univers construit et tenu en production par Amir autour de sa propre communauté (Garden).

## Operating Context

- Lecture rapide par un recruteur, souvent entre deux candidatures, sur ordinateur ou téléphone.
- Ce qu'il cherche en premier : rôle, disponibilité, durée et rythme de l'alternance, école, CV, contact.
- Hébergement gratuit en site statique sur GitHub Pages (https://amirormir.github.io). Budget zéro : aucun service payant.

## Capabilities and Constraints

- Next.js 15 en export statique (`output: "export"`), déployé par GitHub Actions. Pas de serveur, de base de données ni d'API.
- Tout le texte vit dans `src/data/content.ts`, la seule source de vérité. Le site est en français (`lang="fr"`).
- Contenu à garder : identité, bandeau de recherche d'alternance avec téléchargement du CV, à propos, expérience, projets, contact.
- Projets à montrer : Garden et ses satellites (replay-service, bot Discord), TCGarden (à ajouter) et BTS Tierlist (Arirang). Les projets d'école ne sont pas montrés.
- Prévu après la refonte : des pages vitrines `/projets/garden` et `/projets/tcgarden`.
- TCGarden : les cartes représentent de vrais membres du serveur, et le jeu est privé exprès. Aucune carte réelle n'est montrée publiquement sans l'accord du membre ; on utilise des cartes fictives.

## Brand Commitments

- Nom affiché : « IRADI Amir ». Rôle : « Développeur Full-Stack & IA », comme sur son CV.
- Voix : français, à la première personne, direct et décontracté (« On en parle ? »). Pied de page actuel : « Grind ».
- Direction imposée par Amir le 2026-12-08 : sombre, artistique, esthétique rappeur en noir, blanc et gris, minimaliste. Ses références d'inspiration, sans qu'aucune ne soit un modèle exact : madebyigor.com, kigo.studio, ascension.pegassi.be, giordanobetti.com.
- Logos existants : `public/logos/logo-garden.png`, `logo-loli.jpg` (bot Discord), `logo-arirang.png`.

## Evidence on Hand

- CV : `public/CV_Amir_IRADI.pdf`.
- Captures : `public/projects/garden1.png`, `garden2.png`, `bot1.png`, `bot2.png`, `arirang1.png`, `arirang2.png`.
- Expérience : Equans Ineo MPLR (stage puis alternance, de mai 2025 à octobre 2026) ; Herbo Services (stage, juin à août 2024).
- TCGarden : aucune capture publique pour l'instant. Elles seront faites en local avec des cartes fictives.
- Aucun témoignage, chiffre d'audience ni logo client au-delà des faits de `content.ts` : ne rien inventer.

## Product Principles

1. **Le recruteur d'abord.** Le rôle, la disponibilité, le CV et le contact restent atteignables en quelques secondes, quelle que soit l'ambition visuelle.
2. **La preuve par la production.** Chaque projet montre des faits vérifiables (qui l'utilise, ce qui tourne) plutôt que des adjectifs.
3. **L'écosystème comme récit.** Les projets sont reliés entre eux, pas empilés en liste.
4. **Le site est la démonstration.** Le soin du détail, la performance et l'accessibilité prouvent le « dev avec un œil ».
5. **Rien d'inventé.** Pas de témoignage, de chiffre ni de client fabriqué.
