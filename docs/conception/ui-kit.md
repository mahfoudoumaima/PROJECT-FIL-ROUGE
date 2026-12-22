# ARTFIT — UI Kit & Système de Design

> **Fashion × Technology × Personalization**
> Slogans : « *Create Your Style.* » · « *Fashion without limits.* »
> Direction artistique : **Premium · Modern · Minimalist · 3D**
> Langue d'interface : Français · Devise : Dirham marocain (**MAD**)

---

## 1. Palette de couleurs

L'identité ARTFIT repose sur un contraste élevé entre le noir profond, le violet nocturne, un rose néon couture et une touche d'or réservée aux éléments à forte valeur perçue.

### 1.1 Couleurs de marque & surfaces

| Nom | Token CSS | Valeur Hex / RGBA | Rôle & usage |
| :--- | :--- | :--- | :--- |
| **Primary Pink** | `--pink` | `#EC4899` | CTA principaux, états actifs, anneau lumineux du studio 3D, soulignements d'accent |
| **Pink Light** | `--pink-light` | `#F472B6` | État `:hover` des CTA, reflets lumineux, highlights typographiques |
| **Pink Dark** | `--pink-dark` | `#BE185D` | État `:active`, ombres colorées, extrémité profonde de boutons |
| **Pink Soft** | `--pink-soft` | `rgba(236, 72, 153, 0.14)` | Fonds de chips actives, badges discrets, contours actifs |
| **Black** | `--black` | `#050507` | Fond profond global, header opaque, ombres portées, base du footer |
| **Dark Purple** | `--bg-purple` | `#1A1028` | Fond principal de la plateforme et dégradé du studio 3D |
| **Purple Deep** | `--bg-purple-deep` | `#110A1C` | Sections alternées, tiroirs (drawer), panneaux de contrôle |
| **Purple Soft** | `--bg-purple-soft` | `#2A1940` | Surélévations légères, survols de lignes, fond de placeholders |
| **Surface 0** | `--surface-0` | `#0C0814` | Barres fixes, pied de carte, fond d'inputs |
| **Surface 1** | `--surface-1` | `#130B20` | Cartes produits, panneaux d'Outfit Builder, modales |
| **Surface 2** | `--surface-2` | `#1D1230` | État `:hover` des cartes, menus déroulants, slots survolés |
| **Accent Gold** | `--gold` | `#D4AF37` | **Parcimonie stricte** : prix premium, badges *Premium*, finition métal or 3D, étoiles d'avis |
| **Gold Light** | `--gold-light` | `#F0D574` | Reflet sur dégradé or et survol des badges premium |
| **Gold Soft** | `--gold-soft` | `rgba(212, 175, 55, 0.14)` | Fond léger des badges *Premium* et encadrés VIP |

### 1.2 Texte & bordures

| Nom | Token CSS | Valeur | Contraste sur `#1A1028` | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Text Primary** | `--text` | `#FFFFFF` | ~17.5:1 (AAA) | Titres, prix, libellés principaux |
| **Text Secondary** | `--text-secondary` | `#C9C0D8` | ~10.4:1 (AAA) | Descriptions, paragraphes, liens de navigation |
| **Text Muted** | `--text-muted` | `#9186A6` | ~5.2:1 (AA) | Métadonnées, placeholders, prix barrés, légendes |
| **Border Subtle** | `--border` | `rgba(255, 255, 255, 0.08)` | — | Séparateurs fins, contours de cartes |
| **Border Strong** | `--border-strong` | `rgba(255, 255, 255, 0.16)` | — | Inputs au repos, boutons secondaires |
| **Border Pink** | `--border-pink` | `rgba(236, 72, 153, 0.48)` | — | Focus, carte sélectionnée, slot actif |

### 1.3 Couleurs sémantiques

| État | Token CSS | Valeur | Usage |
| :--- | :--- | :--- | :--- |
| Succès | `--success` | `#34D399` | Livraison offerte atteinte, commande confirmée, toast de validation |
| Alerte | `--warning` | `#F59E0B` | Stock limité, avertissement compatibilité 3D |
| Erreur / Danger | `--danger` | `#FB7185` | Validation formulaire, suppression, message d'erreur |

### 1.4 Dégradés autorisés

1. **Signature Pink → Violet** (`--grad-brand`) :
   `linear-gradient(135deg, #EC4899 0%, #9333EA 58%, #5B21B6 100%)`
   *Usage* : CTA hero, anneau d'accent, icône logo, textes display mis en valeur.
2. **Ambiance Studio 3D** (`--grad-studio`) :
   `radial-gradient(ellipse at 50% 35%, #2D184A 0%, #1A1028 48%, #050507 100%)`
   *Usage* : fond du canvas Three.js et arrière-plan de la section Hero.
3. **Or Couture** (`--grad-gold`) — usage restreint :
   `linear-gradient(135deg, #F0D574 0%, #D4AF37 55%, #A67C1E 100%)`
   *Usage* : badge *Premium*, filet de carte édition limitée.
4. **Voile verre (Glass)** (`--grad-glass`) :
   `linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.015) 100%)`
   *Usage* : panneaux superposés au studio 3D avec `backdrop-filter: blur(14px)`.

### 1.5 Règles de contraste & parcimonie de l'or

- Ne jamais utiliser `--pink` ou `--gold` en texte fin sur `#FFFFFF` ; ils sont conçus pour les fonds sombres (`#050507` à `#2A1940`).
- Sur bouton primaire `#EC4899`, privilégier `#FFFFFF` en graisse `600/700` (ou `#050507` pour les très petits badges) afin de garantir un contraste net.
- L'or (`#D4AF37`) ne doit pas dépasser **5 % de la surface visible** d'un écran : réservé aux pièces *Premium*, aux badges dorés, aux détails métalliques du mannequin 3D et au rating (étoiles).
- Éviter tout dégradé multicolore hors axe rose → violet.

---

## 2. Typographie

Association d'une police display avant-gardiste géométrique et d'une sans-serif humaniste très lisible, toutes deux chargées via Google Fonts avec support complet des accents français.

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap" rel="stylesheet" />
```

### 2.1 Familles

- **Display / Titres / Logo** (`--font-display`) : `'Syne', system-ui, sans-serif` — caractère éditorial mode, formes géométriques tendues.
- **Corps / UI / Prix / Données** (`--font-body`) : `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` — excellente lisibilité en petit corps et chiffres tabulaires nets (`font-variant-numeric: tabular-nums` sur les prix MAD).

### 2.2 Échelle typographique

| Niveau | Mobile (< 768px) | Desktop (≥ 1024px) | Graisse | Hauteur de ligne | Letter-spacing | Police |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero (`h1`)** | `2.4rem` (38px) | `4.5rem` (72px) | `800` | `0.98` | `-0.03em` | `Syne` |
| **Titre Section (`h2`)** | `1.75rem` (28px) | `2.75rem` (44px) | `700` | `1.08` | `-0.025em` | `Syne` |
| **Titre Panneau (`h3`)** | `1.25rem` (20px) | `1.5rem` (24px) | `700` | `1.2` | `-0.015em` | `Syne` |
| **Titre Carte (`h4`)** | `0.97rem` (15.5px) | `1.02rem` (16.3px) | `600` | `1.3` | `-0.01em` | `Plus Jakarta Sans` |
| **Lead / Intro** | `0.95rem` (15px) | `1.1rem` (17.6px) | `400` | `1.6` | `0` | `Plus Jakarta Sans` |
| **Corps (`body`)** | `0.94rem` (15px) | `0.95rem` (15.2px) | `400` | `1.55` | `0` | `Plus Jakarta Sans` |
| **UI / Boutons** | `0.875rem` (14px) | `0.875rem` (14px) | `600` | `1` | `0.01em` | `Plus Jakarta Sans` |
| **Eyebrow / Label** | `0.7rem` (11.2px) | `0.72rem` (11.5px) | `700` | `1.2` | `0.16em` | `Plus Jakarta Sans` (UPPERCASE) |
| **Micro / Badge** | `0.68rem` (11px) | `0.7rem` (11.2px) | `700` | `1` | `0.06em` | `Plus Jakarta Sans` |

---

## 3. Espacements, rayons, ombres & grille

### 3.1 Échelle d'espacement (base 4px)

| Token | Valeur | Usage typique |
| :--- | :--- | :--- |
| `--space-1` | `4px` | Micro-écart icône/compteur |
| `--space-2` | `8px` | Écart interne chips, badges, groupes compacts |
| `--space-3` | `12px` | Gap grille serrée, padding vertical inputs |
| `--space-4` | `16px` | Padding mobile conteneur, gap cartes mobile |
| `--space-5` | `20px` | Padding carte produit, gap panneau studio |
| `--space-6` | `24px` | Gap grille desktop, padding modale |
| `--space-8` | `32px` | Séparation inter-blocs internes |
| `--space-12` | `48px` | Padding vertical section mobile |
| `--space-16` | `64px` | Padding vertical section tablette |
| `--space-24` | `96px` | Padding vertical section desktop |

### 3.2 Rayons de bordure

| Token | Valeur | Usage |
| :--- | :--- | :--- |
| `--radius-xs` | `6px` | Badges carrés, vignettes couleurs |
| `--radius-sm` | `10px` | Inputs, selects, boutons compacts |
| `--radius-md` | `14px` | Boutons standards, slots Outfit Builder |
| `--radius-lg` | `20px` | Cartes produits, panneaux latéraux |
| `--radius-xl` | `28px` | Conteneur studio 3D, modales, hero visual |
| `--radius-pill` | `999px` | Chips de filtre, CTA pill, indicateurs, toggles |

### 3.3 Ombres & glows

| Token | Valeur | Usage |
| :--- | :--- | :--- |
| `--shadow-sm` | `0 4px 16px rgba(0, 0, 0, 0.35)` | Cartes au repos, popovers |
| `--shadow-md` | `0 12px 32px rgba(0, 0, 0, 0.48)` | Header scrollé, cartes survolées |
| `--shadow-lg` | `0 24px 64px rgba(0, 0, 0, 0.65)` | Modales, drawer panier |
| `--glow-pink` | `0 0 28px rgba(236, 72, 153, 0.38)` | Hover CTA primaire, bouton studio actif |
| `--glow-pink-soft` | `0 8px 24px rgba(236, 72, 153, 0.18)` | Élévation colorée des cartes actives |
| `--glow-gold` | `0 0 22px rgba(212, 175, 55, 0.32)` | Badge *Premium* au focus/hover |

### 3.4 Grille & conteneur

- Largeur max : `--container: 1320px` (centré, marges latérales `16px` mobile / `24px` tablette / `32px` desktop).
- Catalogue : `1` colonne (< 420px), `2` colonnes (420–767px), `3` colonnes (768–1120px), `4` colonnes (≥ 1121px).
- Studio 3D + Outfit Builder : empilé mobile/tablette (`1fr`) ; sur desktop (`≥ 1100px`) grille asymétrique `310px` (sélection & personnalisation) + `minmax(0, 1fr)` (scène 3D centrale) + `320px` (panneau *Ma tenue*).

---

## 4. Composants standards

### 4.1 Boutons

Tous les boutons respectent une hauteur minimale tactile de `44px` (`--tap-min`), un rayon `--radius-md` ou `--radius-pill`, et une transition fluide `200ms cubic-bezier(0.22, 1, 0.36, 1)`.

- **Primaire (`btn-primary`)** : fond `var(--grad-brand)` ou `#EC4899`, texte `#FFFFFF`, ombre `--glow-pink-soft`. Hover : `translateY(-1px)` + `--glow-pink`.
- **Secondaire Outline (`btn-outline`)** : fond transparent, bordure `1px solid var(--border-strong)`, texte `#FFFFFF`. Hover : bordure `--pink`, fond `--pink-soft`.
- **Ghost (`btn-ghost`)** : fond transparent, sans bordure, texte `--text-secondary`. Hover : fond `rgba(255,255,255,0.06)`, texte `#FFFFFF`.
- **Or Premium (`btn-gold`)** : réservé à la confirmation finale ou à la sauvegarde VIP. Fond `--gold-soft`, bordure `rgba(212,175,55,0.45)`, texte `--gold-light`.
- **Désactivé (`:disabled`)** : opacité `0.42`, `cursor: not-allowed`, aucun glow ni transform au survol.

### 4.2 Chips de filtre

- Forme `--radius-pill`, hauteur `36–40px`, fond `rgba(255,255,255,0.04)`, bordure `1px solid var(--border)`, texte `--text-secondary`.
- État actif (`.is-active`) : fond `--pink-soft`, bordure `--pink`, texte `#FFFFFF`.

### 4.3 Cartes produit

- Conteneur `--surface-1`, bordure `--border`, rayon `--radius-lg`.
- Zone visuelle `4:5` (dégradé stylisé + illustration vectorielle/silhouette couture + reflets studio), jamais d'image cassée.
- Badges positionnés en haut à gauche (`top: 12px; left: 12px`).
- Bouton icône rapide cœur / « Essayer en 3D » en haut à droite.
- Bloc texte : eyebrow style + note en or, nom de l'article (`h4`), ligne prix (prix courant blanc ou `--gold-light` si *Premium*, ancien prix barré `--text-muted`), pastilles couleur disponibles, duo d'actions (`Essayer en 3D` + `Ajouter`).

### 4.4 Badges

- **Nouveau** : fond `rgba(236, 72, 153, 0.2)`, bordure `rgba(236, 72, 153, 0.55)`, texte `#F9A8D4`.
- **Promo (`-20%`, `-25%`)** : fond `#EC4899`, texte `#FFFFFF`.
- **Premium (Gold)** : fond `var(--gold-soft)`, bordure `rgba(212, 175, 55, 0.6)`, texte `var(--gold-light)`.
- **3D** : micro-badge verre `rgba(5, 5, 7, 0.65)` avec icône cube filaire SVG.

### 4.5 Inputs & Selects

- Fond `--surface-0`, bordure `1px solid var(--border-strong)`, rayon `--radius-sm`, hauteur `44px`, texte `#FFFFFF`, placeholder `--text-muted`.
- Focus visible : `border-color: var(--pink); box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.22); outline: none;`.
- État erreur : bordure `--danger`, message compact sous le champ.

### 4.6 Header & Bottom Navigation Mobile

- **Header sticky** : hauteur `68px`, `background: rgba(5, 5, 7, 0.78)`, `backdrop-filter: blur(18px)`, bordure basse `--border`. Contient logo `ARTFIT`, 5 liens (`Accueil`, `Studio 3D`, `Catalogue`, `Styles`, `Avantages`), bouton recherche, bouton panier avec compteur circulaire `--pink`.
- **Bottom Navigation Mobile** (`≤ 900px`) : fixe en bas (`padding-bottom: env(safe-area-inset-bottom)`), 5 entrées avec icône trait fin + label court : **Accueil · Catalogue · Studio 3D · Panier · Compte**. L'élément actif passe en `--pink` avec indicateur lumineux supérieur.

### 4.7 Drawer Panier & Modale Fiche Produit

- **Drawer Panier** : panneau latéral droit (`width: min(440px, 100vw)`), fond `--bg-purple-deep`, voile sombre `rgba(5, 5, 7, 0.72)` avec blur. Affiche barre de progression vers la livraison offerte (`500 MAD`), lignes articles avec variantes, stepper quantité (`-`/`+`), bouton suppression, sous-total, frais de livraison (`0 MAD` dès `500 MAD`, sinon `29 MAD`), total, CTA checkout.
- **Modale / Panneau produit** : centrée (`max-width: 820px`), deux colonnes sur desktop (visuel grand format + fiche complète : description, étoiles, sélecteur couleur, sélecteur taille, quantité, `Essayer en 3D`, `Ajouter au panier`). Fermeture par clic extérieur, bouton `×` ou touche `Échap`.

### 4.8 Toast, Skeleton & États vides / erreur

- **Toast** : notification pill en bas à droite (centrée au-dessus de la bottom bar sur mobile), icône SVG + message concis, auto-dismiss `3.2s`.
- **Skeleton loading** : fond `--surface-2` parcouru d'un reflet `linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)` animé (`1.4s infinite`).
- **État vide** : icône trait fin dans un cercle `--pink-soft`, titre court, explication d'une ligne et bouton d'action (ex. *Réinitialiser les filtres*, *Explorer le catalogue*).
- **État erreur / fallback WebGL** : encadré stylisé sur fond `--surface-1` avec bordure `--border-strong`, silhouette mode SVG de secours et message clair sans bloquer l'ajout au panier.

---

## 5. Composants spécifiques ARTFIT

### 5.1 Carte article 3D (mini-sélecteur studio)
Compacte (`72–84px` de haut), vignette CSS/SVG de l'article, nom, prix MAD, micro-badge type (T-shirt, Hoodie, Jean...). État porté marqué par un filet `--pink`, point lumineux actif et glow doux.

### 5.2 Sélecteur de couleur (Swatches + Color Picker)
- Pastilles rondes `30px` (zone cliquable `≥ 36–44px` avec padding) entourées d'un double anneau `#FFFFFF` + halo `--pink` à la sélection.
- Color picker natif stylisé en dernière position (`+` pipette SVG) pour une personnalisation libre en direct sur le modèle 3D.

### 5.3 Sélecteur de taille
Boutons segmentés `S · M · L · XL` (chaussures : `38 · 40 · 42 · 44` pour l'e-commerce, mappés proportionnellement sur l'échelle 3D). La taille ajuste subtilement le volume du vêtement porté sur le mannequin.

### 5.4 Slot d'Outfit Builder
4 emplacements structurés :
1. **Haut** (1 article max : t-shirt, hoodie, chemise, pull, veste)
2. **Bas** (1 article max : pantalon, jean, jupe, short)
3. **Chaussures** (1 paire max : sneakers, chaussures)
4. **Accessoires** (jusqu'à 2 articles simultanés : casquette, sac, lunettes, ceinture/chaîne)

Chaque slot affiche soit un état vide pointillé cliquable (`Choisir un haut`), soit la miniature de l'article porté avec un bouton de sélection pour le personnaliser et une croix de retrait.

### 5.5 Panneau de personnalisation 3D
Applique en temps réel les modifications sur l'article actif sans recharger la scène :
- **Couleur** : palette de 8 teintes mode + picker libre.
- **Finition matériau** : `Mat` (roughness `0.86`, metalness `0.05`), `Brillant` (roughness `0.24`, metalness `0.18`), `Métal Gold` (teinte `#D4AF37`, roughness `0.26`, metalness `0.88`).
- **Motif** : `Uni`, `Rayures` (texture procédurale `CanvasTexture`), `Logo ARTFIT` (marquage poitrine/dos typographique haute netteté).
- **Taille** : `S / M / L / XL` avec ajustement d'échelle précis autour de l'axe de l'article.

### 5.6 Récapitulatif de tenue (« Ma tenue »)
Liste synchronisée avec le mannequin 3D : prix individuel de chaque pièce, sous-total dynamique de la tenue en MAD, action *Retirer*, CTA *Ajouter toute la tenue au panier*, *Sauvegarder la tenue* (`localStorage`), et liste des tenues sauvegardées rechargeables en 1 clic.

---

## 6. Iconographie, imagerie & ton éditorial

### 6.1 Iconographie
- **Exclusivement SVG inline** (`stroke="currentColor"`, `stroke-width="1.6"` à `"1.8"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`).
- Grille `24×24`, tailles standards `16px`, `18px`, `20px`, `24px`.
- **Zéro emoji** utilisé comme icône d'interface.

### 6.2 Imagerie produit
- En l'absence de shooting photo externe, chaque article bénéficie d'une vignette éditoriale générée en SVG/CSS : silhouette couture minimaliste sur dégradé studio assorti au style, éclairage zénithal subtil et pastille couleur reflétant la teinte active.
- Dans le studio 3D, les pièces sont modélisées en géométrie procédurale Three.js lissée (`LatheGeometry`, `ExtrudeGeometry`, `TubeGeometry`, `TorusGeometry`, sphères et cylindres subtilement profilés) avec matériaux PBR (`MeshStandardMaterial`).

### 6.3 Ton éditorial
- **Français contemporain, confiant, concis et mode** — jamais de Lorem ipsum.
- Noms de pièces réalistes et évocateurs (ex. *Hoodie Eclipse Oversize*, *Veste Bomber Nocturne*, *Sneakers Pulse Apex*, *Sac Bandoulière Velours*).
- Verbes d'action clairs : *Créer ma tenue*, *Essayer en 3D*, *Personnaliser*, *Ajouter toute la tenue*.

---

## 7. Responsive & accessibilité

### 7.1 Approche mobile-first & breakpoints

| Breakpoint | Plage | Adaptations clés |
| :--- | :--- | :--- |
| **Mobile** | `375px – 639px` | Grille catalogue 2 col (1 col < 420px), bottom nav fixe, scène 3D `420px` de haut avec gestes tactiles (`touch-action: none` sur le canvas), panneaux empilés |
| **Tablette** | `640px – 1099px` | Grille catalogue 3 col, drawer panier plein côté, scène 3D `500px` de haut |
| **Desktop** | `≥ 1100px` | Header complet sans bottom nav, Studio 3D 3 colonnes (`310px / 1fr / 320px`), catalogue 4 col |

### 7.2 Accessibilité (WCAG AA)
- **Contraste** : texte principal `#FFFFFF` (`17.5:1`), texte secondaire `#C9C0D8` (`10.4:1`), texte muted `#9186A6` (`5.2:1`).
- **Focus visible** : `*:focus-visible { outline: 2px solid var(--pink); outline-offset: 2px; }` préservé partout.
- **Zones tactiles** : tous les boutons, inputs, icônes d'action et onglets mobile ont une cible minimale de `44×44px`.
- **Clavier & ARIA** : `aria-label` sur les boutons icônes, `aria-pressed` sur les filtres/chips/swatches, `aria-modal="true"` et fermeture par `Échap` sur modales et drawer, `role="status"`/`aria-live="polite"` sur les toasts et mises à jour de prix/panier.
- **Respect de la préférence de mouvement** : `@media (prefers-reduced-motion: reduce)` neutralise les transitions lourdes et désactive la rotation auto par défaut.

---

## 8. Variables CSS prêtes à copier

Ce bloc `:root` est strictement identique à celui intégré dans `docs/conception/maquettes/index.html`.

```css
:root {
  /* Couleurs de marque */
  --pink: #EC4899;
  --pink-light: #F472B6;
  --pink-dark: #BE185D;
  --pink-soft: rgba(236, 72, 153, 0.14);

  /* Noir & violets profonds */
  --black: #050507;
  --bg-purple: #1A1028;
  --bg-purple-deep: #110A1C;
  --bg-purple-soft: #2A1940;

  /* Surfaces */
  --surface-0: #0C0814;
  --surface-1: #130B20;
  --surface-2: #1D1230;

  /* Or accent (parcimonie) */
  --gold: #D4AF37;
  --gold-light: #F0D574;
  --gold-soft: rgba(212, 175, 55, 0.14);

  /* Texte */
  --text: #FFFFFF;
  --text-secondary: #C9C0D8;
  --text-muted: #9186A6;

  /* Bordures */
  --border: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);
  --border-pink: rgba(236, 72, 153, 0.48);

  /* Sémantique */
  --success: #34D399;
  --warning: #F59E0B;
  --danger: #FB7185;

  /* Dégradés */
  --grad-brand: linear-gradient(135deg, #EC4899 0%, #9333EA 58%, #5B21B6 100%);
  --grad-studio: radial-gradient(ellipse at 50% 35%, #2D184A 0%, #1A1028 48%, #050507 100%);
  --grad-gold: linear-gradient(135deg, #F0D574 0%, #D4AF37 55%, #A67C1E 100%);
  --grad-glass: linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.015) 100%);

  /* Typographie */
  --font-display: 'Syne', system-ui, sans-serif;
  --font-body: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

  /* Espacements */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;

  /* Rayons */
  --radius-xs: 6px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-pill: 999px;

  /* Ombres & glows */
  --shadow-sm: 0 4px 16px rgba(0, 0, 0, 0.35);
  --shadow-md: 0 12px 32px rgba(0, 0, 0, 0.48);
  --shadow-lg: 0 24px 64px rgba(0, 0, 0, 0.65);
  --glow-pink: 0 0 28px rgba(236, 72, 153, 0.38);
  --glow-pink-soft: 0 8px 24px rgba(236, 72, 153, 0.18);
  --glow-gold: 0 0 22px rgba(212, 175, 55, 0.32);

  /* Layout & transitions */
  --container: 1320px;
  --header-h: 68px;
  --bottom-nav-h: 68px;
  --tap-min: 44px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --t-fast: 160ms var(--ease);
  --t-med: 260ms var(--ease);
}
```
