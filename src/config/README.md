# Configuration du Site - Archidiocèse de Cotonou

## 📁 Fichiers de configuration

### `site.ts`
Configuration générale du site (métadonnées, informations de contact, etc.)

### `menuStructure.ts` ⭐ **IMPORTANT**
**Structure centralisée de la navigation du site**

Ce fichier contrôle :
- ✅ Le **MegaMenu** (navigation desktop)
- ✅ Le **Menu Mobile** (navigation mobile/tablette)

**Pour ajouter une nouvelle page au site :**
1. Ouvrir `/config/menuStructure.ts`
2. Ajouter un nouvel objet dans le tableau `menuStructure`
3. La page apparaîtra **automatiquement** dans tous les menus !

**Exemple :**
```typescript
{
  label: "Nouvelle Section",
  href: "/nouvelle-section",
  description: "Description de la section",
  image: "https://example.com/image.jpg",
  categories: [
    "Sous-catégorie 1",
    "Sous-catégorie 2"
  ]
}
```

## 📖 Documentation

- **`MENU_BACKEND_INTEGRATION.md`** : Guide complet pour l'intégration backend
  - Format de données attendu
  - Structure JSON pour l'API
  - Exemples d'utilisation
  - Tests après modification

## 🔄 Workflow de développement

### Pour ajouter une page manuellement (Frontend)
1. Modifier `/config/menuStructure.ts`
2. Créer la page dans `/pages/`
3. Ajouter la route dans `/App.tsx`
4. Vérifier que la page apparaît dans les menus

### Pour intégrer avec le backend (API)
1. Lire `/config/MENU_BACKEND_INTEGRATION.md`
2. Créer l'endpoint API `/api/menu/structure`
3. Modifier `menuStructure.ts` pour charger depuis l'API
4. Tester la synchronisation automatique

## ⚡ Avantages de cette approche

- **Un seul fichier à modifier** pour mettre à jour tous les menus
- **Cohérence garantie** entre desktop et mobile
- **Facile à tester** : modification instantanée
- **Prêt pour le backend** : structure déjà définie
- **Type-safe** : TypeScript garantit la validité des données

## 🎯 Prochaines étapes

1. ✅ Structure de menu centralisée créée
2. ⏳ Intégration avec l'API backend
3. ⏳ Interface d'administration pour gérer le menu
4. ⏳ Génération automatique des pages

## 📝 Notes importantes

- Ne **jamais** coder en dur les menus dans les composants
- Toujours utiliser `menuStructure` depuis `/config/menuStructure.ts`
- Les couleurs du MegaMenu sont définies dans `MegaMenu.tsx`
- Le menu supporte 3 niveaux de navigation maximum
