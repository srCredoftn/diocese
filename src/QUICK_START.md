# 🚀 Quick Start - Archidiocèse de Cotonou

## Démarrage Rapide (5 minutes)

### Pour les Développeurs Frontend

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:3000 (ou le port affiché)
```

**C'est tout !** Le site fonctionne déjà avec des données mockées. Aucun backend requis pour le développement.

---

## Pour les Développeurs Backend

### Étape 1 : Comprendre l'Architecture

Le site utilise **3 systèmes d'événements** :

1. **Événements en Direct** (YouTube, Facebook, etc.)
2. **Événements à Venir** (Calendrier des célébrations)
3. **Actualités Paroissiales** (Publications officielles)

### Étape 2 : Lire la Documentation

📖 **Commencez ici** : [BACKEND_INTEGRATION_CHECKLIST.md](./BACKEND_INTEGRATION_CHECKLIST.md)

Ce fichier contient :
- ✅ Checklist complète d'intégration
- ✅ Tous les endpoints à implémenter
- ✅ Schémas SQL complets
- ✅ Exemples de code
- ✅ Tests recommandés

### Étape 3 : Configuration Supabase

```bash
# 1. Créer un projet sur supabase.com
# 2. Copier les credentials
# 3. Créer .env à la racine

# Fichier .env
REACT_APP_API_URL=https://your-backend-url.com/api
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

### Étape 4 : Créer les Tables

Exécuter le SQL dans Supabase (ordre important) :

1. Fonction `update_updated_at_column()`
2. Table `users`
3. Table `events`
4. Table `upcoming_events`
5. Table `parishes`
6. Table `parish_posts`
7. Tables de relations (attachments, reactions, comments)

📄 **SQL Complet** : Voir [BACKEND_INTEGRATION_CHECKLIST.md](./BACKEND_INTEGRATION_CHECKLIST.md) Section "Tables de Base de Données"

### Étape 5 : Implémenter les Endpoints

**Priorités** :

1. **GET /api/upcoming-events** (affiche les événements à venir)
2. **GET /api/discussions** (affiche les actualités)
3. **POST /api/upcoming-events** (créer événements)
4. **POST /api/discussions** (créer publications)

**Fichiers frontend à mettre à jour** :
- `/lib/api/upcomingEvents.ts` (lignes 28, 77, 104, 145, 188)
- `/lib/api/discussions.ts` (à créer)
- `/lib/api/events.ts` (lignes 28, 64, 90, 133, 178)

### Étape 6 : Tester

```bash
# Avec données mockées (par défaut)
npm run dev

# Avec backend connecté
# 1. Mettre à jour .env
# 2. Décommenter les appels API dans /lib/api/*.ts
# 3. Relancer
npm run dev
```

---

## Structure des Fichiers Importants

```
📦 Projet
├── 📄 BACKEND_INTEGRATION_CHECKLIST.md    ⭐ COMMENCER ICI
├── 📄 BACKEND_ADMIN_REQUIREMENTS.md       📋 Documentation complète
├── 📄 EVENTS_SYSTEM_OVERVIEW.md           🎯 Architecture événements
│
├── 📁 lib/api/                            🔌 Clients API
│   ├── events.ts                          (Événements en direct)
│   ├── upcomingEvents.ts                  (Calendrier)
│   ├── discussions.ts                     (Actualités)
│   └── README.md                          (Documentation API)
│
├── 📁 types/                              📐 Types TypeScript
│   ├── events.ts
│   ├── upcomingEvents.ts
│   └── discussions.ts
│
├── 📁 data/                               💾 Données mockées
│   ├── mockUpcomingEvents.ts
│   └── mockParishDiscussions.ts
│
└── 📁 guidelines/                         📚 Guides détaillés
    ├── UPCOMING_EVENTS_BACKEND.md
    ├── ADMIN_GUIDE.md
    └── YOUTUBE_INTEGRATION.md
```

---

## Systèmes Clés

### 1. Événements à Venir ⭐

**Composant** : `/components/UpcomingEventsCard.tsx`  
**Page** : `/pages/DiscussionsPage.tsx` (ligne 536)  
**API** : `/lib/api/upcomingEvents.ts`  
**Types** : `/types/upcomingEvents.ts`  
**Mock** : `/data/mockUpcomingEvents.ts`  

**Documentation** :
- Guide complet : [UPCOMING_EVENTS_BACKEND.md](./guidelines/UPCOMING_EVENTS_BACKEND.md)
- Composant : [README_UPCOMING_EVENTS.md](./components/README_UPCOMING_EVENTS.md)

**Ce qui fonctionne déjà** :
- ✅ Affichage de 6 événements mockés
- ✅ Design responsive mobile/desktop
- ✅ Tri par date automatique
- ✅ 6 types d'événements avec badges colorés
- ✅ Support événements récurrents

**Ce qu'il faut faire** :
- [ ] Créer table `upcoming_events` dans Supabase
- [ ] Implémenter GET /api/upcoming-events
- [ ] Remplacer données mockées par appels API

---

### 2. Actualités Paroissiales 💬

**Page** : `/pages/DiscussionsPage.tsx`  
**API** : `/lib/api/discussions.ts` (à créer)  
**Types** : `/types/discussions.ts`  
**Mock** : `/data/mockParishDiscussions.ts`  

**Ce qui fonctionne déjà** :
- ✅ Affichage publications avec images
- ✅ Système de réactions (Prier, Amen, J'aime)
- ✅ Commentaires
- ✅ Filtres par catégorie
- ✅ Tri (récent, populaire, réactions)
- ✅ Design optimisé mobile

**Ce qu'il faut faire** :
- [ ] Créer tables `parish_posts`, `post_reactions`, `post_comments`
- [ ] Implémenter GET /api/discussions
- [ ] Implémenter POST /api/discussions/:id/reactions
- [ ] Implémenter POST /api/discussions/:id/comments

---

### 3. Événements en Direct 🎥

**Composant** : `/components/EventsCarousel.tsx`  
**API** : `/lib/api/events.ts`  
**Types** : `/types/events.ts`  

**Plateformes supportées** :
- ✅ YouTube Live
- ✅ Facebook Live
- ✅ TikTok Live
- ✅ Zoom
- ✅ Liens directs

**Ce qu'il faut faire** :
- [ ] Créer table `events`
- [ ] Implémenter GET /api/events
- [ ] Implémenter POST /api/events (Admin)

---

## Responsive Design Mobile 📱

**Optimisations implémentées** :

✅ **Breakpoints personnalisés** :
- `xs`: 475px (très petits écrans)
- `sm`: 640px (smartphones)
- `md`: 768px (tablettes)
- `lg`: 1024px (desktop)

✅ **Classes Tailwind adaptatives** :
```css
p-4 sm:p-6                    /* Padding adaptatif */
text-xs sm:text-sm md:text-base  /* Taille texte */
flex-col sm:flex-row          /* Layout */
hidden sm:inline              /* Visibilité */
gap-1 sm:gap-2                /* Espacement */
```

✅ **Composants optimisés** :
- En-têtes de cartes compacts
- Boutons avec icônes seules sur mobile
- Images redimensionnées
- Statistiques en colonne sur mobile

**Fichier CSS** : `/styles/globals.css` (lignes 260-275)

---

## Tests Rapides

### Tester le Site (Frontend)

```bash
npm run dev
```

Vérifier :
- ✅ Page d'accueil s'affiche
- ✅ MegaMenu fonctionne au survol
- ✅ Menu mobile fonctionne (< 1024px)
- ✅ Événements à venir s'affichent
- ✅ Actualités s'affichent
- ✅ Site responsive sur mobile

### Tester une Intégration Backend

```typescript
// Dans /lib/api/upcomingEvents.ts
export async function getUpcomingEvents() {
  // AVANT (mock)
  return { success: true, data: mockUpcomingEvents };
  
  // APRÈS (backend)
  const response = await fetch(`${API_BASE_URL}/upcoming-events`);
  return await response.json();
}
```

---

## Commandes Utiles

```bash
# Développement
npm run dev              # Lancer le serveur de dev
npm run build            # Build de production
npm run preview          # Prévisualiser le build

# Vérifications
npm run type-check       # Vérifier les types TypeScript
npm run lint             # Vérifier le code
```

---

## Ressources Utiles

### Documentation Principale
| Document | Description |
|----------|-------------|
| [BACKEND_INTEGRATION_CHECKLIST.md](./BACKEND_INTEGRATION_CHECKLIST.md) | ⭐ Guide complet d'intégration |
| [BACKEND_ADMIN_REQUIREMENTS.md](./BACKEND_ADMIN_REQUIREMENTS.md) | Documentation technique complète |
| [EVENTS_SYSTEM_OVERVIEW.md](./EVENTS_SYSTEM_OVERVIEW.md) | Vue d'ensemble système événements |

### Guides Spécifiques
| Guide | Sujet |
|-------|-------|
| [UPCOMING_EVENTS_BACKEND.md](./guidelines/UPCOMING_EVENTS_BACKEND.md) | Événements à venir |
| [MENU_BACKEND_INTEGRATION.md](./config/MENU_BACKEND_INTEGRATION.md) | Navigation & MegaMenu |
| [ADMIN_GUIDE.md](./guidelines/ADMIN_GUIDE.md) | Guide administrateur |
| [YOUTUBE_INTEGRATION.md](./guidelines/YOUTUBE_INTEGRATION.md) | Intégration YouTube |

### Exemples de Code
- **Données mockées** : `/data/mockUpcomingEvents.ts`
- **Types complets** : `/types/upcomingEvents.ts`
- **Composant exemple** : `/components/UpcomingEventsCard.tsx`

---

## Support & Questions

### En cas de problème

1. **Vérifier les types** dans `/types/`
2. **Consulter les mocks** dans `/data/`
3. **Lire la documentation** correspondante
4. **Comparer avec les exemples** fournis

### Fichiers de Log

Les erreurs frontend s'affichent dans :
- Console du navigateur (F12)
- Terminal où tourne `npm run dev`

---

## Prochaines Étapes

### Pour le Frontend
- [x] ✅ Design responsive
- [x] ✅ Composants tous créés
- [x] ✅ Données mockées fonctionnelles
- [x] ✅ Navigation complète
- [ ] Tests unitaires (optionnel)

### Pour le Backend
- [ ] Configuration Supabase
- [ ] Création des tables
- [ ] Implémentation des endpoints
- [ ] Tests d'intégration
- [ ] Déploiement

### Pour la Production
- [ ] Migration des données mockées
- [ ] Formation des administrateurs
- [ ] Tests utilisateurs
- [ ] Optimisations SEO
- [ ] Mise en ligne

---

**Bon développement ! 🚀**

Pour toute question, référez-vous aux documentations listées ci-dessus.
