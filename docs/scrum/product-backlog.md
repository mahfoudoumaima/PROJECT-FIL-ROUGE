# ARTFIT — Product Backlog (Scrum)

Le Product Backlog regroupe l'ensemble des besoins et fonctionnalités du projet, priorisés et répartis en sprints. Il est construit à partir du cahier des charges et de l'analyse (voir `docs/cadrage/` et `docs/analyse/`).

## Rôles Scrum

- **Product Owner :** définit les besoins et les priorités du produit.
- **Scrum Master :** facilite l'application de Scrum et aide à résoudre les blocages.
- **Équipe de développement :** analyse, conçoit, développe et teste les fonctionnalités.

## Événements Scrum

- **Sprint Planning :** planifier le travail du sprint.
- **Daily Scrum :** suivre l'avancement et identifier les blocages.
- **Sprint Review :** présenter le travail réalisé.
- **Sprint Retrospective :** identifier les améliorations possibles.

## Priorisation (MoSCoW)

- **Must have :** indispensable au produit (consultation, CRUD produits et catégories).
- **Should have :** important pour la qualité (validation, confirmation, responsive).
- **Could have :** amélioration si le temps le permet.
- **Won't have (ce projet) :** perspectives hors périmètre (panier/paiement, 3D, espace vendeur).

---

## Backlog par sprint

### Sprint 0 — Analyse, empathie et maquette

**Objectif :** comprendre le besoin et préparer le projet.
**Livrable :** première vision de la plateforme et de son interface.

| # | User Story | Priorité | Critères d'acceptation |
|---|---|---|---|
| US0.1 | En tant qu'équipe, je veux analyser le contexte et identifier les utilisateurs afin de cadrer le projet | Must | Acteurs identifiés : Client et Gestionnaire |
| US0.2 | En tant qu'équipe, je veux réaliser la phase d'empathie afin de comprendre les besoins | Must | Cartes d'empathie Client et Gestionnaire rédigées |
| US0.3 | En tant qu'équipe, je veux définir le problème et proposer une solution | Must | Problématique formulée et solution retenue |
| US0.4 | En tant qu'équipe, je veux créer la première maquette afin de visualiser l'interface | Must | Maquette des principales interfaces (accueil, catalogue, catégories, gestion) |

### Sprint 1 — Gestion des produits

**Objectif :** développer la gestion des produits.
**Livrable :** CRUD produits fonctionnel, produits affichés sur la plateforme.

| # | User Story | Priorité | Critères d'acceptation |
|---|---|---|---|
| US1.1 | En tant que gestionnaire, je veux ajouter un produit afin de l'afficher dans le catalogue | Must | Formulaire (nom, description, prix, image, catégorie) ; produit visible après enregistrement |
| US1.2 | En tant que client, je veux consulter la liste des produits afin de découvrir le catalogue | Must | Produits affichés avec image, nom et prix |
| US1.3 | En tant que client, je veux consulter les informations d'un produit | Must | Fiche produit lisible et complète |
| US1.4 | En tant que gestionnaire, je veux modifier un produit afin de corriger ses informations | Must | Formulaire pré-rempli ; modifications visibles dans le catalogue |
| US1.5 | En tant que gestionnaire, je veux supprimer un produit afin de retirer un article obsolète | Must | Confirmation avant suppression ; produit retiré du catalogue |
| US1.6 | En tant qu'équipe, je veux préparer le diagramme de cas d'utilisation | Should | Acteurs et cas d'utilisation représentés |

### Sprint 2 — Gestion des catégories

**Objectif :** organiser les produits avec des catégories.
**Livrable :** CRUD catégories fonctionnel, catalogue organisé.

| # | User Story | Priorité | Critères d'acceptation |
|---|---|---|---|
| US2.1 | En tant que gestionnaire, je veux ajouter une catégorie afin d'organiser les produits | Must | Catégorie créée et visible dans la liste |
| US2.2 | En tant que client, je veux explorer les catégories afin de trouver facilement un produit | Must | Catégories affichées et navigables |
| US2.3 | En tant que gestionnaire, je veux modifier une catégorie | Must | Modifications enregistrées et visibles |
| US2.4 | En tant que gestionnaire, je veux supprimer une catégorie devenue inutile | Must | Confirmation avant suppression |
| US2.5 | En tant qu'équipe, je veux répartir les responsabilités et organiser les fichiers du projet | Should | Responsabilités clarifiées, conflits de fichiers limités |

### Sprint 3 — Architecture DAO et 3-tiers

**Objectif :** améliorer la structure du code.
**Livrable :** structure technique organisée, séparation claire des responsabilités.

| # | User Story | Priorité | Critères d'acceptation |
|---|---|---|---|
| US3.1 | En tant qu'équipe, je veux étudier l'architecture 3-tiers afin de séparer les responsabilités | Must | Couches présentation / logique métier / accès aux données définies |
| US3.2 | En tant que développeur, je veux appliquer le principe DAO afin de centraliser l'accès aux données | Must | Opérations produits/catégories regroupées dans la couche d'accès aux données |
| US3.3 | En tant qu'équipe, je veux organiser le travail technique entre les membres | Should | Intégration vérifiée, avancement suivi |

---

## Exigences transverses (tous sprints)

| # | Exigence | Priorité |
|---|---|---|
| ET.1 | Interface responsive (mobile et desktop) | Should |
| ET.2 | Validation des formulaires avant enregistrement | Should |
| ET.3 | Confirmation avant toute suppression | Should |
| ET.4 | Interface simple, compréhensible et cohérente avec l'identité ARTFIT | Should |
| ET.5 | Code organisé, maintenable et évolutif | Must |

## Hors périmètre (Won't have — perspectives)

- Panier, commandes et paiement en ligne.
- Comptes utilisateurs et authentification avancée.
- Espace vendeur (Seller) / ajout de designs par des designers.
- Personnalisation 3D / essayage virtuel.

## Definition of Done (définition de « terminé »)

Une user story est terminée lorsque :

- La fonctionnalité est développée et testée manuellement.
- Elle respecte les critères d'acceptation.
- L'interface reste responsive et cohérente visuellement.
- Le code respecte la séparation des couches (3-tiers / DAO).
- Le travail est intégré via Git et vérifié par l'équipe.

## À compléter

- Technologies exactes et versions (frontend, backend, base de données) à partir du dépôt réel.
- Captures réelles des maquettes et des interfaces pour la Sprint Review.
- Répartition détaillée des tâches par membre de l'équipe.
