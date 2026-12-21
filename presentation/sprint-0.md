---
marp: true
theme: artfit
paginate: true
size: 16:9
---

<!-- _class: lead logos -->

| ![Logo SoliCode](images/logo-solicode.png) | ![Logo OFPPT](images/logo-ofppt.png) |
|:---:|:---:|

# ARTFIT

## Sprint 0 — Cadrage initial & conception

### Projet Fil Rouge

Plateforme de shopping mode avec visualisation 3D.

Objectif : préparer le projet, comprendre les besoins des utilisateurs et concevoir une première expérience utilisateur.

---

# 01. Présentation du projet

## Qu'est-ce qu'ARTFIT ?

ARTFIT est une plateforme de shopping mode moderne qui permet aux utilisateurs de découvrir des vêtements, de composer leurs tenues selon leurs goûts et leur personnalité, et de visualiser leurs choix en 3D avant l'achat.

### Notre vision

Réinventer l'expérience du shopping en ligne grâce à une expérience interactive, personnalisée et immersive.

---

# 02. Problématique

## Quel problème cherchons-nous à résoudre ?

Le shopping en ligne présente plusieurs difficultés :

- Les utilisateurs ont du mal à imaginer le rendu final d'une tenue.
- Le choix des vêtements peut être long et compliqué.
- Les clients manquent d'une expérience personnalisée.
- Les achats en ligne ne permettent pas toujours de se projeter dans un style.

### Notre problématique

**Comment rendre le shopping en ligne plus interactif, personnalisé et immersif grâce à la visualisation 3D ?**

---

# 03. Solution proposée

## Notre solution : ARTFIT

Une plateforme qui propose :

- Découverte de vêtements et de collections.
- Sélection de styles selon les goûts et la personnalité.
- Composition et personnalisation des tenues.
- Visualisation des looks en 3D.
- Achat des tenues sélectionnées.

### Valeur ajoutée

Une expérience de shopping qui combine mode, personnalisation et technologie 3D.

---

# 04. Organisation du projet — Scrum

## Notre méthode de travail

Nous avons choisi le cadre Scrum pour organiser le développement du projet en plusieurs Sprints.

### Les rôles

- **Product Owner :** définit les besoins et priorise les fonctionnalités.
- **Scrum Master :** facilite l'organisation et le respect de Scrum.
- **Development Team :** analyse, conçoit, développe et teste la plateforme.

### Les événements Scrum

- Sprint Planning
- Daily Scrum
- Sprint Review
- Sprint Retrospective

### Les artefacts

- Product Backlog
- Sprint Backlog
- Incrément

---

# 05. Vision Produit

## Product Vision

Pour les personnes qui souhaitent découvrir et acheter des vêtements en ligne, ARTFIT est une plateforme de shopping mode qui permet de créer des tenues personnalisées et de visualiser les looks en 3D.

Contrairement aux plateformes de shopping classiques, ARTFIT propose une expérience plus interactive et immersive.

### Objectif produit

Faciliter le choix des vêtements et améliorer l'expérience d'achat en ligne.

---

# 06. Périmètre du projet

## In-Scope — Fonctionnalités incluses

- Inscription et authentification.
- Consultation des vêtements.
- Recherche et filtrage des produits.
- Gestion des préférences et des styles.
- Création et personnalisation des tenues.
- Visualisation 3D.
- Panier et processus de commande.
- Gestion des produits par l'administration.

## Out-of-Scope — Hors périmètre initial

- Application mobile native.
- Livraison physique gérée directement par ARTFIT.
- Intégration de fonctionnalités avancées de réalité augmentée.
- Développement d'un moteur 3D propriétaire.

---

# 07. Design Thinking — Phase Empathie

## Comprendre les utilisateurs

Avant de concevoir la solution, nous avons étudié les besoins, les attentes et les difficultés potentielles des futurs utilisateurs.

### Notre démarche

- Identifier les utilisateurs cibles.
- Comprendre leurs habitudes de shopping.
- Identifier leurs frustrations.
- Déterminer leurs attentes.
- Transformer les observations en besoins fonctionnels.

---

# 08. Carte d'empathie

## Comprendre l'expérience utilisateur

### Que pense-t-il et ressent-il ?
Il souhaite trouver des vêtements adaptés à son style et éviter les mauvais choix.

### Que voit-il ?
Des plateformes de shopping avec de nombreuses références et des photos de vêtements.

### Qu'entend-il ?
Des recommandations, des avis et des conseils sur les tendances de mode.

### Que dit-il et fait-il ?
Il recherche des vêtements, compare les styles et consulte les avis avant d'acheter.

### Ses difficultés — Pains
- Difficulté à imaginer le rendu d'une tenue.
- Manque de personnalisation.
- Incertitude avant l'achat.

### Ses bénéfices attendus — Gains
- Trouver facilement son style.
- Visualiser ses tenues.
- Profiter d'une expérience personnalisée.

---

# 09. Personas

## Nos utilisateurs types

### Persona 1 — douae, étudiante

- Âge : 21 ans.
- Objectif : trouver des tenues adaptées à son style.
- Besoin : découvrir des looks et personnaliser ses choix.
- Difficulté : hésitation avant d'acheter en ligne.

### Persona 2 — jamila

- Âge : 26 ans.
- Objectif : trouver rapidement des tenues adaptées à son quotidien.
- Besoin : gagner du temps et visualiser les associations de vêtements.
- Difficulté : manque de temps pour composer ses tenues.

### Persona 3 — layla, passionnée de mode

- Âge : 24 ans.
- Objectif : explorer de nouveaux styles et créer des looks originaux.
- Besoin : personnalisation et visualisation 3D.
- Difficulté : manque d'outils interactifs pour tester ses idées.

*Personas représentatifs à valider avec les utilisateurs.*

---

# 10. User Flow

## Parcours principal de l'utilisateur

Le parcours décrit les différentes étapes entre l'arrivée sur ARTFIT et la réalisation d'un achat.

1. Accéder à la plateforme.
2. Découvrir la page d'accueil.
3. Créer un compte ou se connecter.
4. Explorer les vêtements.
5. Choisir un style.
6. Composer une tenue.
7. Visualiser le résultat en 3D.
8. Ajouter la tenue au panier.
9. Valider la commande.

**Objectif :** proposer un parcours simple, cohérent et intuitif.

---

# 11. UI Kit & Identité visuelle

## Direction artistique

ARTFIT adopte une identité moderne, élégante et technologique.

### Palette de couleurs

- Noir : `#050507`
- Rose : `#EC4899`
- Rose lumineux : `#FF4FD8`
- Violet foncé : `#1A1028`
- Or : `#D4AF37`
- Blanc : `#FFFFFF`

### Principes graphiques

- Interface moderne et responsive.
- Typographie claire.
- Boutons et composants cohérents.
- Contrastes visuels.
- Effets visuels subtils.
- Mise en valeur des vêtements et des rendus 3D.

---

# 12. Maquette de la page d'accueil

## Conception de l'interface

La maquette représente la première expérience de l'utilisateur sur ARTFIT.

### Sections principales

1. Header : logo, navigation et authentification.
2. Hero Section : présentation d'ARTFIT et appel à l'action.
3. Collections : découverte des vêtements.
4. Styles : exploration des différents univers de mode.
5. Expérience 3D : présentation de la personnalisation.
6. Produits populaires : sélection de vêtements.
7. Footer : informations et liens utiles.

**Livrable :** une maquette responsive de la page d'accueil.

---

# 13. Architecture technique

## Organisation en 3-Tier Architecture

ARTFIT adopte une architecture en trois couches avec une séparation stricte des responsabilités.

### 1. Presentation Layer
Interface utilisateur, affichage et interactions.

### 2. Business Logic Layer
Traitement des règles métier, services et gestion des fonctionnalités.

### 3. Data Access Layer
Accès aux données, communication avec la base de données et opérations CRUD.

**Principe :** chaque couche possède une responsabilité distincte et communique à travers la couche appropriée.

---

# 14. Préparation de l'environnement technique

## Initialisation du projet

Travaux de préparation :

- Initialisation du dépôt Git.
- Organisation de l'espace de travail.
- Préparation de la structure documentaire.
- Installation et configuration de l'environnement Laravel.
- Configuration de MySQL.
- Création d'une première route `/hello`.
- Création d'un premier contrôleur et d'une vue Blade.
- Configuration et exécution d'un test PHPUnit.

### Vérification

Le test automatique permet de vérifier que la route `/hello` fonctionne correctement.

---

# 15. Product Backlog initial

## Fonctionnalités identifiées

| ID | User Story | Priorité |
|---|---|---|
| US01 | Créer un compte | Must |
| US02 | Se connecter | Must |
| US03 | Consulter les vêtements | Must |
| US04 | Rechercher et filtrer | Must |
| US05 | Personnaliser son style | Should |
| US06 | Visualiser une tenue en 3D | Must |
| US07 | Gérer son panier | Must |
| US08 | Passer une commande | Must |
| US09 | Gérer les produits | Should |

*Priorisation initiale selon la méthode MoSCoW.*

---

# 16. Planification des Sprints

## Organisation prévisionnelle

### Sprint 0 — Cadrage et conception
- Vision produit.
- Analyse des besoins.
- Personas et empathie.
- User Flow.
- UI Kit et maquette.
- Préparation technique.

### Sprint 1 — Fondations et authentification
- Structure de l'application.
- Base de données.
- Inscription et connexion.
- Gestion des utilisateurs.

### Sprint 2 — Catalogue et personnalisation
- Gestion des vêtements.
- Catalogue produits.
- Recherche et filtres.
- Préférences et styles.

### Sprint 3 — Expérience 3D et achats
- Composition des tenues.
- Visualisation 3D.
- Panier.
- Commandes.

### Sprint 4 — Administration et finalisation
- Gestion administrative.
- Tests et corrections.
- Optimisation responsive.
- Validation finale.

---

# 17. Livrables du Sprint 0

## Travail réalisé

- Dépôt Git et espace de travail initialisés.
- Documents de cadrage.
- Vision produit.
- Product Backlog initial.
- Carte d'empathie.
- Personas.
- User Flow.
- UI Kit.
- Maquette responsive de la page d'accueil.
- Préparation de l'environnement Laravel et MySQL.
- Première route et test automatique.

---

# 18. Sprint Review

## Présentation des résultats

Lors de la Sprint Review, nous présentons les livrables au Product Owner.

### Points à valider

- Cohérence de la vision produit.
- Pertinence des besoins identifiés.
- Validation des Personas.
- Validation du parcours utilisateur.
- Cohérence de la maquette et de l'UI Kit.
- Préparation technique.

### Résultat attendu

Valider les fondations du projet et obtenir les retours nécessaires avant le Sprint 1.

---

# 19. Sprint Retrospective

## Bilan du Sprint 0

### Ce qui a bien fonctionné
- Compréhension du besoin.
- Organisation du travail.
- Définition des premières fonctionnalités.
- Première conception de l'interface.

### Difficultés rencontrées
- Définition du périmètre fonctionnel.
- Organisation des tâches.
- Choix des priorités.
- Préparation de l'environnement technique.

### Actions d'amélioration
- Mieux estimer les tâches.
- Améliorer la communication.
- Vérifier régulièrement les livrables.
- Prioriser les fonctionnalités essentielles.

---

# 20. Conclusion

## Sprint 0 — Une base pour construire ARTFIT

Le Sprint 0 nous a permis de cadrer le projet, comprendre les utilisateurs, définir les fonctionnalités principales et concevoir la première expérience utilisateur.

Nous avons également préparé l'environnement de développement et organisé le travail selon Scrum.

### Prochaine étape

**Sprint 1 : passer de la conception aux premières fonctionnalités de la plateforme ARTFIT.**

---

# MERCI POUR VOTRE ATTENTION

## ARTFIT
### Redéfinir l'expérience du shopping en ligne.
