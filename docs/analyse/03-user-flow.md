# ARTFIT — User Flow (parcours utilisateur)

Le User Flow représente les étapes suivies par un utilisateur pour réaliser une action sur la plateforme. Il permet de vérifier que la navigation est simple et que chaque fonctionnalité est accessible en quelques étapes.

Deux parcours principaux correspondent aux deux acteurs du système : le **Client** et le **Gestionnaire (Administrateur)**.

> Ces parcours présentent les fonctionnalités étudiées dans le projet. Ils doivent être ajustés si les écrans ou les accès réellement développés sont différents.

---

## 1. Parcours du Client — découvrir et consulter un produit

**Objectif :** trouver un produit et consulter ses informations.

**Étapes :**

1. Le client accède à la page d'accueil d'ARTFIT.
2. Il consulte le catalogue des produits, ou explore d'abord les catégories.
3. Il choisit un produit qui l'intéresse.
4. Il consulte les informations du produit (nom, description, prix, image).
5. Il peut revenir au catalogue ou aux catégories pour continuer son exploration.

```mermaid
flowchart TD
    A[Accueil] --> B[Consulter le catalogue]
    A --> C[Explorer les catégories]
    C --> D[Choisir une catégorie]
    D --> B
    B --> E[Choisir un produit]
    E --> F[Consulter les informations du produit]
    F -->|Retour| B
    F -->|Retour| C
```

**Points de vigilance (ergonomie) :**

- Le catalogue doit être accessible dès la page d'accueil.
- Les catégories doivent rester visibles pour faciliter l'exploration.
- La fiche produit doit afficher clairement les informations essentielles.
- Le retour au catalogue doit être simple, sans perdre sa place.

---

## 2. Parcours du Gestionnaire — organiser le catalogue

**Objectif :** gérer les produits et les catégories (CRUD).

### 2.1 Vue d'ensemble

```mermaid
flowchart TD
    A[Espace de gestion] --> B{Choisir une gestion}
    B --> C[Gestion des produits]
    B --> D[Gestion des catégories]
    C --> E[Ajouter / Modifier / Supprimer]
    D --> F[Ajouter / Modifier / Supprimer]
    E --> G[Catalogue mis à jour]
    F --> G
```

### 2.2 Ajouter un produit

```mermaid
flowchart TD
    A[Gestion des produits] --> B[Cliquer sur Ajouter]
    B --> C[Remplir le formulaire : nom, description, prix, image, catégorie]
    C --> D{Informations valides ?}
    D -->|Non| C
    D -->|Oui| E[Enregistrer le produit]
    E --> F[Produit affiché dans la liste et le catalogue]
```

### 2.3 Modifier un produit ou une catégorie

```mermaid
flowchart TD
    A[Liste des produits / catégories] --> B[Choisir l'élément à modifier]
    B --> C[Formulaire pré-rempli]
    C --> D[Modifier les informations]
    D --> E{Informations valides ?}
    E -->|Non| D
    E -->|Oui| F[Enregistrer les modifications]
    F --> G[Liste et catalogue mis à jour]
```

### 2.4 Supprimer un produit ou une catégorie

```mermaid
flowchart TD
    A[Liste des produits / catégories] --> B[Choisir l'élément à supprimer]
    B --> C{Confirmer la suppression ?}
    C -->|Non| A
    C -->|Oui| D[Supprimer l'élément]
    D --> E[Liste et catalogue mis à jour]
```

**Points de vigilance (ergonomie et sécurité) :**

- Confirmation obligatoire avant suppression, pour éviter les erreurs.
- Validation des formulaires avant enregistrement.
- Message de retour après chaque opération (ajout, modification, suppression).
- Espace de gestion séparé de l'espace client.

---

## 3. Correspondance avec les cas d'utilisation

| Parcours | Acteur | Cas d'utilisation |
|---|---|---|
| Découvrir et consulter | Client | Consulter les produits, consulter les catégories |
| Ajouter un produit | Administrateur | Ajouter un produit |
| Modifier un produit | Administrateur | Modifier un produit |
| Supprimer un produit | Administrateur | Supprimer un produit |
| Ajouter une catégorie | Administrateur | Ajouter une catégorie |
| Modifier une catégorie | Administrateur | Modifier une catégorie |
| Supprimer une catégorie | Administrateur | Supprimer une catégorie |

Ces parcours ont guidé la conception des maquettes (accueil, catalogue, catégories, détail produit, gestion des produits, gestion des catégories) et la réalisation des sprints 1 et 2 (CRUD produits puis CRUD catégories).
