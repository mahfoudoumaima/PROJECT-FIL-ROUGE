# ARTFIT — Phase d'empathie (Design Thinking)

La phase d'empathie est la première étape du Design Thinking. Elle consiste à se mettre à la place des utilisateurs de la plateforme pour comprendre leurs objectifs, leurs difficultés et leurs besoins, avant de définir le problème et de proposer une solution.

Pour ARTFIT, deux profils d'utilisateurs ont été identifiés :

1. **Le Client**, qui découvre et consulte les produits.
2. **Le Gestionnaire (Administrateur)**, qui organise le catalogue.

> Remarque : ces éléments présentent les profils et besoins fonctionnels retenus pour la conception. Ils ne doivent pas être présentés comme des résultats d'entretiens si aucune enquête n'a été réalisée.

---

## 1. Utilisateur 1 : le Client

### Objectifs

- Découvrir les vêtements et les produits de mode.
- Consulter les produits et leurs informations.
- Explorer les catégories pour trouver facilement un produit.
- Trouver rapidement l'information recherchée, sans effort.

### Carte d'empathie — Client

| Élément | Description |
|---|---|
| **Pense et ressent** | Veut trouver facilement un vêtement adapté à son style. Souhaite une expérience simple et agréable, sans se perdre dans la navigation. |
| **Voit** | Des produits, des images et des catégories. Il compare visuellement les articles avant de consulter leurs informations. |
| **Entend** | Des conseils et des recommandations sur la mode, les tendances et les styles du moment. |
| **Dit et fait** | Explore les produits, parcourt les catégories et consulte les informations de chaque produit qui l'intéresse. |
| **Difficultés (frustrations)** | Une navigation peu claire, des produits mal organisés ou des informations difficiles à trouver le découragent et le font quitter la plateforme. |
| **Besoins (attentes)** | Une présentation simple et claire des produits, une organisation par catégories et une recherche facile de l'information. |

### Besoins déduits pour la conception

- Page d'accueil claire qui présente l'identité de la plateforme.
- Catalogue de produits bien présenté (image, nom, prix).
- Organisation des produits par catégories.
- Fiche produit lisible avec les informations essentielles.
- Interface responsive, utilisable sur mobile comme sur ordinateur.

---

## 2. Utilisateur 2 : le Gestionnaire (Administrateur)

### Objectifs

- Ajouter de nouveaux produits au catalogue.
- Modifier les informations des produits existants.
- Supprimer les produits qui ne sont plus proposés.
- Organiser les catégories pour garder un catalogue clair.

### Carte d'empathie — Gestionnaire

| Élément | Description |
|---|---|
| **Pense et ressent** | Veut organiser facilement le catalogue et garder des informations à jour, sans manipulations compliquées. |
| **Voit** | La liste des produits et des catégories, et l'état actuel du catalogue. |
| **Entend** | Les retours sur les produits à ajouter, à corriger ou à retirer du catalogue. |
| **Dit et fait** | Ajoute, modifie et supprime les produits et les catégories depuis l'espace de gestion. |
| **Difficultés (frustrations)** | Une gestion désorganisée complique le travail : produits en double, catégories incohérentes, informations obsolètes. |
| **Besoins (attentes)** | Une interface de gestion claire et pratique, avec des opérations CRUD simples et rapides. |

### Besoins déduits pour la conception

- Espace de gestion séparé de l'espace client.
- Formulaires d'ajout et de modification simples (produit : nom, description, prix, image, catégorie).
- Liste des produits et des catégories avec actions modifier / supprimer.
- Confirmation avant suppression pour éviter les erreurs.
- Organisation des fichiers et du code facilitant la maintenance (architecture 3-tiers, DAO).

---

## 3. Besoins principaux communs

À partir des deux cartes d'empathie, les besoins principaux retenus sont :

- Une interface claire et compréhensible.
- Une navigation simple.
- Des produits bien présentés.
- Une gestion facile et organisée du catalogue.
- Une interface responsive adaptée aux différentes tailles d'écran.

## 4. Définition du problème

Après l'analyse des utilisateurs, la problématique retenue est la suivante :

> **Comment créer une plateforme de mode simple et moderne qui facilite la consultation et la gestion des produits ?**

Cette définition guide la phase d'idéation : page d'accueil moderne, catalogue de produits, organisation par catégories, interfaces de gestion des produits et des catégories.
