# Tests de validation de la structure du menu

## Checklist de validation manuelle

Après toute modification de `/config/menuStructure.ts`, vérifier les points suivants :

### ✅ Structure des données

- [ ] Tous les items ont un `label` non vide
- [ ] Les URLs (`href`) sont valides et commencent par `/` ou `http`
- [ ] Les images ont des URLs valides
- [ ] Les descriptions sont présentes pour le MegaMenu
- [ ] Pas de doublons de labels au même niveau
- [ ] Maximum 3 niveaux de profondeur

### ✅ MegaMenu (Desktop)

- [ ] Toutes les sections apparaissent dans la barre de navigation
- [ ] Le hover sur une section affiche le dropdown correct
- [ ] Les images s'affichent avec le bon ratio (4:3)
- [ ] Les sous-catégories sont cliquables
- [ ] Les sous-items (3ème niveau) s'affichent correctement
- [ ] Les couleurs sont appropriées pour chaque section
- [ ] La fermeture du menu fonctionne correctement
- [ ] Les transitions sont fluides

### ✅ Menu Mobile

- [ ] Le bouton "MENU" ouvre le drawer
- [ ] La liste des catégories principales s'affiche
- [ ] Le clic sur une catégorie ouvre la page suivante
- [ ] Le bouton "Retour" fonctionne
- [ ] Le breadcrumb affiche le bon chemin
- [ ] Le breadcrumb est cliquable pour revenir en arrière
- [ ] Les sous-items (3ème niveau) s'affichent dans une nouvelle page
- [ ] Le carousel d'images s'affiche correctement
- [ ] Le scroll fonctionne sur toutes les pages
- [ ] La fermeture du menu fonctionne

### ✅ Navigation

- [ ] Les liens internes (`/archeveque`) fonctionnent
- [ ] Les ancres (`#biographie`) fonctionnent
- [ ] Les pages existent pour tous les liens
- [ ] Pas de liens cassés (404)
- [ ] Les redirections fonctionnent correctement

### ✅ Responsive

- [ ] Desktop (>1280px) : MegaMenu visible
- [ ] Tablette (768px-1279px) : Menu mobile activé
- [ ] Mobile (<768px) : Menu mobile optimisé
- [ ] Les images s'adaptent à la taille de l'écran
- [ ] Le texte est lisible sur tous les écrans

### ✅ Performance

- [ ] Le menu se charge rapidement (<100ms)
- [ ] Les images sont optimisées
- [ ] Pas de lag lors des animations
- [ ] Le cache fonctionne correctement

## Tests automatisés (à implémenter)

```typescript
describe('Menu Structure Validation', () => {
  
  test('All menu items have required fields', () => {
    menuStructure.forEach(item => {
      expect(item.label).toBeTruthy();
      expect(typeof item.label).toBe('string');
    });
  });
  
  test('No duplicate labels at same level', () => {
    const labels = menuStructure.map(item => item.label);
    const uniqueLabels = new Set(labels);
    expect(labels.length).toBe(uniqueLabels.size);
  });
  
  test('URLs are valid', () => {
    menuStructure.forEach(item => {
      if (item.href) {
        expect(
          item.href.startsWith('/') || 
          item.href.startsWith('http')
        ).toBe(true);
      }
    });
  });
  
  test('Max 3 levels of nesting', () => {
    menuStructure.forEach(item => {
      if (item.categories) {
        item.categories.forEach(cat => {
          if (typeof cat === 'object' && 'subItems' in cat) {
            // 3ème niveau détecté - OK
            expect(cat.subItems).toBeDefined();
            
            // Vérifier qu'il n'y a pas de 4ème niveau
            cat.subItems.forEach(subItem => {
              expect(subItem).not.toHaveProperty('subItems');
            });
          }
        });
      }
    });
  });
  
  test('Images have valid URLs', () => {
    menuStructure.forEach(item => {
      if (item.image) {
        expect(item.image.startsWith('http')).toBe(true);
      }
    });
  });
  
});
```

## Validation de la cohérence

### Vérifier que toutes les pages référencées existent

```bash
# Liste des pages référencées dans le menu
/
/archeveque
/paroisses
/services

# Vérifier que les fichiers existent
ls -la pages/ArchbishopPage.tsx
ls -la pages/ParishesPage.tsx
ls -la pages/ServicesPage.tsx
```

### Vérifier que les routes sont définies

```typescript
// Dans App.tsx, vérifier que toutes les routes existent
<Route path="/" element={<HomePage />} />
<Route path="/archeveque" element={<ArchbishopPage />} />
<Route path="/paroisses" element={<ParishesPage />} />
<Route path="/services" element={<ServicesPage />} />
```

## Problèmes courants et solutions

### Problème : Une section n'apparaît pas dans le MegaMenu
**Solution** : Vérifier que le `colorMapping` contient une entrée pour cette section dans `/components/layout/MegaMenu.tsx`

### Problème : Le breadcrumb ne s'affiche pas
**Solution** : Vérifier que `navigationStack.length > 1` dans le menu mobile

### Problème : Les images ne s'affichent pas
**Solution** : Vérifier que les URLs des images sont valides et accessibles

### Problème : Le menu mobile ne se ferme pas
**Solution** : Vérifier que `onClose()` est bien appelé dans tous les cas

### Problème : Les sous-items ne s'affichent pas
**Solution** : Vérifier la structure `{ label: "...", subItems: [...] }` dans `menuStructure.ts`

## Rapport de test

Date : _______________________

Testeur : _______________________

| Test | Résultat | Remarques |
|------|----------|-----------|
| Structure des données | ☐ OK ☐ KO | |
| MegaMenu Desktop | ☐ OK ☐ KO | |
| Menu Mobile | ☐ OK ☐ KO | |
| Navigation | ☐ OK ☐ KO | |
| Responsive | ☐ OK ☐ KO | |
| Performance | ☐ OK ☐ KO | |

**Bugs identifiés :**

1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

**Actions à prendre :**

1. _______________________________________________
2. _______________________________________________
3. _______________________________________________
