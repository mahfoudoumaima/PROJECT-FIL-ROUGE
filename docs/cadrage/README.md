# ARTFIT — Cadrage du projet

> **Projet :** Plateforme de mode ARTFIT
> **Présenté par :** Oumaima Mahfoud
> **Encadré par :** ESSARRAJ Fouad
> **Établissement :** SoliCode Tanger — OFPPT
> **Date de génération :** À compléter

## 1. Contexte

Dans le cadre de la formation en développement web à SoliCode Tanger, le projet ARTFIT consiste à concevoir et développer une plateforme de mode en ligne permettant de présenter des produits et de faciliter leur organisation.

Le projet met en pratique les connaissances en analyse, conception, développement et gestion de projet, à travers la méthode **Scrum**, le processus **2TUP** et une démarche **Design Thinking**.

## 2. Problématique

> **Comment concevoir une plateforme de mode qui facilite la découverte des produits et permet une gestion organisée du catalogue ?**

Deux besoins complémentaires sont à satisfaire :

- **Côté Client :** découvrir et consulter facilement les produits et les catégories.
- **Côté Gestionnaire :** organiser le catalogue de manière simple et fiable.

## 3. Objectifs du projet

- Créer une plateforme de mode moderne.
- Présenter les produits de manière claire.
- Organiser les produits par catégories.
- Faciliter la gestion des produits et des catégories.
- Faciliter la maintenance et l'évolution de l'application.
- Proposer une interface responsive.

## 4. Acteurs du système

| Acteur | Rôle |
|---|---|
| **Client** | Découvre et consulte les produits et les catégories |
| **Administrateur / Gestionnaire** | Gère les produits et les catégories (ajouter, modifier, supprimer) |

## 5. Périmètre

### Dans le périmètre (réalisé / étudié)

- Page d'accueil présentant la plateforme.
- Catalogue des produits.
- Affichage et exploration des catégories.
- Détail d'un produit (informations).
- Gestion des produits : ajouter, afficher, modifier, supprimer (CRUD).
- Gestion des catégories : ajouter, afficher, modifier, supprimer (CRUD).
- Organisation technique : architecture 3-tiers et principe DAO.

### Hors périmètre (perspectives d'évolution, non réalisées dans ce projet)

- Panier, commandes et paiement en ligne.
- Comptes utilisateurs et authentification avancée.
- Espace vendeur (Seller) ou ajout de designs par des designers.
- Personnalisation 3D / essayage virtuel.
- Lien avec une autre plateforme.

Ces idées peuvent constituer des perspectives, mais elles ne doivent pas être présentées comme des fonctionnalités développées.

## 6. Besoins fonctionnels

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

## 7. Besoins non fonctionnels

| Critère | Exigence |
|---|---|
| **Ergonomie** | Interface simple et compréhensible |
| **Responsive Design** | Adaptation aux différentes tailles d'écran |
| **Performance** | Affichage rapide des informations |
| **Maintenabilité** | Code organisé et facile à modifier (3-tiers, DAO) |
| **Évolutivité** | Possibilité d'ajouter de nouvelles fonctionnalités |

## 8. Méthodologie

- **Design Thinking** (phase de conception) : empathie, définition, idéation, prototype, test. Voir `docs/analyse/`.
- **Scrum** (organisation du développement) : 4 sprints — Sprint 0 analyse et maquette, Sprint 1 CRUD produits, Sprint 2 CRUD catégories, Sprint 3 architecture DAO et 3-tiers. Voir `scrum/product-backlog.md`.
- **2TUP** : branche fonctionnelle (besoins, acteurs, parcours, cas d'utilisation) et branche technique (technologies, base de données, architecture), qui convergent vers la conception et la réalisation.

## 9. Contraintes et points à compléter

- Compléter les technologies exactes (frontend, backend, base de données) et leurs versions à partir du dépôt réel du projet. Ne pas reprendre automatiquement la stack d'un autre projet.
- Insérer les captures réelles : maquettes Figma, interfaces développées, CRUD produits et catégories.
- Compléter la répartition détaillée des tâches par membre de l'équipe.
- Ajuster les diagrammes (cas d'utilisation, classes, user flow) selon les écrans, attributs et relations réellement présents dans le code.

## 10. Critères de réussite

- Le client peut consulter les produits et explorer les catégories sans difficulté.
- Le gestionnaire peut ajouter, modifier et supprimer produits et catégories.
- Le catalogue reste organisé et cohérent après chaque opération.
- L'interface est responsive et cohérente avec l'identité visuelle d'ARTFIT.
- Le code est structuré en couches (présentation, logique métier, accès aux données) et maintenable.
