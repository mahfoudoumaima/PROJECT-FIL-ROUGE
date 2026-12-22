# ARTFIT — Personas

Les personas sont des profils fictifs mais représentatifs des utilisateurs réels de la plateforme. Ils servent à garder les besoins des utilisateurs au centre de la conception (Design Thinking) et à valider les choix d'interface et de fonctionnalités.

Pour ARTFIT, deux personas correspondent aux deux acteurs du système identifiés dans le rapport : le **Client** et le **Gestionnaire (Administrateur)**.

> Remarque : ces personas sont des profils de conception construits à partir des besoins fonctionnels du projet. Ils ne doivent pas être présentés comme des résultats d'entretiens si aucune enquête n'a été réalisée.

---

## Persona 1 — Le Client : « Salma, la passionnée de mode »

| Élément | Description |
|---|---|
| **Nom fictif** | Salma |
| **Âge** | 22 ans |
| **Profil** | Étudiante / jeune active, utilisatrice quotidienne de son smartphone |
| **Rapport à la mode** | Suit les tendances sur les réseaux sociaux, aime découvrir de nouveaux styles |
| **Niveau numérique** | À l'aise avec les applications et les sites de mode |

### Objectifs

- Découvrir rapidement les vêtements et produits proposés.
- Explorer les catégories pour trouver un style ou un type de produit précis.
- Consulter les informations d'un produit (nom, description, prix, image) avant de décider.

### Frustrations

- Se perdre dans une navigation peu claire.
- Ne pas trouver l'information d'un produit (prix, description).
- Une interface lente ou non adaptée au mobile.

### Attentes envers ARTFIT

- Une page d'accueil moderne qui donne envie d'explorer.
- Un catalogue clair, organisé par catégories.
- Des fiches produits lisibles et complètes.
- Une expérience responsive, fluide sur mobile.

### Scénario d'utilisation

Salma ouvre ARTFIT sur son téléphone. Elle parcourt la page d'accueil, choisit une catégorie, explore les produits présentés, puis ouvre la fiche d'un produit qui l'intéresse pour consulter ses informations.

### Fonctionnalités utilisées

- Consulter les produits.
- Consulter / explorer les catégories.
- Consulter les informations d'un produit.

---

## Persona 2 — Le Gestionnaire : « Youssef, l'administrateur du catalogue »

| Élément | Description |
|---|---|
| **Nom fictif** | Youssef |
| **Âge** | 28 ans |
| **Profil** | Responsable de la gestion du catalogue de la plateforme |
| **Rapport à la mode** | Connaît les produits et les catégories proposés, veille à la cohérence du catalogue |
| **Niveau numérique** | Utilisateur régulier d'outils de gestion, attend des interfaces efficaces |

### Objectifs

- Ajouter de nouveaux produits rapidement.
- Mettre à jour les informations (prix, description, image) sans difficulté.
- Supprimer les produits et catégories obsolètes.
- Garder un catalogue organisé et cohérent.

### Frustrations

- Une gestion désorganisée : produits en double, catégories incohérentes.
- Des formulaires longs ou peu clairs.
- Supprimer un élément par erreur sans confirmation.

### Attentes envers ARTFIT

- Un espace de gestion clair, séparé de l'espace client.
- Des opérations CRUD simples pour les produits et les catégories.
- Une confirmation avant chaque suppression.
- Une structure technique maintenable (architecture 3-tiers, DAO) pour faire évoluer la plateforme.

### Scénario d'utilisation

Youssef accède à l'espace de gestion. Il ajoute un nouveau produit en remplissant le formulaire (nom, description, prix, image, catégorie), vérifie son affichage dans le catalogue, puis modifie le prix d'un produit existant et supprime une catégorie devenue inutile, après confirmation.

### Fonctionnalités utilisées

- Ajouter / modifier / supprimer un produit.
- Ajouter / modifier / supprimer une catégorie.
- Consulter la liste des produits et des catégories.

---

## Synthèse

| | Salma (Client) | Youssef (Gestionnaire) |
|---|---|---|
| **Rôle dans le système** | Consulte | Gère |
| **Besoin principal** | Découvrir facilement | Organiser efficacement |
| **Écrans concernés** | Accueil, catalogue, catégories, détail produit | Espace de gestion, formulaires produits/catégories |
| **Critère de réussite** | Trouve un produit et ses informations sans effort | Met le catalogue à jour sans erreur |

Ces deux personas couvrent l'ensemble des acteurs du diagramme de cas d'utilisation et des parcours décrits dans le User Flow.
