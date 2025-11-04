# ✅ Checklist d'Intégration Backend - Archidiocèse de Cotonou

## Vue d'ensemble

Ce document fournit une **checklist complète** pour intégrer le backend au site de l'Archidiocèse de Cotonou. Tous les composants frontend sont prêts et n'attendent que la connexion au backend.

---

## 📋 CHECKLIST GLOBALE

### Phase 1 : Configuration de Base
- [ ] Créer un projet Supabase
- [ ] Configurer les variables d'environnement (`.env`)
- [ ] Installer les dépendances nécessaires
- [ ] Créer la structure de base de données
- [ ] Configurer l'authentification

### Phase 2 : Événements en Direct
- [ ] Créer la table `events`
- [ ] Implémenter les endpoints API (GET, POST, PUT, DELETE)
- [ ] Configurer Row Level Security (RLS)
- [ ] Tester les appels API depuis le frontend
- [ ] Mettre à jour `/lib/api/events.ts` avec les vrais endpoints

### Phase 3 : Événements à Venir
- [ ] Créer la table `upcoming_events`
- [ ] Implémenter les endpoints API (GET, POST, PUT, DELETE)
- [ ] Configurer les permissions (Admin + Paroisse)
- [ ] Tester avec le composant `UpcomingEventsCard`
- [ ] Mettre à jour `/lib/api/upcomingEvents.ts`

### Phase 4 : Actualités Paroissiales
- [ ] Créer les tables `parish_posts`, `post_attachments`, `post_reactions`, `post_comments`
- [ ] Implémenter les endpoints pour publications
- [ ] Implémenter les endpoints pour commentaires
- [ ] Implémenter les endpoints pour réactions
- [ ] Tester avec `DiscussionsPage`
- [ ] Mettre à jour `/lib/api/discussions.ts`

### Phase 5 : Navigation & Menu
- [ ] Créer la table `menu_structure`
- [ ] Implémenter l'endpoint GET pour récupérer le menu
- [ ] Implémenter les endpoints Admin pour modifier le menu
- [ ] Tester le MegaMenu et menu mobile
- [ ] Configurer le cache pour performances

### Phase 6 : Tests & Optimisations
- [ ] Tester toutes les fonctionnalités sur desktop
- [ ] Tester toutes les fonctionnalités sur mobile
- [ ] Vérifier les performances (temps de chargement)
- [ ] Optimiser les requêtes SQL
- [ ] Configurer le CDN pour les images
- [ ] Implémenter la mise en cache

### Phase 7 : Déploiement
- [ ] Configurer l'environnement de production
- [ ] Migrer les données mockées vers production
- [ ] Tester en environnement de production
- [ ] Former les administrateurs
- [ ] Mettre en production

---

## 🔌 ENDPOINTS À IMPLÉMENTER

### 1. Événements en Direct (Section 0.1-0.7)

| Méthode | Endpoint | Description | Auth | Frontend File |
|---------|----------|-------------|------|---------------|
| GET | `/api/events` | Liste des événements | ❌ | `/lib/api/events.ts:28` |
| GET | `/api/events/:id` | Détails d'un événement | ❌ | `/lib/api/events.ts:64` |
| POST | `/api/events` | Créer un événement | ✅ Admin | `/lib/api/events.ts:90` |
| PUT | `/api/events/:id` | Modifier un événement | ✅ Admin | `/lib/api/events.ts:133` |
| DELETE | `/api/events/:id` | Supprimer un événement | ✅ Admin | `/lib/api/events.ts:178` |

**Documentation** : `/BACKEND_ADMIN_REQUIREMENTS.md` Section 0

**Fichiers concernés** :
- Frontend : `/lib/api/events.ts`
- Types : `/types/events.ts`
- Composant : `/components/EventsCarousel.tsx`

---

### 2. Événements à Venir (Section 0.8)

| Méthode | Endpoint | Description | Auth | Frontend File |
|---------|----------|-------------|------|---------------|
| GET | `/api/upcoming-events` | Calendrier des célébrations | ❌ | `/lib/api/upcomingEvents.ts:28` |
| GET | `/api/upcoming-events/:id` | Détails événement | ❌ | `/lib/api/upcomingEvents.ts:77` |
| POST | `/api/upcoming-events` | Créer événement | ✅ Admin/Parish | `/lib/api/upcomingEvents.ts:104` |
| PUT | `/api/upcoming-events/:id` | Modifier événement | ✅ Admin/Parish | `/lib/api/upcomingEvents.ts:145` |
| DELETE | `/api/upcoming-events/:id` | Supprimer événement | ✅ Admin | `/lib/api/upcomingEvents.ts:188` |

**Documentation Détaillée** : `/guidelines/UPCOMING_EVENTS_BACKEND.md`

**Fichiers concernés** :
- Frontend : `/lib/api/upcomingEvents.ts`
- Types : `/types/upcomingEvents.ts`
- Composant : `/components/UpcomingEventsCard.tsx`
- Données mock : `/data/mockUpcomingEvents.ts`
- Page : `/pages/DiscussionsPage.tsx` (ligne 536)

---

### 3. Actualités Paroissiales (Section 0.9)

| Méthode | Endpoint | Description | Auth | Frontend File |
|---------|----------|-------------|------|---------------|
| GET | `/api/discussions` | Liste des publications | ❌ | `/lib/api/discussions.ts` |
| GET | `/api/discussions/:id` | Détails publication | ❌ | `/lib/api/discussions.ts` |
| POST | `/api/discussions` | Créer publication | ✅ Admin/Parish | `/lib/api/discussions.ts` |
| PUT | `/api/discussions/:id` | Modifier publication | ✅ Admin/Parish | `/lib/api/discussions.ts` |
| DELETE | `/api/discussions/:id` | Supprimer publication | ✅ Admin | `/lib/api/discussions.ts` |
| POST | `/api/discussions/:id/comments` | Ajouter commentaire | ✅ User | `/lib/api/discussions.ts` |
| POST | `/api/discussions/:id/reactions` | Ajouter réaction | ✅ User | `/lib/api/discussions.ts` |

**Fichiers concernés** :
- Frontend : `/lib/api/discussions.ts` (à créer ou mettre à jour)
- Types : `/types/discussions.ts`
- Composant : `/pages/DiscussionsPage.tsx`
- Données mock : `/data/mockParishDiscussions.ts`

---

### 4. Navigation & Menu (Section 1)

| Méthode | Endpoint | Description | Auth |
|---------|----------|-------------|------|
| GET | `/api/menu/structure` | Structure complète du menu | ❌ |
| PUT | `/api/menu/structure` | Mettre à jour structure | ✅ Admin |
| POST | `/api/menu/item` | Ajouter item au menu | ✅ Admin |
| PUT | `/api/menu/item/:id` | Modifier item | ✅ Admin |
| DELETE | `/api/menu/item/:id` | Supprimer item | ✅ Admin |

**Documentation** : `/config/MENU_BACKEND_INTEGRATION.md`

**Fichiers concernés** :
- Config : `/config/menuStructure.ts`
- Composants : `/components/layout/MegaMenu.tsx`, `/components/layout/Header.tsx`

---

## 📦 TABLES DE BASE DE DONNÉES

### Schéma SQL Complet

Exécuter dans cet ordre :

#### 1. Fonction utilitaire (utilisée par tous les triggers)
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';
```

#### 2. Table des utilisateurs/admins
```sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role VARCHAR(50) CHECK (role IN ('admin', 'parish', 'user')) DEFAULT 'user',
  parish_id INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### 3. Événements en direct
```sql
CREATE TABLE events (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('upcoming', 'live', 'past')),
  date TIMESTAMPTZ NOT NULL,
  time TEXT NOT NULL,
  image TEXT NOT NULL,
  link TEXT,
  platform TEXT CHECK (platform IN ('youtube', 'zoom', 'facebook', 'tiktok', 'direct')),
  attendees INTEGER DEFAULT 0,
  description TEXT,
  is_live BOOLEAN DEFAULT FALSE,
  embed_video BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_events_type ON events(type);
CREATE INDEX idx_events_date ON events(date);
CREATE INDEX idx_events_is_live ON events(is_live);

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

#### 4. Événements à venir
```sql
CREATE TABLE upcoming_events (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('mass', 'celebration', 'conference', 'pilgrimage', 'retreat', 'other')),
  date DATE NOT NULL,
  day_of_week VARCHAR(20) NOT NULL,
  time VARCHAR(20) NOT NULL,
  time_details VARCHAR(50),
  location VARCHAR(255) NOT NULL,
  location_details TEXT,
  description TEXT,
  image VARCHAR(500),
  organizer VARCHAR(255) NOT NULL,
  contact_info VARCHAR(255),
  is_recurring BOOLEAN DEFAULT FALSE,
  recurrence_pattern VARCHAR(255),
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_upcoming_events_date ON upcoming_events(date);
CREATE INDEX idx_upcoming_events_type ON upcoming_events(type);
CREATE INDEX idx_upcoming_events_organizer ON upcoming_events(organizer);

CREATE TRIGGER update_upcoming_events_updated_at BEFORE UPDATE ON upcoming_events
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

#### 5. Paroisses
```sql
CREATE TABLE parishes (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  logo VARCHAR(500),
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### 6. Actualités paroissiales
```sql
CREATE TABLE parish_posts (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('announcement', 'event', 'prayer', 'urgent', 'celebration', 'news')),
  author_id INTEGER REFERENCES users(id),
  parish_id INTEGER REFERENCES parishes(id),
  image VARCHAR(500),
  views INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  pinned BOOLEAN DEFAULT FALSE,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_posts_category ON parish_posts(category);
CREATE INDEX idx_posts_parish ON parish_posts(parish_id);
CREATE INDEX idx_posts_pinned ON parish_posts(pinned);
CREATE INDEX idx_posts_created ON parish_posts(created_at);

CREATE TRIGGER update_parish_posts_updated_at BEFORE UPDATE ON parish_posts
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

#### 7. Pièces jointes
```sql
CREATE TABLE post_attachments (
  id BIGSERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES parish_posts(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_url VARCHAR(500) NOT NULL,
  file_type VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_attachments_post ON post_attachments(post_id);
```

#### 8. Réactions
```sql
CREATE TABLE post_reactions (
  id BIGSERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES parish_posts(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id),
  reaction_type VARCHAR(20) CHECK (reaction_type IN ('pray', 'amen', 'love')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(post_id, user_id, reaction_type)
);

CREATE INDEX idx_reactions_post ON post_reactions(post_id);
CREATE INDEX idx_reactions_user ON post_reactions(user_id);
```

#### 9. Commentaires
```sql
CREATE TABLE post_comments (
  id BIGSERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES parish_posts(id) ON DELETE CASCADE,
  author_id INTEGER REFERENCES users(id),
  content TEXT NOT NULL,
  reactions INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_comments_post ON post_comments(post_id);
CREATE INDEX idx_comments_author ON post_comments(author_id);

CREATE TRIGGER update_post_comments_updated_at BEFORE UPDATE ON post_comments
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

#### 10. Structure du menu
```sql
CREATE TABLE menu_structure (
  id BIGSERIAL PRIMARY KEY,
  structure JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER update_menu_structure_updated_at BEFORE UPDATE ON menu_structure
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

## 🔒 SÉCURITÉ (Row Level Security)

### Activer RLS sur toutes les tables
```sql
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE upcoming_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE parish_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;
```

### Policies pour lecture publique
```sql
-- Événements en direct
CREATE POLICY "Public can read events" ON events
  FOR SELECT USING (true);

-- Événements à venir
CREATE POLICY "Public can read upcoming events" ON upcoming_events
  FOR SELECT USING (true);

-- Actualités
CREATE POLICY "Public can read posts" ON parish_posts
  FOR SELECT USING (true);

CREATE POLICY "Public can read attachments" ON post_attachments
  FOR SELECT USING (true);

CREATE POLICY "Public can read reactions" ON post_reactions
  FOR SELECT USING (true);

CREATE POLICY "Public can read comments" ON post_comments
  FOR SELECT USING (true);
```

### Policies pour Admin
```sql
-- Table admin_users pour vérifier les droits
CREATE TABLE admin_users (
  id INTEGER PRIMARY KEY REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin peut tout faire sur events
CREATE POLICY "Admins can insert events" ON events
  FOR INSERT WITH CHECK (auth.uid() IN (SELECT id FROM admin_users));

CREATE POLICY "Admins can update events" ON events
  FOR UPDATE USING (auth.uid() IN (SELECT id FROM admin_users));

CREATE POLICY "Admins can delete events" ON events
  FOR DELETE USING (auth.uid() IN (SELECT id FROM admin_users));

-- Répéter pour les autres tables (upcoming_events, parish_posts, etc.)
```

---

## 📝 FICHIERS FRONTEND À METTRE À JOUR

### 1. `/lib/api/events.ts`
**Lignes à modifier** : 28, 64, 90, 133, 178

Remplacer les appels mockés par :
```typescript
const response = await fetch(`${API_BASE_URL}/events`, {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
});
const data = await response.json();
return data;
```

### 2. `/lib/api/upcomingEvents.ts`
**Lignes à modifier** : 28, 77, 104, 145, 188

Décommenter les sections `// TODO: Remplacer par un vrai appel API`

### 3. `/lib/api/discussions.ts` (à créer)
Créer le fichier en s'inspirant de la structure dans `/lib/api/upcomingEvents.ts`

### 4. Fichier `.env` à créer
```env
# API Configuration
REACT_APP_API_URL=https://your-backend-url.com/api

# Supabase (si utilisé)
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

---

## 🧪 TESTS

### Tests Manuels Recommandés

#### Événements en Direct
1. Créer un événement via l'admin
2. Vérifier qu'il apparaît dans `EventsCarousel`
3. Modifier le statut (upcoming → live → past)
4. Supprimer l'événement
5. Tester embed YouTube/Facebook

#### Événements à Venir
1. Créer un événement "Messe dominicale"
2. Vérifier qu'il apparaît dans `UpcomingEventsCard`
3. Trier par date (plus proche d'abord)
4. Créer un événement récurrent
5. Tester tous les types (mass, celebration, etc.)

#### Actualités Paroissiales
1. Créer une publication
2. Ajouter une image et pièce jointe
3. Épingler la publication
4. Ajouter des réactions (Prier, Amen, J'aime)
5. Ajouter des commentaires
6. Tester les filtres par catégorie
7. Tester le tri (récent, populaire, réactions)

#### Mobile
1. Tester toutes les fonctionnalités sur mobile
2. Vérifier le responsive design
3. Tester la navigation mobile
4. Vérifier que tous les textes sont lisibles
5. Tester les boutons tactiles (taille suffisante)

---

## 📊 MIGRATION DES DONNÉES MOCKÉES

### Script de Migration

```sql
-- Exemple pour upcoming_events
INSERT INTO upcoming_events (title, type, date, day_of_week, time, time_details, location, organizer, description, is_recurring, recurrence_pattern)
VALUES
  ('Messe Dominicale', 'mass', '2025-12-10', 'Dimanche', '18h00', 'précises', 'Cathédrale Notre-Dame de Cotonou', 'Archidiocèse de Cotonou', 'Messe dominicale en présence de Monseigneur l''Archevêque', true, 'Tous les dimanches'),
  ('Adoration Eucharistique', 'celebration', '2025-12-06', 'Vendredi', '19h30', null, 'Paroisse Sainte-Cécile', 'Paroisse Sainte-Cécile', 'Temps d''adoration et de prière devant le Saint-Sacrement', true, 'Chaque premier vendredi du mois');
  -- ... autres événements depuis /data/mockUpcomingEvents.ts
```

---

## ⚡ OPTIMISATIONS

### Performance
- [ ] Activer la mise en cache (Redis ou Supabase Cache)
- [ ] Optimiser les requêtes SQL avec indexes
- [ ] Utiliser la pagination pour grandes listes
- [ ] Lazy loading pour les images
- [ ] CDN pour les fichiers statiques

### SEO
- [ ] Ajouter meta tags dynamiques
- [ ] Générer sitemap.xml
- [ ] Configurer robots.txt
- [ ] Optimiser les images (WebP, compression)

### Monitoring
- [ ] Configurer logs d'erreurs (Sentry)
- [ ] Monitoring des performances (Google Analytics)
- [ ] Alertes pour erreurs critiques
- [ ] Dashboard admin avec statistiques

---

## 📞 SUPPORT

### En cas de problème

1. **Consulter la documentation** :
   - `/BACKEND_ADMIN_REQUIREMENTS.md` - Documentation complète
   - `/guidelines/UPCOMING_EVENTS_BACKEND.md` - Événements à venir
   - `/config/MENU_BACKEND_INTEGRATION.md` - Menu & Navigation
   - `/EVENTS_SYSTEM_OVERVIEW.md` - Vue d'ensemble système

2. **Vérifier les types** :
   - `/types/events.ts`
   - `/types/upcomingEvents.ts`
   - `/types/discussions.ts`

3. **Examiner les mocks** :
   - `/data/mockUpcomingEvents.ts`
   - `/data/mockParishDiscussions.ts`

4. **Tester avec données mockées** :
   Les composants fonctionnent déjà avec données mockées. Si un problème apparaît après connexion backend, comparer la structure des données.

---

## ✅ VALIDATION FINALE

Avant mise en production, vérifier :

- [ ] ✅ Tous les endpoints API fonctionnent
- [ ] ✅ L'authentification est sécurisée
- [ ] ✅ RLS est configuré correctement
- [ ] ✅ Toutes les pages s'affichent correctement
- [ ] ✅ Le site est responsive (mobile, tablette, desktop)
- [ ] ✅ Les images se chargent rapidement
- [ ] ✅ Aucune erreur console
- [ ] ✅ Les formulaires fonctionnent
- [ ] ✅ Les validations backend sont en place
- [ ] ✅ La documentation admin est à jour
- [ ] ✅ Les administrateurs sont formés

---

**Date de création** : 4 novembre 2025  
**Dernière mise à jour** : 4 novembre 2025  
**Version** : 1.0.0
