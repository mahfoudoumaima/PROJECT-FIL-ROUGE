---
marp: true
theme: artfit
paginate: true
size: 16:9
---

<!-- PAGE 1 : Page de garde -->
<!-- _class: lead logos -->

| ![Logo SoliCode](images/logo-solicode.png) | ![Logo OFPPT](images/logo-ofppt.png) |
|:---:|:---:|

# ARTFIT

## Plateforme de mode en ligne avec visualisation 3D

### Présentation du projet et des étapes de réalisation

**Présenté par :** Oumaima Mahfoud
**Encadré par :** ESSARRAJ Fouad
**Établissement :** SoliCode Tanger — OFPPT

---

<!-- PAGE 2 : Plan -->

## Plan de la présentation

1. Vision produit et problématique
2. Cadrage et périmètre
3. Méthodologies : Design Thinking, 2TUP et Scrum
4. Analyse : empathie, personas et User Flow
5. Conception : UI Kit, maquette et diagrammes
6. Architecture technique et environnement
7. Product Backlog et planification des sprints
8. Réalisation : Sprint 0 à Sprint 3
9. Bilan, perspectives et conclusion

---

<!-- PAGE 3 : Présentation du projet -->

## 1. Présentation du projet

**ARTFIT** est une plateforme de shopping mode moderne qui permet aux utilisateurs de découvrir des vêtements, de composer leurs tenues selon leurs goûts et leur personnalité, et de visualiser leurs choix en **3D** avant l'achat.

### Notre vision

> Réinventer l'expérience du shopping en ligne grâce à une expérience interactive, personnalisée et immersive.

### Nos objectifs

- Une plateforme moderne et responsive.
- Une découverte simple des produits, organisés par catégories.
- Une personnalisation des tenues et des styles.
- Une gestion organisée du catalogue.

---

<!-- PAGE 4 : Problématique -->
<!-- _class: big-quote -->

## 2. Problématique

Le shopping en ligne présente plusieurs difficultés :

- Difficile d'imaginer le rendu final d'une tenue.
- Le choix des vêtements peut être long et compliqué.
- Les clients manquent d'une expérience personnalisée.
- Les informations produits sont parfois mal organisées.

> **Comment rendre le shopping en ligne plus interactif, personnalisé et immersif grâce à la visualisation 3D, tout en facilitant la découverte et la gestion des produits ?**

---

<!-- PAGE 5 : Solution proposée -->

## 3. Solution proposée : ARTFIT

Une plateforme qui propose :

- Découverte de vêtements et de collections.
- Organisation des produits par catégories.
- Sélection de styles selon les goûts et la personnalité.
- Composition et personnalisation des tenues.
- Visualisation des looks en 3D.
- Panier et processus de commande.
- Gestion des produits et des catégories par l'administration.

### Valeur ajoutée

Une expérience de shopping qui combine **mode, personnalisation et technologie 3D**, avec un catalogue clair et bien géré.

---

<!-- PAGE 6 : Vision Produit -->

## 4. Vision Produit

> Pour les personnes qui souhaitent découvrir et acheter des vêtements en ligne, **ARTFIT** est une plateforme de shopping mode qui permet de créer des tenues personnalisées et de visualiser les looks en 3D.
>
> Contrairement aux plateformes de shopping classiques, ARTFIT propose une expérience plus interactive et immersive.

### Objectif produit

Faciliter le choix des vêtements, réduire l'incertitude avant l'achat et améliorer l'expérience d'achat en ligne.

**ARTFIT — Fashion meets technology.**

---

<!-- PAGE 7 : Périmètre -->
<!-- _class: columns -->

## 5. Périmètre du projet

### In-Scope — vision cible

- Inscription et authentification.
- Consultation des vêtements.
- Recherche et filtrage des produits.
- Gestion des préférences et des styles.
- Création et personnalisation des tenues.
- Visualisation 3D.
- Panier et processus de commande.
- Gestion des produits et des catégories (admin).

### Out-of-Scope — hors périmètre initial

- Application mobile native.
- Livraison physique gérée directement par ARTFIT.
- Réalité augmentée avancée.
- Moteur 3D propriétaire.

---

<!-- PAGE 8 : Design Thinking -->

## 6. Méthodologie — Design Thinking

Nous avons commencé par comprendre le besoin avant de développer la solution.

| Étape | Objectif |
|:---|:---|
| **Empathie** | Comprendre les utilisateurs |
| **Définition** | Identifier et formuler le problème |
| **Idéation** | Proposer des solutions |
| **Prototype** | Créer une première maquette |
| **Test** | Vérifier et améliorer le prototype |

---

<!-- PAGE 9 : Empathie démarche -->

## 7. Phase d'empathie — démarche

Avant de concevoir la solution, nous avons étudié les besoins, les attentes et les difficultés potentielles des futurs utilisateurs.

### Notre démarche

- Identifier les utilisateurs cibles.
- Comprendre leurs habitudes de shopping.
- Identifier leurs frustrations.
- Déterminer leurs attentes.
- Transformer les observations en besoins fonctionnels.

---

<!-- PAGE 10 : Carte d'empathie -->
<!-- _class: columns -->

## 8. Carte d'empathie — Cliente

### Pense et ressent
Trouver des vêtements adaptés à son style, éviter les mauvais choix.

### Voit
Des plateformes avec de nombreuses références et des photos de vêtements.

### Entend
Des recommandations, des avis et des conseils sur les tendances.

### Dit et fait
Recherche, compare les styles, consulte les informations avant d'acheter.

### Difficultés — Pains
Imaginer le rendu d'une tenue · Manque de personnalisation · Incertitude avant l'achat

### Bénéfices attendus — Gains
Trouver facilement son style · Visualiser ses tenues · Expérience personnalisée

---

<!-- PAGE 11 : Empathie admin -->
<!-- _class: columns -->

## 9. Empathie — Administrateur / Gestionnaire

### Objectifs

- Ajouter des produits.
- Modifier et supprimer les informations.
- Organiser les catégories.
- Garder un catalogue cohérent et à jour.

### Difficultés

- Gestion désorganisée du catalogue.
- Produits en double, catégories incohérentes.
- Suppression par erreur.

### Besoin principal

Une interface de gestion claire et pratique, avec des opérations CRUD simples et une confirmation avant suppression.

---

<!-- PAGE 12 : Personas -->

## 10. Personas

| Persona | Profil | Objectif | Difficulté |
|:---|:---|:---|:---|
| **Douae**, 21 ans | Étudiante | Trouver des tenues adaptées à son style | Hésitation avant d'acheter en ligne |
| **Jamila**, 26 ans | Jeune active | Trouver rapidement des tenues du quotidien | Manque de temps pour composer ses tenues |
| **Layla**, 24 ans | Passionnée de mode | Explorer des styles, créer des looks originaux | Manque d'outils interactifs pour tester ses idées |
| **Gestionnaire** | Admin du catalogue | Organiser produits et catégories | Catalogue désorganisé |

*Personas représentatifs, à valider avec les utilisateurs.*

---

<!-- PAGE 13 : Définition et solution -->
<!-- _class: columns -->

## 11. Définition et solution

### Problème identifié

Les utilisateurs ont besoin d'une plateforme qui facilite la consultation, la personnalisation et l'organisation des produits.

### Solution retenue

- Un catalogue de produits organisé par catégories.
- Une interface de consultation claire et responsive.
- Un espace de gestion des produits et des catégories.
- À terme : composition de tenues et visualisation 3D.

---

<!-- PAGE 14 : User Flow client -->

## 12. User Flow — Parcours cliente

Le parcours décrit les étapes entre l'arrivée sur ARTFIT et la réalisation d'un achat.

1. Accéder à la plateforme.
2. Découvrir la page d'accueil.
3. Créer un compte ou se connecter.
4. Explorer les vêtements et les catégories.
5. Choisir un style.
6. Composer une tenue.
7. Visualiser le résultat en 3D.
8. Ajouter la tenue au panier.
9. Valider la commande.

**Objectif :** un parcours simple, cohérent et intuitif.

---

<!-- PAGE 15 : User Flow admin / schéma -->
<!-- _class: big-quote -->

## 13. User Flow — Schéma des parcours

**Cliente**

> Accueil → Catalogue → Catégories → Produit → Tenue → Visualisation 3D → Panier → Commande

**Administrateur**

> Espace Admin → Gestion des produits → CRUD Produits

> Espace Admin → Gestion des catégories → CRUD Catégories

---

<!-- PAGE 16 : 2TUP -->
<!-- _class: columns -->

## 14. Processus 2TUP

### Branche fonctionnelle

- Identification des utilisateurs.
- Analyse des besoins.
- Définition des fonctionnalités.
- Parcours utilisateurs.
- Diagrammes fonctionnels.

### Branche technique

- Choix des technologies.
- Conception de la base de données.
- Organisation du code.
- Architecture 3-tiers.
- Principe DAO.

> Les deux branches convergent vers la conception et la réalisation.

---

<!-- PAGE 17 : Cas d'utilisation + classes -->
<!-- _class: columns -->

## 15. Conception — Cas d'utilisation et classes

### Cas d'utilisation

- **Cliente :** consulter les produits et les catégories.
- **Administrateur :** ajouter / modifier / supprimer un produit.
- **Administrateur :** ajouter / modifier / supprimer une catégorie.

### Diagramme de classes

- **Produit :** `id`, `nom`, `description`, `prix`, `image`
- **Catégorie :** `id`, `nom`, `description`
- **Relation :** une Catégorie organise 0 à plusieurs Produits (`1 → 0..*`)

> Diagrammes détaillés : `docs/conception/`.

---

<!-- PAGE 18 : UI Kit -->

## 16. UI Kit & Identité visuelle

ARTFIT adopte une identité moderne, élégante et technologique.

### Palette de couleurs

| Couleur | Hex |
|:---|:---|
| Noir | `#050507` |
| Rose | `#EC4899` |
| Rose lumineux | `#FF4FD8` |
| Violet foncé | `#1A1028` |
| Or | `#D4AF37` |
| Blanc | `#FFFFFF` |

### Principes graphiques

Interface moderne et responsive · Typographie claire · Composants cohérents · Contrastes visuels · Effets subtils · Mise en valeur des vêtements et des rendus 3D

---

<!-- PAGE 19 : Maquette accueil -->

## 17. Maquette de la page d'accueil

La maquette représente la première expérience de l'utilisatrice sur ARTFIT.

### Sections principales

1. **Header :** logo, navigation et authentification.
2. **Hero Section :** présentation d'ARTFIT et appel à l'action.
3. **Collections :** découverte des vêtements.
4. **Styles :** exploration des univers de mode.
5. **Expérience 3D :** présentation de la personnalisation.
6. **Produits populaires :** sélection de vêtements.
7. **Footer :** informations et liens utiles.

**Livrable :** une maquette responsive de la page d'accueil.
*Insérer ici les captures réelles de la maquette.*

---

<!-- PAGE 20 : Scrum -->

## 18. Organisation du projet — Scrum

### Les rôles

- **Product Owner :** définit les besoins et priorise les fonctionnalités.
- **Scrum Master :** facilite l'organisation et le respect de Scrum.
- **Development Team :** analyse, conçoit, développe et teste la plateforme.

### Les événements

Sprint Planning · Daily Scrum · Sprint Review · Sprint Retrospective

### Les artefacts

Product Backlog · Sprint Backlog · Incrément

---

<!-- PAGE 21 : Architecture technique -->

## 19. Architecture technique — 3-Tier + DAO

ARTFIT adopte une architecture en trois couches, avec une séparation stricte des responsabilités.

| Couche | Responsabilité |
|:---|:---|
| **Presentation Layer** | Interface utilisateur, affichage et interactions |
| **Business Logic Layer** | Règles métier, services, gestion des fonctionnalités |
| **Data Access Layer (DAO)** | Accès aux données, communication avec la base, opérations CRUD |

> Utilisateur ↔ Présentation ↔ Logique métier ↔ DAO ↔ Base de données

**Principe :** chaque couche possède une responsabilité distincte et communique à travers la couche appropriée.

---

<!-- PAGE 22 : Environnement technique -->

## 20. Préparation de l'environnement technique

### Initialisation du projet

- Initialisation du dépôt Git et organisation de l'espace de travail.
- Préparation de la structure documentaire (`docs/`, `scrum/`, `sprints/`).
- Installation et configuration de l'environnement **Laravel**.
- Configuration de **MySQL**.
- Création d'une première route `/hello`.
- Création d'un premier contrôleur et d'une vue **Blade**.
- Configuration et exécution d'un test **PHPUnit**.

### Vérification

Le test automatique permet de vérifier que la route `/hello` fonctionne correctement.

---

<!-- PAGE 23 : Product Backlog -->

## 21. Product Backlog initial

| ID | User Story | Priorité |
|:---|:---|:---|
| US01 | Créer un compte | Must |
| US02 | Se connecter | Must |
| US03 | Consulter les vêtements | Must |
| US04 | Rechercher et filtrer | Must |
| US05 | Personnaliser son style | Should |
| US06 | Visualiser une tenue en 3D | Must |
| US07 | Gérer son panier | Must |
| US08 | Passer une commande | Must |
| US09 | Gérer les produits | Should |

*Priorisation initiale selon la méthode MoSCoW. Détail : `scrum/product-backlog.md`.*

---

<!-- PAGE 24 : Planification des sprints -->

## 22. Planification des sprints

| Sprint | Objectif principal |
|:---|:---|
| **Sprint 0** | Cadrage, conception, UI Kit, maquette, préparation technique |
| **Sprint 1** | Fondations, base de données, authentification — réalisation : CRUD produits |
| **Sprint 2** | Catalogue, recherche, filtres, styles — réalisation : CRUD catégories |
| **Sprint 3** | Composition de tenues, visualisation 3D, panier, commandes — réalisation : architecture DAO / 3-tiers |
| **Sprint 4** | Administration, tests, optimisation responsive, validation finale |

---

<!-- PAGE 25 : Sprint 0 -->

## 23. Sprint 0 — Cadrage initial & conception

### Objectif : préparer le projet

- Vision produit et analyse des besoins.
- Carte d'empathie, personas et User Flow.
- UI Kit et maquette responsive de la page d'accueil.
- Product Backlog initial.
- Dépôt Git et structure documentaire initialisés.
- Environnement Laravel / MySQL préparé, première route `/hello` testée.

> **Résultat :** une base solide pour construire ARTFIT.

---

<!-- PAGE 26 : Sprint Review 0 -->
<!-- _class: columns -->

## 24. Sprint Review 0

### Points à valider

- Cohérence de la vision produit.
- Pertinence des besoins identifiés.
- Validation des personas.
- Validation du parcours utilisateur.
- Cohérence de la maquette et de l'UI Kit.
- Préparation technique.

### Résultat attendu

Valider les fondations du projet et obtenir les retours nécessaires avant le Sprint 1.

*Procès-verbal détaillé : `sprints/pv-review-0.md`.*

---

<!-- PAGE 27 : Rétrospective 0 -->
<!-- _class: columns -->

## 25. Sprint Retrospective 0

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

Mieux estimer les tâches · Améliorer la communication · Vérifier régulièrement les livrables · Prioriser les fonctionnalités essentielles

---

<!-- PAGE 28 : Sprint 1 -->

## 26. Sprint 1 — Gestion des produits

### Objectif : réaliser le CRUD des produits

Travail réalisé :

- Ajout d'un produit (Create).
- Affichage des produits sur la plateforme (Read).
- Modification des produits (Update).
- Suppression des produits (Delete).
- Préparation du diagramme de cas d'utilisation.

> **Résultat :** les produits peuvent être gérés et affichés sur la plateforme.
> *Insérer ici les captures réelles du CRUD produits.*

---

<!-- PAGE 29 : Sprint 2 -->

## 27. Sprint 2 — Gestion des catégories

### Objectif : organiser les produits

Travail réalisé :

- Ajout d'une catégorie (Create).
- Affichage des catégories (Read).
- Modification des catégories (Update).
- Suppression des catégories (Delete).
- Répartition des responsabilités entre les membres.
- Organisation des fichiers du projet.

> **Résultat :** les catégories permettent de mieux organiser le catalogue.
> *Insérer ici les captures réelles du CRUD catégories.*

---

<!-- PAGE 30 : Sprint 3 -->

## 28. Sprint 3 — Architecture et organisation

### Objectif : améliorer la structure du projet

Travail réalisé :

- Organisation du code avec l'architecture 3-tiers.
- Mise en place du DAO.
- Séparation des responsabilités.
- Organisation des échanges entre les différentes couches.

> Présentation → Logique métier → Accès aux données (DAO) → Base de données

**Résultat :** un code mieux organisé et plus facile à maintenir.

---

<!-- PAGE 31 : Interfaces + responsabilités -->
<!-- _class: columns -->

## 29. Interfaces et travail en équipe

### Interfaces réalisées

- Page d'accueil.
- Catalogue des produits.
- Catégories.
- Détail d'un produit.
- Gestion des produits.
- Gestion des catégories.

*Insérer ici les captures réelles des interfaces.*

### Répartition des responsabilités

- Tâches définies pendant le Sprint Planning.
- Fichiers organisés selon les responsabilités.
- Travail intégré et vérifié en équipe, avec Git et GitHub.

> **Objectif :** éviter les conflits et faciliter la collaboration.

---

<!-- PAGE 32 : Bilan -->

## 30. Bilan du projet

| Sprint | Apport principal |
|:---|:---|
| Sprint 0 | Cadrage, compréhension du besoin, conception, préparation technique |
| Sprint 1 | Gestion des produits |
| Sprint 2 | Gestion des catégories |
| Sprint 3 | Organisation de l'architecture |

### Compétences mobilisées

Analyse des besoins · Design Thinking · Scrum · 2TUP · Conception d'interfaces · Développement CRUD · Laravel / MySQL · Architecture 3-tiers · Principe DAO · Travail en équipe

---

<!-- PAGE 33 : Perspectives -->

## 31. Perspectives d'évolution

La vision ARTFIT se construit progressivement. Prochaines étapes :

- **Sprint 4 :** administration, tests, optimisation responsive, validation finale.
- Authentification et gestion des utilisateurs.
- Recherche, filtres et préférences de styles.
- Composition de tenues et **visualisation 3D**.
- Panier et processus de commande.

> De la conception à l'expérience 3D : chaque sprint rapproche ARTFIT de sa vision.

---

<!-- PAGE 34 : Conclusion -->
<!-- _class: lead -->

## 32. Conclusion

ARTFIT est passé de l'idée à une plateforme structurée.

- Comprendre les besoins.
- Concevoir la solution.
- Développer les fonctionnalités, sprint par sprint.
- Organiser le code avec l'architecture 3-tiers et le DAO.
- Travailler en équipe avec Scrum.

### Merci pour votre attention !

**ARTFIT — Redéfinir l'expérience du shopping en ligne.**
**ARTFIT — Fashion meets technology.**
