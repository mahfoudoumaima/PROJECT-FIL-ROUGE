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

## Plateforme de mode en ligne

### Présentation du projet et des étapes de réalisation

**Présenté par :** Oumaima Mahfoud  
**Encadré par :** ESSARRAJ Fouad

---

<!-- PAGE 2 : Présentation du projet -->

## 1. Présentation du projet

**ARTFIT** est une plateforme de mode en ligne.

Elle permet de découvrir des vêtements et de consulter leurs informations.

### Notre objectif

Créer une plateforme :

- Moderne et responsive.
- Simple à utiliser.
- Facile à gérer.
- Organisée par catégories.

---

<!-- PAGE 3 : Problématique -->
<!-- _class: big-quote -->

## 2. Problématique

La découverte et la gestion des produits de mode peuvent être difficiles lorsque les informations sont mal organisées.

### Notre question

> Comment créer une plateforme moderne qui facilite la découverte des produits et leur gestion ?

### Notre solution

Une plateforme centralisée avec une interface claire et une gestion organisée des produits.

---

<!-- PAGE 4 : Design Thinking -->

## 3. Méthodologie — Design Thinking

Nous avons commencé par comprendre le besoin avant de développer la solution.

| Étape | Objectif |
|:---|:---|
| **Empathie** | Comprendre les utilisateurs |
| **Définition** | Identifier le problème |
| **Idéation** | Proposer une solution |
| **Prototype** | Créer une première maquette |
| **Préparation** | Organiser le développement |

---

<!-- PAGE 5 : Empathie -->
<!-- _class: columns -->

## 4. Phase d'empathie

### Client

- Découvrir les vêtements.
- Consulter les produits.
- Trouver facilement les informations.

### Administrateur

- Ajouter des produits.
- Organiser les catégories.
- Gérer le contenu de la plateforme.

### Besoin principal

Une plateforme simple, claire et facile à utiliser.

---

<!-- PAGE 6 : Définition et solution -->
<!-- _class: columns -->

## 5. Définition et solution

### Problème identifié

Les utilisateurs ont besoin d'une plateforme qui facilite la consultation et l'organisation des produits.

### Solution proposée

- Un catalogue de produits.
- Des catégories pour organiser les produits.
- Une interface de consultation.
- Un espace de gestion des contenus.

---

<!-- PAGE 7 : Prototype -->
<!-- _class: columns -->

## 6. Première maquette — Prototype

La maquette nous a permis de préparer l'apparence et l'organisation de la plateforme.

### Éléments prévus

- Header et navigation.
- Page d'accueil.
- Catalogue des produits.
- Catégories.
- Footer.

> Objectif : visualiser l'interface avant le développement.

---

<!-- PAGE 8 : Scrum -->

## 7. Méthodologie Scrum

Nous avons organisé le développement avec la méthode **Scrum**.

| Élément | Rôle |
|:---|:---|
| **Product Backlog** | Liste des fonctionnalités |
| **Sprint Planning** | Planification du travail |
| **Sprint** | Période de développement |
| **Daily Scrum** | Suivi de l'avancement |
| **Sprint Review** | Présentation du résultat |
| **Sprint Retrospective** | Amélioration du travail |

Chaque sprint permet de réaliser une partie du projet.

---

<!-- PAGE 9 : Parcours utilisateur -->
<!-- _class: columns -->

## 8. User Flow — Parcours utilisateur

### Parcours du client

1. Accéder à la plateforme.
2. Découvrir la page d'accueil.
3. Consulter les produits.
4. Explorer les catégories.
5. Consulter les informations d'un produit.

### Parcours de l'administrateur

1. Accéder à l'espace de gestion.
2. Ouvrir la gestion des produits.
3. Ajouter ou modifier un produit.
4. Gérer les catégories.
5. Organiser le catalogue.

---

<!-- PAGE 10 : Schéma des parcours -->
<!-- _class: big-quote -->

## 9. User Flow — Schéma

### Parcours principal

**Client**

> Accueil → Catalogue → Catégories → Produit → Informations du produit

**Administrateur**

> Espace Admin → Gestion des produits → CRUD Produits

> Espace Admin → Gestion des catégories → CRUD Catégories

---

<!-- PAGE 11 : Sprints -->

## 10. Répartition du projet en sprints

Nous avons divisé le travail en quatre étapes.

| Sprint | Objectif principal |
|:---|:---|
| **Sprint 0** | Analyse et conception |
| **Sprint 1** | Gestion des produits |
| **Sprint 2** | Gestion des catégories |
| **Sprint 3** | Architecture et organisation du code |

---

<!-- PAGE 12 : Sprint 0 -->

## 11. Sprint 0 — Analyse et conception

### Objectif : préparer le projet

Travail réalisé :

- Compréhension des utilisateurs.
- Phase d'empathie.
- Définition du problème.
- Proposition de solution.
- Création de la première maquette.
- Organisation initiale du projet.

> **Résultat :** une vision claire du projet et une base de conception.

---

<!-- PAGE 13 : Sprint 1 -->

## 12. Sprint 1 — Gestion des produits

### Objectif : réaliser le CRUD des produits

Travail réalisé :

- Création des produits.
- Affichage des produits sur la plateforme.
- Modification des produits.
- Suppression des produits.
- Préparation du diagramme de cas d'utilisation.

> **Résultat :** les produits peuvent être gérés et affichés sur la plateforme.

---

<!-- PAGE 14 : Sprint 2 -->

## 13. Sprint 2 — Gestion des catégories

### Objectif : organiser les produits

Travail réalisé :

- Création des catégories.
- Affichage des catégories.
- Modification des catégories.
- Suppression des catégories.
- Répartition des responsabilités entre les membres.
- Organisation des fichiers du projet.

> **Résultat :** les catégories permettent de mieux organiser le catalogue.

---

<!-- PAGE 15 : Sprint 3 -->

## 14. Sprint 3 — Architecture et organisation

### Objectif : améliorer la structure du projet

Travail réalisé :

- Organisation du code avec l'architecture 3-tiers.
- Mise en place du DAO.
- Séparation des responsabilités.
- Organisation des échanges entre les différentes couches.

### Architecture 3-tiers

> Présentation → Logique métier → Accès aux données

**Résultat :** un code mieux organisé et plus facile à maintenir.

---

<!-- PAGE 16 : Répartition des responsabilités -->

## 15. Répartition des responsabilités

Pour faciliter le travail en équipe, nous avons réparti les responsabilités.

### Organisation

- Chaque membre prend en charge une partie du projet.
- Les tâches sont définies pendant le Sprint Planning.
- Les fichiers sont organisés selon les responsabilités.
- Le travail est intégré et vérifié en équipe.

> **Objectif :** éviter les conflits et faciliter la collaboration.

---

<!-- PAGE 17 : Évolution du projet -->

## 16. Évolution du projet

### De la conception au développement

- **Sprint 0 :** comprendre et concevoir.
- **Sprint 1 :** gérer les produits.
- **Sprint 2 :** gérer les catégories.
- **Sprint 3 :** structurer l'architecture.

Chaque sprint apporte une amélioration à la plateforme ARTFIT.

---

<!-- PAGE 18 : Conclusion -->

## 17. Conclusion

ARTFIT est passé de l'idée à une plateforme structurée.

Nous avons suivi une démarche progressive :

- Comprendre les besoins.
- Concevoir la solution.
- Développer les fonctionnalités.
- Organiser le code.
- Travailler en équipe avec Scrum.

### Merci pour votre attention !

**ARTFIT — Fashion meets technology.**
