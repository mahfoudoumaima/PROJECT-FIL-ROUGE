# ARTFIT — UI Kit & Maquette de la Page d’Accueil

## 1. Travail à Faire

- Documentez l’UI Kit de **ARTFIT** dans `docs/conception/ui-kit.md` (palette de couleurs, typographie, tailles de texte, boutons, badges, champs de recherche, cartes de designs, navigation et pied de page).
- Créez la maquette HTML interactive de la page d’accueil dans `docs/conception/maquettes/index.html` avec **Tailwind CSS** et **Alpine.js** :

  - **Header / Navbar :** Logo ARTFIT, barre de recherche, liens de navigation et boutons de connexion / inscription.
  - **Hero Section :** Présentation d’ARTFIT, titre accrocheur, description de la plateforme et bouton d’action.
  - **Barre de filtres :** Tous, Design, Publicité, Mode, Technologie et Autres catégories.
  - **Grille de cartes :** Afficher les créations des designers avec image, titre, catégorie, designer et nombre de votes.
  - **Interaction :** Cartes cliquables, aperçu rapide dans une modale et possibilité de naviguer vers les créations.
  - **Footer :** Logo, liens utiles, réseaux sociaux et informations de contact.

## 2. Prérequis

- **Base requise :** Avoir terminé l’atelier sur l’UI Kit et Tailwind CSS.
- **Prérequis de projet :** Avoir préparé la documentation de conception et les parcours utilisateurs d’ARTFIT.
- **Identité visuelle :** Utiliser la palette Pink × Black × Gold.

## 3. Étapes de Réalisation

### Étape 1 — Rédiger l’UI Kit (`docs/conception/ui-kit.md`)

Définissez les éléments suivants :

- **Couleurs :** Pink `#EC4899`, Black `#050507`, Gold `#D4AF37`, Dark Purple `#1A1028` et White `#FFFFFF`.
- **Typographie :** Familles de polices, tailles et poids des textes.
- **Boutons :** Primaire, secondaire et contour.
- **Badges :** Catégories, statuts et informations.
- **Champs :** Recherche et saisie.
- **Cartes :** Présentation des créations et des designers.
- **Navigation :** Header et menu responsive.
- **Footer :** Liens, contacts et réseaux sociaux.
- **Effets visuels :** Dégradés, ombres, bordures et effets 3D légers.

Pour chaque composant, précisez les classes Tailwind CSS utilisées.

### Étape 2 — Assembler la maquette (`docs/conception/maquettes/index.html`)

Créez une page d’accueil responsive avec Tailwind CSS et Alpine.js.

La page doit contenir :

1. Header avec navigation et recherche.
2. Hero Section avec présentation d’ARTFIT.
3. Section des catégories.
4. Grille des créations.
5. Modale pour afficher les détails d’une création.
6. Footer avec les informations de la plateforme.

Ajoutez les interactions suivantes :

- Filtrer les créations par catégorie.
- Rechercher une création par son titre.
- Ouvrir et fermer la modale.
- Afficher un message lorsqu'aucun résultat n'est trouvé.

### Étape 3 — Vérifier l’affichage responsive

Testez la maquette sur :

- **Desktop :** Navigation horizontale et grille de plusieurs colonnes.
- **Tablet :** Adaptation des colonnes et des espacements.
- **Mobile :** Menu hamburger, grille à une colonne et boutons adaptés.

Vérifiez également les interactions et l’absence de débordement horizontal.

## 4. Livrables & Critères de Validation

### Livrables attendus

- `docs/conception/ui-kit.md`
- `docs/conception/maquettes/index.html`

### Critères de validation

- L’UI Kit définit clairement les couleurs, les textes et les composants avec leurs classes Tailwind CSS.
- L’identité visuelle Pink × Black × Gold est appliquée de manière cohérente.
- Les composants présentent un design moderne avec des effets 3D légers.
- La maquette HTML est responsive sur ordinateur, tablette et mobile.
- La recherche et les filtres fonctionnent correctement.
- Les cartes permettent d’ouvrir une modale de lecture rapide.
- Le menu mobile fonctionne correctement.
- Le code reste organisé et réutilisable.

**Résultat attendu :** Une interface ARTFIT moderne, responsive et interactive, avec une identité visuelle cohérente et une expérience utilisateur simple.