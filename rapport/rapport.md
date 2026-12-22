# Rapport de Projet — ARTFIT

> **Projet :** Plateforme de mode ARTFIT  
> **Présenté par :** Oumaima Mahfoud  
> **Encadré par :** ESSARRAJ Fouad  
> **Établissement :** SoliCode Tanger — OFPPT  
> **Date de génération :** À compléter

---

# Remerciements

Nous tenons à remercier notre formateur, ESSARRAJ Fouad, pour son accompagnement, ses conseils et son suivi tout au long de la réalisation du projet ARTFIT.

Nous remercions également SoliCode Tanger et l'ensemble des personnes qui ont contribué à notre apprentissage et à l'avancement de ce projet.

Enfin, nous remercions les membres de l'équipe pour leur collaboration, leur engagement et le travail réalisé pendant les différents sprints.

---

# Table des matières

1. Introduction
2. Contexte du projet
3. Cahier des charges
4. Méthodologie de travail
5. Méthode Scrum
6. Processus 2TUP
7. Design Thinking
8. Planification du projet
9. Branche fonctionnelle
10. Carte d'empathie
11. Définition du problème
12. Idéation
13. User Flow
14. Diagramme de cas d'utilisation
15. Branche technique
16. Stack technologique
17. Architecture du système
18. Prototype et fonctionnalités
19. Conception
20. Diagramme de classes
21. Maquettes
22. Réalisation
23. Interfaces
24. Organisation et collaboration de l'équipe
25. Bilan du projet
26. Conclusion générale

---

# 1. Introduction

Dans le cadre de notre formation en développement web, nous avons réalisé le projet ARTFIT.

Ce projet consiste à concevoir et développer une plateforme de mode en ligne permettant de présenter des produits et de faciliter leur organisation.

Ce travail nous a permis de mettre en pratique nos connaissances en analyse, conception, développement et gestion de projet.

Pour organiser notre travail, nous avons utilisé la méthode Scrum et une démarche de Design Thinking.

Le projet a été réalisé progressivement à travers plusieurs sprints, depuis la compréhension du besoin jusqu'à l'organisation technique de l'application.

---

# 2. Contexte du projet

## 2.1 Présentation d'ARTFIT

ARTFIT est une plateforme de mode en ligne spécialisée dans la présentation de vêtements et de produits liés à la mode.

Elle a pour objectif de proposer une expérience moderne, claire et accessible aux utilisateurs.

La plateforme permet notamment de consulter les produits et de les organiser par catégories.

## 2.2 Objectifs du projet

Les principaux objectifs sont :

- Créer une plateforme de mode moderne.
- Présenter les produits de manière claire.
- Organiser les produits par catégories.
- Faciliter la gestion des produits.
- Faciliter la maintenance et l'évolution de l'application.
- Proposer une interface responsive.

## 2.3 Problématique

Comment concevoir une plateforme de mode qui facilite la découverte des produits et permet une gestion organisée du catalogue ?

## 2.4 Solution proposée

Nous proposons ARTFIT, une plateforme qui centralise la présentation des produits et leur gestion.

Elle repose sur une interface organisée et une structure technique permettant de faire évoluer progressivement les fonctionnalités.

---

# 3. Cahier des charges

## 3.1 Besoins fonctionnels

Les besoins fonctionnels décrivent les actions que les utilisateurs peuvent réaliser.

### Gestion des produits

- Ajouter un produit.
- Afficher les produits.
- Modifier un produit.
- Supprimer un produit.
- Consulter les informations d'un produit.

### Gestion des catégories

- Ajouter une catégorie.
- Afficher les catégories.
- Modifier une catégorie.
- Supprimer une catégorie.
- Organiser les produits par catégories.

### Consultation

- Accéder à la plateforme.
- Découvrir les produits.
- Consulter les informations disponibles.
- Explorer les catégories.

## 3.2 Besoins non fonctionnels

La plateforme doit respecter plusieurs critères :

- **Ergonomie :** interface simple et compréhensible.
- **Responsive Design :** adaptation aux différentes tailles d'écran.
- **Performance :** affichage rapide des informations.
- **Maintenabilité :** code organisé et facile à modifier.
- **Évolutivité :** possibilité d'ajouter de nouvelles fonctionnalités.

---

# 4. Méthodologie de travail

Pour réaliser ARTFIT, nous avons utilisé deux approches complémentaires :

- **Design Thinking :** comprendre les utilisateurs et définir une solution adaptée.
- **Scrum :** organiser le travail et développer le projet progressivement.

Le Design Thinking nous a aidés pendant la phase de conception. Scrum nous a permis de répartir le travail et de suivre son avancement.

---

# 5. Méthode Scrum

## 5.1 Définition

Scrum est une méthode agile qui permet de gérer un projet en plusieurs périodes de travail appelées sprints.

Chaque sprint possède un objectif précis et permet de produire un résultat progressivement.

Cette méthode favorise la collaboration, la communication et l'amélioration continue.

![Méthodologie Scrum](assets/scrum.png)

## 5.2 Les rôles Scrum

- **Product Owner :** définit les besoins et les priorités du produit.
- **Scrum Master :** facilite l'application de Scrum et aide à résoudre les blocages.
- **Équipe de développement :** analyse, conçoit, développe et teste les fonctionnalités.

## 5.3 Les événements Scrum

- **Sprint Planning :** planifier le travail du sprint.
- **Daily Scrum :** suivre l'avancement et identifier les blocages.
- **Sprint Review :** présenter le travail réalisé.
- **Sprint Retrospective :** identifier les améliorations possibles.

## 5.4 Les éléments Scrum

- **Product Backlog :** liste des besoins et fonctionnalités.
- **Sprint Backlog :** tâches sélectionnées pour le sprint.
- **Incrément :** résultat produit à la fin du sprint.

## 5.5 Organisation d'ARTFIT en sprints

Le projet a été organisé en quatre sprints.

| Sprint | Objectif principal |
|---|---|
| Sprint 0 | Analyse, empathie et maquette |
| Sprint 1 | CRUD des produits |
| Sprint 2 | CRUD des catégories |
| Sprint 3 | Architecture DAO et 3-tiers |

### Sprint 0 — Analyse et conception

**Objectif :** comprendre le besoin et préparer le projet.

**Travaux réalisés :**

- Analyse du contexte.
- Identification des utilisateurs.
- Phase d'empathie.
- Définition du problème.
- Proposition d'une solution.
- Création de la première maquette.

**Résultat :** une première vision de la plateforme et de son interface.

### Sprint 1 — Gestion des produits

**Objectif :** développer la gestion des produits.

**Travaux réalisés :**

- Création du CRUD des produits.
- Ajout d'un produit.
- Affichage des produits sur la plateforme.
- Modification d'un produit.
- Suppression d'un produit.
- Préparation du diagramme de cas d'utilisation.

**Résultat :** les opérations principales de gestion des produits sont mises en place et les produits peuvent être affichés sur la plateforme.

### Sprint 2 — Gestion des catégories

**Objectif :** organiser les produits avec des catégories.

**Travaux réalisés :**

- Création du CRUD des catégories.
- Ajout d'une catégorie.
- Affichage des catégories.
- Modification d'une catégorie.
- Suppression d'une catégorie.
- Répartition des responsabilités entre les membres.
- Organisation des fichiers du projet.

**Résultat :** mise en place de la gestion des catégories et amélioration de l'organisation du projet.

### Sprint 3 — Architecture et organisation technique

**Objectif :** améliorer la structure du code.

**Travaux réalisés :**

- Étude de l'architecture 3-tiers.
- Organisation de la couche d'accès aux données.
- Mise en place du principe DAO.
- Séparation des responsabilités.
- Organisation du travail technique entre les membres.

**Résultat :** une structure technique mieux organisée, avec une séparation claire des responsabilités.

---

# 6. Processus 2TUP

## 6.1 Définition

2TUP signifie *Two Tracks Unified Process*.

Cette méthode repose sur deux branches qui permettent d'étudier un projet sous deux angles :

- **Branche fonctionnelle :** analyse des besoins et des fonctionnalités.
- **Branche technique :** étude de l'architecture et des solutions techniques.

Les deux branches se rejoignent pendant la conception et la réalisation.

## 6.2 Application au projet ARTFIT

### Branche fonctionnelle

Elle concerne :

- L'identification des utilisateurs.
- L'analyse des besoins.
- La définition des fonctionnalités.
- Les parcours utilisateurs.
- Les diagrammes fonctionnels.

### Branche technique

Elle concerne :

- Le choix des technologies.
- La conception de la base de données.
- L'organisation du code.
- L'architecture 3-tiers.
- Le principe DAO.

### Convergence

Les deux branches se rejoignent pour réaliser les fonctionnalités de la plateforme ARTFIT.

## 6.3 Schéma du processus 2TUP

![Processus 2TUP](assets/images.jpg)

*Figure : Processus 2TUP appliqué au projet ARTFIT.*

---

# 7. Design Thinking

## 7.1 Définition

Le Design Thinking est une approche de résolution de problèmes centrée sur l'utilisateur.

Il permet de comprendre les besoins, de définir un problème et de proposer une solution adaptée.

![Design Thinking](assets/design_thinking.jpg)

## 7.2 Les étapes du Design Thinking

1. **Empathie :** comprendre les utilisateurs.
2. **Définition :** identifier et formuler le problème.
3. **Idéation :** proposer plusieurs solutions.
4. **Prototype :** créer une première représentation de la solution.
5. **Test :** vérifier le prototype et identifier les améliorations.

## 7.3 Phase d'empathie

La phase d'empathie consiste à comprendre les utilisateurs de la plateforme.

### Utilisateur 1 : Client

Ses objectifs :

- Découvrir les vêtements.
- Consulter les produits.
- Explorer les catégories.
- Trouver facilement les informations.

### Utilisateur 2 : Gestionnaire

Ses objectifs :

- Ajouter des produits.
- Modifier les informations.
- Supprimer les produits.
- Organiser les catégories.

### Besoins principaux

- Une interface claire.
- Une navigation simple.
- Des produits bien présentés.
- Une gestion facile du catalogue.

> Remarque : ces éléments présentent les profils et besoins fonctionnels retenus pour la conception. Ils ne doivent pas être présentés comme des résultats d'entretiens si aucune enquête n'a été réalisée.

## 7.4 Définition du problème

Après l'analyse des utilisateurs et du contexte, nous avons formulé la problématique suivante :

**Comment créer une plateforme de mode simple et moderne qui facilite la consultation et la gestion des produits ?**

## 7.5 Idéation

Pendant cette étape, nous avons réfléchi aux fonctionnalités et à l'organisation de la plateforme.

Les idées principales retenues :

- Une page d'accueil moderne.
- Un catalogue de produits.
- Une organisation par catégories.
- Une interface de gestion des produits.
- Une interface de gestion des catégories.

## 7.6 Prototype

Le prototype représente une première version visuelle de la plateforme.

Il permet de préparer :

- La structure des pages.
- La navigation.
- L'organisation des produits.
- L'identité visuelle.
- Les principaux composants de l'interface.

## 7.7 Test

Le prototype peut être présenté et vérifié pour identifier les problèmes d'ergonomie et améliorer l'interface avant ou pendant le développement.

---

# 8. Planification du projet

## 8.1 Organisation générale

Le projet a été divisé en quatre sprints pour faciliter la réalisation et le suivi des tâches.

| Étape | Travail principal | Livrable |
|---|---|---|
| Sprint 0 | Analyse et conception | Maquette et besoins |
| Sprint 1 | Gestion des produits | CRUD produits |
| Sprint 2 | Gestion des catégories | CRUD catégories |
| Sprint 3 | Architecture technique | DAO et 3-tiers |

## 8.2 Répartition du travail

Le travail a été réparti entre les membres de l'équipe selon les responsabilités définies pour chaque sprint.

Cette organisation permet :

- De clarifier les tâches.
- De limiter les conflits dans les fichiers.
- De faciliter la collaboration.
- De suivre l'avancement.
- De vérifier les résultats.

Les responsabilités détaillées peuvent être présentées dans un tableau avec le nom de chaque membre et les tâches réellement prises en charge.

---

# 9. Branche fonctionnelle

La branche fonctionnelle présente les besoins des utilisateurs et les fonctionnalités de la plateforme.

Elle permet de comprendre ce que le système doit réaliser avant de détailler sa conception technique.

## 9.1 Acteurs du système

### Client

Le client utilise la plateforme pour découvrir et consulter les produits.

### Administrateur / Gestionnaire

Le gestionnaire utilise l'espace de gestion pour organiser les produits et les catégories.

## 9.2 Fonctionnalités principales

- Consulter les produits.
- Consulter les catégories.
- Ajouter un produit.
- Modifier un produit.
- Supprimer un produit.
- Ajouter une catégorie.
- Modifier une catégorie.
- Supprimer une catégorie.

---

# 10. Carte d'empathie

La carte d'empathie permet de mieux comprendre le point de vue de l'utilisateur.

## 10.1 Carte d'empathie — Client

| Élément | Description |
|---|---|
| Pense et ressent | Veut trouver facilement un vêtement adapté à son style. |
| Voit | Des produits, des images et des catégories. |
| Entend | Des conseils et des recommandations sur la mode. |
| Dit et fait | Explore les produits et consulte leurs informations. |
| Difficultés | Peut rencontrer une navigation peu claire. |
| Besoins | Une présentation simple et une recherche facile des produits. |

## 10.2 Carte d'empathie — Gestionnaire

| Élément | Description |
|---|---|
| Élément | Description |
| Pense et ressent | Veut organiser facilement le catalogue. |
| Voit | Les produits et les catégories. |
| Dit et fait | Ajoute, modifie et supprime les informations. |
| Difficultés | Une gestion désorganisée peut compliquer le travail. |
| Besoins | Une interface de gestion claire et pratique. |

---

# 11. Définition du problème

L'analyse fonctionnelle permet de retenir le besoin principal suivant :

Les utilisateurs ont besoin d'une plateforme qui présente les produits de manière claire et facilite leur organisation.

### Question de conception

**Comment proposer une expérience de consultation simple tout en facilitant la gestion du catalogue ?**

La solution retenue est une plateforme organisée autour des produits et des catégories.

---

# 12. Idéation

Pendant la phase d'idéation, nous avons identifié les fonctionnalités essentielles de la plateforme.

### Idées retenues

- Créer une page d'accueil.
- Présenter les produits.
- Organiser les produits par catégories.
- Mettre en place un espace de gestion.
- Faciliter les opérations CRUD.
- Utiliser une interface moderne et responsive.

Ces idées ont servi de base à la conception et à la planification des sprints.

---

# 13. User Flow — Parcours utilisateur

Le User Flow représente les étapes suivies par un utilisateur pour réaliser une action sur la plateforme.

## 13.1 Parcours du client

Le client accède à la plateforme pour découvrir les produits.

```mermaid
flowchart TD
    A[Accueil] --> B[Consulter le catalogue]
    B --> C[Explorer les catégories]
    C --> D[Choisir un produit]
    D --> E[Consulter les informations]
```

## 13.2 Parcours du gestionnaire

Le gestionnaire accède à l'espace de gestion pour organiser le catalogue.

```mermaid
flowchart TD
    A[Espace de gestion] --> B{Choisir une gestion}
    B --> C[Gestion des produits]
    B --> D[Gestion des catégories]
    C --> E[Ajouter / Modifier / Supprimer]
    D --> F[Ajouter / Modifier / Supprimer]
```

Ces parcours présentent les fonctionnalités étudiées dans le projet. Ils doivent être ajustés si les écrans ou les accès réellement développés sont différents.

---

# 14. Diagramme de cas d'utilisation

Le diagramme de cas d'utilisation représente les acteurs et les principales actions disponibles dans ARTFIT.

## 14.1 Acteurs

- **Client :** consulte les produits et les catégories.
- **Administrateur :** gère les produits et les catégories.

## 14.2 Diagramme

```mermaid
flowchart LR
    Client[Client]
    Admin[Administrateur]

    subgraph ARTFIT
        UC1([Consulter les produits])
        UC2([Consulter les catégories])
        UC3([Ajouter un produit])
        UC4([Modifier un produit])
        UC5([Supprimer un produit])
        UC6([Ajouter une catégorie])
        UC7([Modifier une catégorie])
        UC8([Supprimer une catégorie])
    end

    Client --> UC1
    Client --> UC2

    Admin --> UC3
    Admin --> UC4
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
```

---

# 15. Branche technique

La branche technique présente les choix techniques et l'organisation du système.

Elle permet de définir comment les fonctionnalités seront développées et comment les différentes parties de l'application vont communiquer.

## 15.1 Objectifs

- Choisir une organisation technique adaptée.
- Séparer les responsabilités.
- Organiser l'accès aux données.
- Faciliter la maintenance.
- Préparer l'évolution du projet.

---

# 16. Stack technologique

Les technologies utilisées doivent être présentées selon les outils réellement présents dans le dépôt ARTFIT.

| Domaine | Technologie |
|---|---|
| Frontend | À compléter |
| Backend | À compléter |
| Base de données | À compléter |
| Architecture | 3-tiers |
| Accès aux données | DAO |
| Versionnement | Git et GitHub |
| Conception | Figma et diagrammes |

> **Important :** compléter les technologies exactes et leurs versions à partir du projet développé. Ne pas reprendre automatiquement la stack Laravel d'un autre projet.

---

# 17. Architecture du système

## 17.1 Architecture 3-tiers

L'architecture 3-tiers divise l'application en trois couches principales.

### 1. Couche Présentation

Elle représente l'interface utilisée par le client ou le gestionnaire.

Ses responsabilités :

- Afficher les informations.
- Recevoir les actions.
- Envoyer les requêtes.
- Présenter les résultats.

### 2. Couche Logique métier

Elle contient les traitements et les règles de l'application.

Ses responsabilités :

- Traiter les demandes.
- Vérifier les opérations.
- Appliquer les règles métier.
- Communiquer avec la couche d'accès aux données.

### 3. Couche Accès aux données

Elle gère la communication avec la base de données.

Ses responsabilités :

- Lire les données.
- Ajouter les données.
- Modifier les données.
- Supprimer les données.

### Schéma de l'architecture

```mermaid
flowchart TB
    U[Utilisateur]
    P[Couche Présentation]
    L[Couche Logique métier]
    D[Couche Accès aux données]
    DB[(Base de données)]

    U <--> P
    P <--> L
    L <--> D
    D <--> DB
```

## 17.2 Principe DAO

DAO signifie *Data Access Object*.

C'est un principe qui permet de séparer les opérations d'accès aux données de la logique métier.

Le DAO centralise les opérations nécessaires pour communiquer avec la base de données.

### Exemple de responsabilités

- Récupérer un produit.
- Afficher la liste des produits.
- Ajouter un produit.
- Modifier un produit.
- Supprimer un produit.

Le principe DAO facilite la maintenance et évite de mélanger l'accès aux données avec les autres traitements.

---

# 18. Prototype et fonctionnalités

Le prototype représente la solution préparée avant ou pendant le développement.

## 18.1 Gestion des produits

La gestion des produits repose sur quatre opérations :

| Opération | Description |
|---|---|
| Create | Ajouter un produit |
| Read | Afficher les produits |
| Update | Modifier un produit |
| Delete | Supprimer un produit |

## 18.2 Gestion des catégories

La gestion des catégories repose également sur quatre opérations :

| Opération | Description |
|---|---|
| Create | Ajouter une catégorie |
| Read | Afficher les catégories |
| Update | Modifier une catégorie |
| Delete | Supprimer une catégorie |

## 18.3 Organisation des données

Les produits et les catégories sont deux éléments importants du catalogue.

La structure de la base de données doit permettre d'organiser les informations et les relations entre les entités selon le modèle validé du projet.

---

# 19. Conception

La conception permet de préparer la structure de l'application avant la réalisation.

Elle comprend :

- La conception des interfaces.
- La définition des fonctionnalités.
- L'organisation des données.
- La séparation des responsabilités.
- La préparation de l'architecture technique.

---

# 20. Diagramme de classes

Le diagramme de classes représente les principales entités du système et leurs relations.

Pour ARTFIT, les entités principales étudiées sont le produit et la catégorie.

```mermaid
classDiagram
    class Produit {
        +id
        +nom
        +description
        +prix
        +image
        +ajouter()
        +modifier()
        +supprimer()
    }

    class Categorie {
        +id
        +nom
        +description
        +ajouter()
        +modifier()
        +supprimer()
    }

    Categorie "1" --> "0..*" Produit : organise
```

> **Remarque :** ce diagramme est une représentation fonctionnelle de base. Il doit être ajusté selon les attributs, les relations et les classes réellement présents dans le code et le modèle de données.

---

# 21. Maquettes

Les maquettes ont permis de préparer l'organisation visuelle de la plateforme.

Elles représentent les principales interfaces avant leur réalisation.

### Interfaces étudiées

- Page d'accueil.
- Catalogue des produits.
- Affichage des catégories.
- Détails d'un produit.
- Interface de gestion des produits.
- Interface de gestion des catégories.

Les maquettes permettent de vérifier la navigation, la disposition des éléments et la cohérence visuelle.

*Insérer ici les captures réelles des maquettes Figma.*

---

# 22. Réalisation

La réalisation correspond à la phase de développement des fonctionnalités définies pendant la conception.

Le développement a été organisé progressivement selon les objectifs de chaque sprint.

## 22.1 Réalisation du Sprint 1

Nous avons travaillé sur la gestion des produits.

Les opérations CRUD permettent d'ajouter, d'afficher, de modifier et de supprimer les produits.

*Insérer les captures réelles du CRUD produits et de son affichage sur la plateforme.*

## 22.2 Réalisation du Sprint 2

Nous avons développé la gestion des catégories.

Cette étape a permis d'organiser le catalogue et de mieux structurer les informations.

*Insérer les captures réelles du CRUD catégories.*

## 22.3 Réalisation du Sprint 3

Nous avons travaillé sur la structure technique du projet.

L'objectif était de séparer les responsabilités et de préparer une organisation basée sur l'architecture 3-tiers et le principe DAO.

*Insérer le schéma final de l'architecture et les éléments de code représentatifs.*

---

# 23. Interfaces

Les interfaces constituent la partie visible de la plateforme.

Elles doivent proposer une expérience simple et cohérente avec l'identité visuelle d'ARTFIT.

### Principales interfaces

- **Page d'accueil :** présente l'identité de la plateforme et facilite la navigation.
- **Catalogue :** permet de découvrir les produits.
- **Catégories :** facilite l'organisation et la consultation des produits.
- **Gestion des produits :** permet d'effectuer les opérations CRUD.
- **Gestion des catégories :** permet de gérer les catégories du catalogue.

*Ajouter les captures d'écran réelles des interfaces développées.*

---

# 24. Organisation et collaboration de l'équipe

Le travail en équipe a été organisé selon les objectifs des différents sprints.

La répartition des responsabilités a permis de mieux organiser le développement.

### Principes de collaboration

- Définir les tâches avant le développement.
- Répartir les responsabilités.
- Organiser les fichiers.
- Utiliser Git pour gérer les modifications.
- Intégrer et vérifier le travail.
- Suivre l'avancement du projet.

Cette organisation facilite la collaboration et réduit les conflits pendant le développement.

---

# 25. Bilan du projet

La réalisation d'ARTFIT nous a permis de progresser à travers plusieurs étapes.

| Sprint | Apport principal |
|---|---|
| Sprint 0 | Compréhension du besoin et conception |
| Sprint 1 | Gestion des produits |
| Sprint 2 | Gestion des catégories |
| Sprint 3 | Organisation de l'architecture |

## 25.1 Compétences mobilisées

- Analyse des besoins.
- Design Thinking.
- Méthode Scrum.
- Conception des interfaces.
- Développement des fonctionnalités CRUD.
- Organisation du code.
- Architecture 3-tiers.
- Principe DAO.
- Travail en équipe.

---

# 26. Conclusion générale

Le projet ARTFIT nous a permis de mettre en pratique les différentes étapes de réalisation d'un projet informatique.

Nous avons commencé par comprendre le besoin et identifier les utilisateurs. Ensuite, nous avons préparé les maquettes et organisé le développement avec la méthode Scrum.

Les différents sprints nous ont permis de réaliser progressivement la gestion des produits, la gestion des catégories et l'organisation technique du projet.

Ce travail nous a également permis de développer nos compétences en conception, développement, architecture logicielle et collaboration.

ARTFIT constitue ainsi une expérience pratique qui nous a permis de transformer une idée en une solution numérique structurée.

---

# Merci pour votre attention !

**ARTFIT — Fashion meets technology.**