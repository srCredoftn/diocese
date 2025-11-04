# Guide d'Intégration Backend - Structure du Menu

## Vue d'ensemble

Le site utilise une **structure de menu centralisée** définie dans `/config/menuStructure.ts`. Cette structure est automatiquement utilisée par :

- ✅ **MegaMenu** (navigation desktop)
- ✅ **Menu Mobile** (navigation mobile/tablette)

## Emplacement du fichier

```
/config/menuStructure.ts
```

## Structure de données TypeScript

```typescript
export interface MenuItem {
  label: string;              // Nom de la catégorie principale
  href?: string;              // URL de la page (optionnel)
  description?: string;       // Description pour le MegaMenu
  image?: string;             // URL de l'image pour le MegaMenu
  categories?: (string | CategoryWithSubItems)[];  // Sous-catégories
}

export interface CategoryWithSubItems {
  label: string;              // Nom de la sous-catégorie
  href?: string;              // URL de la page
  subItems: SubItem[];        // Liste des sous-items (3ème niveau)
}

export interface SubItem {
  label: string;              // Nom du sous-item
  href: string;               // URL de la page
}
```

## Exemple de structure JSON (pour API backend)

```json
{
  "menuStructure": [
    {
      "label": "Archevêque",
      "href": "/archeveque",
      "description": "Découvrez notre Archevêque",
      "image": "https://example.com/image-archeveque.jpg",
      "categories": [
        "Biographie",
        "Armoiries et Photos",
        {
          "label": "Publications",
          "subItems": [
            { "label": "Lettres pastorales", "href": "#" },
            { "label": "Homélies et catéchèses", "href": "#" }
          ]
        },
        "Discours et Autres"
      ]
    },
    {
      "label": "Paroisses",
      "href": "/paroisses",
      "description": "Nos paroisses diocésaines",
      "image": "https://example.com/image-paroisses.jpg",
      "categories": [
        "Paroisse Saint Paul",
        "Paroisse Sainte Marie"
      ]
    }
  ]
}
```

## Comment ajouter une nouvelle page depuis le backend

### Option 1 : Modification du fichier menuStructure.ts (Développement)

1. Ouvrir `/config/menuStructure.ts`
2. Ajouter un nouvel objet dans le tableau `menuStructure`
3. La page apparaîtra automatiquement dans tous les menus

### Option 2 : API Backend (Production)

Le backend devra :

1. **Créer un endpoint API** : `/api/menu/structure`
2. **Retourner la structure du menu** au format JSON
3. **Modifier le fichier** `/config/menuStructure.ts` pour qu'il charge depuis l'API :

```typescript
// FUTURE IMPLEMENTATION
export async function loadMenuStructure(): Promise<MenuItem[]> {
  const response = await fetch('/api/menu/structure');
  const data = await response.json();
  return data.menuStructure;
}
```

## Mapping des couleurs (MegaMenu uniquement)

Le MegaMenu utilise des couleurs spécifiques pour chaque section. Ces couleurs sont définies dans `/components/layout/MegaMenu.tsx` :

```typescript
const colorMapping: { [key: string]: string } = {
  "Archevêque": "#2596be",
  "Paroisses": "#62b3d1",
  "Aumônerie": "#4CAF50",
  "Institutions": "#FF9800",
  "Enseignements": "#9C27B0",
  "Communautés": "#E91E63",
  "Nécrologie": "#607D8B",
  "Nos Services": "#00BCD4"
};
```

**Pour ajouter une nouvelle couleur :**
- Ajouter le mapping dans `colorMapping`
- OU ajouter un champ `color` dans l'API JSON

## Niveaux de navigation

Le système supporte **3 niveaux** de navigation :

### Niveau 1 : Catégories principales
```typescript
{
  label: "Archevêque",
  href: "/archeveque"
}
```

### Niveau 2 : Sous-catégories
```typescript
{
  label: "Archevêque",
  categories: [
    "Biographie",           // Simple lien
    "Armoiries et Photos"
  ]
}
```

### Niveau 3 : Sous-items
```typescript
{
  label: "Archevêque",
  categories: [
    {
      label: "Publications",  // Catégorie avec sous-items
      subItems: [
        { label: "Lettres pastorales", href: "#" },
        { label: "Homélies et catéchèses", href: "#" }
      ]
    }
  ]
}
```

## Comportement du Menu Mobile

Le menu mobile utilise une **navigation par pages empilées** :

1. **Page 1** : Liste des catégories principales (Archevêque, Paroisses, etc.)
2. **Page 2** : Liste des sous-catégories (Biographie, Publications, etc.)
3. **Page 3** : Liste des sous-items (Lettres pastorales, Homélies, etc.)

**Features :**
- ✅ Breadcrumb en haut pour voir le chemin
- ✅ Bouton "Retour" pour remonter d'un niveau
- ✅ Animations fluides entre les pages

## Comportement du MegaMenu (Desktop)

Le MegaMenu affiche :

- **Colonne 1** : Image de la catégorie (4:3 ratio)
- **Colonne 2** : Liste des sous-catégories
- **Colonne 3** : Sous-items si présents

## Tests après modification

Après avoir ajouté une nouvelle page dans `menuStructure.ts`, vérifier :

1. ✅ La page apparaît dans le **MegaMenu** (desktop)
2. ✅ La page apparaît dans le **Menu Mobile** (mobile/tablette)
3. ✅ Le **breadcrumb** fonctionne correctement (menu mobile)
4. ✅ Les **liens** pointent vers les bonnes URLs
5. ✅ L'**image** s'affiche correctement (MegaMenu)

## Exemple complet d'ajout d'une nouvelle section

```typescript
// Dans /config/menuStructure.ts
{
  label: "Actualités",                    // Nouvelle section
  href: "/actualites",
  description: "Les dernières nouvelles",
  image: "https://example.com/news.jpg",
  categories: [
    "Articles récents",
    "Événements à venir",
    {
      label: "Archives",
      subItems: [
        { label: "2024", href: "/actualites/2024" },
        { label: "2023", href: "/actualites/2023" }
      ]
    }
  ]
}
```

Cette nouvelle section apparaîtra automatiquement dans :
- ✅ Le MegaMenu comme 9ème onglet
- ✅ Le menu mobile comme 9ème option
- ✅ Avec toutes les fonctionnalités (breadcrumb, navigation, etc.)

## Contact Développement

Pour toute question sur l'intégration backend, consulter :
- `/config/menuStructure.ts` - Structure actuelle
- `/components/layout/MegaMenu.tsx` - Composant desktop
- `/components/layout/Header.tsx` - Composant mobile
