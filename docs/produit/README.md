# ARTFIT — Vision Produit

> **ARTFIT — Fashion meets technology.**
> Plateforme de mode en ligne : présenter les produits clairement, les organiser par catégories, et faciliter leur gestion.

## 1. Vision

ARTFIT est une plateforme de mode en ligne spécialisée dans la présentation de vêtements et de produits liés à la mode. Sa vision est de proposer une expérience **moderne, claire et accessible** : le client découvre les produits sans effort, et le gestionnaire organise le catalogue de manière simple et fiable.

À terme, la plateforme est pensée pour évoluer progressivement : la structure technique (architecture 3-tiers, DAO) permet d'ajouter de nouvelles fonctionnalités sans remettre en cause l'existant.

## 2. Problème adressé

> Comment proposer une expérience de consultation simple tout en facilitant la gestion du catalogue ?

- Les clients ont besoin de produits bien présentés, organisés par catégories, avec des informations faciles à trouver.
- Les gestionnaires ont besoin d'une interface de gestion claire pour ajouter, modifier et supprimer produits et catégories sans désorganiser le catalogue.

## 3. Utilisateurs cibles

| Utilisateur | Besoin principal | Valeur apportée par ARTFIT |
|---|---|---|
| **Client** (ex. persona Salma) | Découvrir des vêtements adaptés à son style | Catalogue clair, catégories, fiches produits lisibles, responsive |
| **Gestionnaire** (ex. persona Youssef) | Organiser le catalogue efficacement | CRUD produits/catégories simple, confirmation avant suppression, structure maintenable |

Détail des profils : voir `docs/analyse/01-empathie.md` et `docs/analyse/02-personas.md`.

## 4. Proposition de valeur

- **Pour le client :** découvrir la mode simplement — accueil moderne, catalogue organisé par catégories, informations produit accessibles en quelques clics, sur mobile comme sur ordinateur.
- **Pour le gestionnaire :** gérer le catalogue en confiance — opérations CRUD guidées, catalogue toujours cohérent, code organisé qui facilite la maintenance et l'évolution.

## 5. Fonctionnalités du produit (périmètre réalisé)

### Côté Client

- Page d'accueil présentant l'identité de la plateforme.
- Catalogue des produits.
- Exploration par catégories.
- Consultation des informations d'un produit.

### Côté Gestionnaire

- Gestion des produits : ajouter, afficher, modifier, supprimer.
- Gestion des catégories : ajouter, afficher, modifier, supprimer.
- Organisation des produits par catégories.

### Qualités du produit

- Ergonomie : interface simple et compréhensible.
- Responsive Design : adaptation aux différentes tailles d'écran.
- Performance : affichage rapide des informations.
- Maintenabilité et évolutivité : architecture 3-tiers, principe DAO.

## 6. Identité du produit

- **Nom :** ARTFIT
- **Signature :** « Fashion meets technology. »
- **Ton :** moderne, clair, accessible.
- L'identité visuelle détaillée (couleurs, typographie, composants) est définie dans le UI Kit : voir `docs/conception/ui-kit.md`.

## 7. Feuille de route réalisée (Scrum)

| Sprint | Objectif | Livrable |
|---|---|---|
| Sprint 0 | Analyse, empathie et maquette | Besoins, personas, user flow, maquette |
| Sprint 1 | Gestion des produits | CRUD produits |
| Sprint 2 | Gestion des catégories | CRUD catégories |
| Sprint 3 | Architecture DAO et 3-tiers | Structure technique organisée |

Détail et priorisation : voir `scrum/product-backlog.md`.

## 8. Perspectives d'évolution (hors périmètre réalisé)

Ces idées représentent des directions possibles pour faire évoluer ARTFIT. Elles ne font pas partie des fonctionnalités développées dans ce projet et doivent être présentées comme des perspectives :

- Recherche et filtres avancés dans le catalogue.
- Comptes utilisateurs et authentification.
- Panier, commandes et paiement (e-commerce complet).
- Espace vendeur ou contribution de designers.
- Personnalisation interactive et visualisation 3D des vêtements.

## 9. Indicateurs de réussite (à valider)

- Le client trouve un produit et ses informations sans aide.
- Le gestionnaire met le catalogue à jour sans erreur (aucune suppression accidentelle).
- Le catalogue reste cohérent : chaque produit est rattaché à une catégorie.
- L'interface reste utilisable et lisible sur mobile et desktop.
