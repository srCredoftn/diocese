# 🧭 Guide du Système de Menu - Archidiocèse de Cotonou

## 📋 Vue d'ensemble

Le site de l'Archidiocèse de Cotonou utilise un **système de menu centralisé** qui synchronise automatiquement la navigation desktop (MegaMenu) et mobile.

### ✨ Avantages de ce système

- ✅ **Une seule source de vérité** : Un fichier contrôle tous les menus
- ✅ **Synchronisation automatique** : Desktop et mobile toujours cohérents
- ✅ **Facile à maintenir** : Modification en un seul endroit
- ✅ **Prêt pour le backend** : Structure compatible avec une API
- ✅ **Type-safe** : TypeScript garantit la validité des données

---

## 🗂️ Fichiers importants

| Fichier | Rôle | Modification |
|---------|------|--------------|
| `/config/menuStructure.ts` | ⭐ **Structure du menu** | Toujours modifier ici |
| `/components/layout/MegaMenu.tsx` | Navigation desktop | Ne pas modifier directement |
| `/components/layout/Header.tsx` | Navigation mobile | Ne pas modifier directement |
| `/config/MENU_BACKEND_INTEGRATION.md` | Documentation API | Lire pour intégration backend |
| `/config/menuStructure.example.ts` | Exemples d'API | Référence pour le backend |
| `/config/menuStructure.test.md` | Tests de validation | Checklist après modifications |

---

## 🚀 Quick Start

### Ajouter une nouvelle page au site

**1️⃣ Modifier la structure du menu**

Ouvrir `/config/menuStructure.ts` et ajouter :

```typescript
export const menuStructure: MenuItem[] = [
  // ... menus existants ...
  
  // Votre nouvelle section
  {
    label: "Ma Nouvelle Section",
    href: "/ma-section",
    description: "Description pour le MegaMenu",
    image: "https://example.com/image.jpg",
    categories: [
      "Sous-section 1",
      "Sous-section 2",
      {
        label: "Sous-section avec items",
        subItems: [
          { label: "Item 1", href: "/ma-section/item-1" },
          { label: "Item 2", href: "/ma-section/item-2" }
        ]
      }
    ]
  }
];
```

**2️⃣ Ajouter la couleur (MegaMenu uniquement)**

Dans `/components/layout/MegaMenu.tsx`, ajouter :

```typescript
const colorMapping: { [key: string]: string } = {
  // ... couleurs existantes ...
  "Ma Nouvelle Section": "#FF5733"  // Votre couleur
};
```

**3️⃣ Créer la page**

Créer `/pages/MaSectionPage.tsx`

**4️⃣ Ajouter la route**

Dans `/App.tsx`, ajouter :

```typescript
<Route path="/ma-section" element={<MaSectionPage />} />
```

**5️⃣ Tester**

- ✅ La section apparaît dans le MegaMenu
- ✅ La section apparaît dans le menu mobile
- ✅ Le clic ouvre la bonne page
- ✅ Le breadcrumb fonctionne (mobile)

---

## 📱 Comportement du Menu Mobile

### Navigation par pages empilées

Le menu mobile utilise une navigation type "drill-down" :

```
Page 1: Accueil > Archevêque, Paroisses, Services...
        ↓ (clic sur "Archevêque")
Page 2: Accueil > Archevêque > Biographie, Publications...
        ↓ (clic sur "Publications")
Page 3: Accueil > Archevêque > Publications > Lettres pastorales, Homélies...
```

### Features

- 📍 **Breadcrumb** en haut : Affiche le chemin complet
- ↩️ **Bouton Retour** : Remonte d'un niveau
- 🔗 **Breadcrumb cliquable** : Retour direct à n'importe quel niveau
- 🎨 **Animations fluides** : Transitions entre les pages
- 📸 **Carousel d'images** : Au-dessus du menu

---

## 🖥️ Comportement du MegaMenu (Desktop)

### Structure en 3 colonnes

```
┌──────────────────────────────────────────────────────────┐
│ Colonne 1          │ Colonne 2              │ Colonne 3   │
│ (Image 4:3)        │ (Catégories)           │ (Sous-items)│
│                    │                        │             │
│  [Image de la      │  • Biographie          │             │
│   catégorie]       │  • Photos              │             │
│                    │  • Publications ───────>│ • Lettres   │
│                    │  • Discours            │ • Homélies  │
│                    │  • Visites             │             │
└──────────────────────────────────────────────────────────┘
```

### Features

- 🎨 **Couleur unique** par section
- 🖼️ **Image en ratio 4:3** (standardisée)
- 🎯 **Hover effects** élégants
- ⚡ **Ouverture instantanée** au survol
- 🔄 **Fermeture automatique** en quittant

---

## 📊 Niveaux de navigation supportés

### Niveau 1 : Catégories principales

```typescript
{
  label: "Archevêque",
  href: "/archeveque"
}
```

**Affichage :**
- MegaMenu : Onglet dans la barre de navigation
- Mobile : Item dans la liste principale

### Niveau 2 : Sous-catégories

```typescript
{
  label: "Archevêque",
  categories: [
    "Biographie",      // Simple
    "Armoiries"
  ]
}
```

**Affichage :**
- MegaMenu : Liste dans la colonne 2
- Mobile : Liste dans la page de la catégorie

### Niveau 3 : Sous-items

```typescript
{
  label: "Archevêque",
  categories: [
    {
      label: "Publications",
      subItems: [
        { label: "Lettres", href: "#" },
        { label: "Homélies", href: "#" }
      ]
    }
  ]
}
```

**Affichage :**
- MegaMenu : Liste dans la colonne 3 (au hover)
- Mobile : Nouvelle page avec breadcrumb

---

## 🎨 Couleurs des sections

Les couleurs sont définies dans `/components/layout/MegaMenu.tsx` :

| Section | Couleur | Hex |
|---------|---------|-----|
| Archevêque | Bleu principal | `#2596be` |
| Paroisses | Bleu clair | `#62b3d1` |
| Aumônerie | Vert | `#4CAF50` |
| Institutions | Orange | `#FF9800` |
| Enseignements | Violet | `#9C27B0` |
| Communautés | Rose | `#E91E63` |
| Nécrologie | Gris | `#607D8B` |
| Nos Services | Cyan | `#00BCD4` |

**Pour ajouter une couleur :**
Modifier `colorMapping` dans `MegaMenu.tsx`

---

## 🔄 Intégration Backend (Future)

### Étapes pour migrer vers une API

**1. Backend crée l'endpoint** : `/api/menu/structure`

**2. Structure JSON attendue** :
```json
{
  "success": true,
  "data": {
    "menuStructure": [...],
    "lastUpdated": "2025-11-04T12:00:00Z"
  }
}
```

**3. Frontend modifie `menuStructure.ts`** :
```typescript
import { loadMenuStructureFromAPI } from './menuStructure.example';

export let menuStructure = await loadMenuStructureFromAPI();
```

**4. Ajouter un système de cache** (localStorage ou React Query)

**5. Tester sur tous les environnements**

📖 **Documentation complète** : `/config/MENU_BACKEND_INTEGRATION.md`

---

## 🧪 Tests et validation

Avant de déployer des modifications du menu :

### Checklist de validation

1. ✅ Toutes les sections apparaissent dans le MegaMenu
2. ✅ Toutes les sections apparaissent dans le menu mobile
3. ✅ Les liens fonctionnent (pas de 404)
4. ✅ Le breadcrumb affiche le bon chemin
5. ✅ Les images s'affichent correctement
6. ✅ Les animations sont fluides
7. ✅ Le menu se ferme correctement
8. ✅ Responsive sur tous les écrans

📋 **Checklist complète** : `/config/menuStructure.test.md`

---

## ⚠️ Points d'attention

### À FAIRE ✅

- ✅ Toujours modifier le menu dans `/config/menuStructure.ts`
- ✅ Tester sur desktop ET mobile après chaque modification
- ✅ Vérifier que toutes les pages existent avant d'ajouter un lien
- ✅ Optimiser les images (ratio 4:3, max 500KB)
- ✅ Utiliser des labels courts et clairs
- ✅ Respecter la limite de 3 niveaux

### À NE PAS FAIRE ❌

- ❌ NE PAS modifier directement `MegaMenu.tsx` ou `Header.tsx`
- ❌ NE PAS créer plus de 3 niveaux de navigation
- ❌ NE PAS utiliser d'images trop lourdes
- ❌ NE PAS créer de doublons de labels
- ❌ NE PAS oublier de tester le menu mobile
- ❌ NE PAS hardcoder les menus dans les composants

---

## 🐛 Dépannage

### Problème : Une section n'apparaît pas

**Vérifier :**
1. La section est bien dans `menuStructure.ts`
2. Le label est unique
3. La syntaxe TypeScript est correcte
4. La couleur est définie dans `colorMapping` (MegaMenu)

### Problème : Les sous-items ne s'affichent pas

**Vérifier :**
1. La structure `{ label: "...", subItems: [...] }`
2. Chaque subItem a bien `label` et `href`
3. Le 3ème niveau n'a pas de 4ème niveau

### Problème : Le breadcrumb ne fonctionne pas

**Vérifier :**
1. Le label du parent correspond exactement
2. La navigation stack est correctement mise à jour
3. Le breadcrumb est activé (`navigationStack.length > 1`)

### Problème : Les images ne s'affichent pas

**Vérifier :**
1. Les URLs sont valides et accessibles
2. Les images existent bien
3. Le format est supporté (JPG, PNG, WebP)
4. La taille n'est pas trop grande

---

## 📞 Support

Pour toute question ou problème :

1. **Consulter la documentation** dans `/config/`
2. **Vérifier les tests** dans `/config/menuStructure.test.md`
3. **Voir les exemples** dans `/config/menuStructure.example.ts`
4. **Contacter l'équipe développement**

---

## 📝 Changelog

### Version 1.0 (04/11/2025)
- ✅ Structure centralisée créée
- ✅ MegaMenu et menu mobile synchronisés
- ✅ Breadcrumb mobile implémenté
- ✅ Navigation par pages (drill-down)
- ✅ Documentation complète
- ✅ Prêt pour intégration backend

---

**Dernière mise à jour** : 04 novembre 2025  
**Version** : 1.0  
**Mainteneurs** : Équipe Développement Archidiocèse de Cotonou
