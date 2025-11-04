# 📋 BACKEND & ADMIN - REQUIREMENTS
## Archidiocèse de Cotonou

Ce document liste **toutes les fonctionnalités** qui doivent être gérées par le backend et l'interface d'administration.

---

## 🎯 VUE D'ENSEMBLE

L'administration doit permettre une **gestion complète** du site de l'archidiocèse, incluant le contenu, les utilisateurs, les paroisses, et toutes les fonctionnalités religieuses.

### 🔌 **Technologies Backend Recommandées**
- **Base de données** : Supabase (PostgreSQL)
- **Authentification** : Supabase Auth
- **Storage** : Supabase Storage (images, vidéos, documents)
- **API** : REST API ou Supabase Client SDK
- **Framework** : Next.js API Routes ou Serverless Functions

### 📚 **Documentation Importante**
- **`/config/MENU_BACKEND_INTEGRATION.md`** : Guide d'intégration de la structure du menu
- **`/config/README.md`** : Documentation de la configuration du site
- **`/config/menuStructure.ts`** : Structure centralisée de la navigation (MegaMenu + Menu Mobile)
- **`/guidelines/UPCOMING_EVENTS_BACKEND.md`** : Guide complet pour les événements à venir
- **`/EVENTS_SYSTEM_OVERVIEW.md`** : Vue d'ensemble du système d'événements
- **`/components/README_UPCOMING_EVENTS.md`** : Documentation du composant événements

### 📊 **Systèmes Implémentés**

| Système | Status | Documentation | Composant |
|---------|--------|---------------|-----------|
| 🎥 Événements en Direct | ✅ Ready | Section 0.1-0.7 | EventsCarousel |
| 📅 Événements à Venir | ✅ Ready | Section 0.8 + `/guidelines/UPCOMING_EVENTS_BACKEND.md` | UpcomingEventsCard |
| 💬 Actualités Paroissiales | ✅ Ready | Section 0.9 | DiscussionsPage |
| 🧭 MegaMenu / Navigation | ✅ Ready | Section 1 + `/config/MENU_BACKEND_INTEGRATION.md` | MegaMenu |
| 📱 Mobile Responsive | ✅ Optimized | Section 0.9.5 | Tous composants |

### 🎯 **Endpoints API à Implémenter**

**Événements** :
- `GET /api/events` - Liste événements en direct
- `GET /api/upcoming-events` - Calendrier des célébrations
- `GET /api/discussions` - Actualités paroissiales

**Menu** :
- `GET /api/menu/structure` - Structure de navigation

**Autres** (voir sections détaillées) :
- Paroisses, Services, Évêques, AELF API, etc.

---

## 📺 0. GESTION DES ÉVÉNEMENTS EN DIRECT (NOUVEAU)

### 0.1 Événements vidéo en direct
- **Créer / Modifier / Supprimer** des événements en direct
- Champs obligatoires :
  - `id` : number (auto-généré)
  - `title` : string (Titre de l'événement)
  - `type` : enum ('upcoming' | 'live' | 'past')
  - `date` : datetime (Format ISO 8601: "2025-08-15T10:00:00Z")
  - `time` : string (Format: "10:00")
  - `image` : string (URL de l'image de couverture)
  - `description` : text (Description de l'événement)
  
- Champs optionnels :
  - `link` : string (URL de la vidéo/stream)
  - `platform` : enum ('youtube' | 'zoom' | 'facebook' | 'tiktok' | 'direct')
  - `attendees` : number (Nombre de participants)
  - `isLive` : boolean (Indique si l'événement est en direct actuellement)
  - `embedVideo` : boolean (Si true, afficher la vidéo en embed sur le site)
  - `createdAt` : datetime (Date de création)
  - `updatedAt` : datetime (Date de dernière modification)

### 0.2 Plateformes vidéo supportées

#### YouTube Live
- Format URL : `https://www.youtube.com/watch?v=VIDEO_ID`
- Format court : `https://youtu.be/VIDEO_ID`
- Format embed : `https://www.youtube.com/embed/VIDEO_ID`
- Format live : `https://www.youtube.com/live/VIDEO_ID`
- `embedVideo` : `true` (peut être intégré sur le site)

#### Facebook Live
- Format URL : `https://www.facebook.com/username/videos/VIDEO_ID/`
- Format live : `https://www.facebook.com/username/live/`
- `embedVideo` : `true` (peut être intégré sur le site)

#### TikTok Live
- Format URL : `https://www.tiktok.com/@username/video/VIDEO_ID`
- Format live : `https://www.tiktok.com/@username/live`
- `embedVideo` : `true` (peut être intégré sur le site)
- **Note** : TikTok embed peut nécessiter une vérification du domaine

#### Zoom
- Format URL : `https://zoom.us/j/MEETING_ID`
- `embedVideo` : `false` (redirige vers l'application Zoom)
- **Note** : Zoom ne peut pas être intégré directement, seulement redirection

#### Lien direct
- N'importe quelle URL
- `embedVideo` : `false` par défaut (redirection externe)

### 0.3 API Endpoints requis

#### GET /api/events
Récupère tous les événements avec filtres optionnels
```typescript
// Query params
{
  status?: 'upcoming' | 'live' | 'past',
  platform?: 'youtube' | 'zoom' | 'facebook' | 'tiktok' | 'direct',
  limit?: number,
  page?: number
}

// Response
{
  success: true,
  data: Event[],
  total: number,
  page: number,
  limit: number
}
```

#### GET /api/events/:id
Récupère un événement spécifique
```typescript
// Response
{
  success: true,
  data: Event
}
```

#### POST /api/events
Crée un nouvel événement (Admin uniquement)
```typescript
// Body
{
  title: string,
  type: 'upcoming' | 'live' | 'past',
  date: string, // ISO 8601
  time: string,
  image: string,
  link?: string,
  platform?: 'youtube' | 'zoom' | 'facebook' | 'tiktok' | 'direct',
  description?: string,
  isLive?: boolean,
  embedVideo?: boolean
}

// Response
{
  success: true,
  data: Event
}
```

#### PUT /api/events/:id
Met à jour un événement existant (Admin uniquement)
```typescript
// Body (tous les champs sont optionnels)
{
  title?: string,
  type?: 'upcoming' | 'live' | 'past',
  date?: string,
  time?: string,
  image?: string,
  link?: string,
  platform?: 'youtube' | 'zoom' | 'facebook' | 'tiktok' | 'direct',
  description?: string,
  isLive?: boolean,
  embedVideo?: boolean
}

// Response
{
  success: true,
  data: Event
}
```

#### DELETE /api/events/:id
Supprime un événement (Admin uniquement)
```typescript
// Response
{
  success: true,
  message: "Event deleted successfully"
}
```

### 0.4 Schéma de table Supabase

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

-- Index pour améliorer les performances
CREATE INDEX idx_events_type ON events(type);
CREATE INDEX idx_events_date ON events(date);
CREATE INDEX idx_events_is_live ON events(is_live);

-- Trigger pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 0.5 Règles de sécurité (Row Level Security)

```sql
-- Autoriser la lecture publique
CREATE POLICY "Public can read events" ON events
  FOR SELECT USING (true);

-- Autoriser la création/modification/suppression uniquement aux admins
CREATE POLICY "Admins can insert events" ON events
  FOR INSERT WITH CHECK (auth.uid() IN (SELECT id FROM admin_users));

CREATE POLICY "Admins can update events" ON events
  FOR UPDATE USING (auth.uid() IN (SELECT id FROM admin_users));

CREATE POLICY "Admins can delete events" ON events
  FOR DELETE USING (auth.uid() IN (SELECT id FROM admin_users));
```

### 0.6 Interface d'administration

L'interface d'administration doit permettre :
- ✅ Liste de tous les événements (tableau avec tri et filtres)
- ✅ Créer un nouvel événement (formulaire avec upload d'image)
- ✅ Modifier un événement existant
- ✅ Supprimer un événement (avec confirmation)
- ✅ Prévisualiser la vidéo embed avant publication
- ✅ Basculer facilement entre statuts (upcoming → live → past)
- ✅ Définir automatiquement `isLive` à `true` quand `type` = `'live'`
- ✅ Upload d'image vers Supabase Storage
- ✅ Validation des URLs (YouTube, Facebook, TikTok, Zoom)
- ✅ Statistiques : nombre de participants, vues, etc.

### 0.7 Automatisation recommandée

- **Changement automatique de statut** :
  - Événement passé : Si `date` < maintenant ET `type` != `'past'` → changer `type` à `'past'`
  - Événement en direct : Si `date` ≈ maintenant ET `isLive` = `true` → changer `type` à `'live'`
  
- **Webhook YouTube/Facebook** (optionnel) :
  - Récupérer automatiquement le nombre de vues/participants
  - Détecter quand un live démarre/se termine

---

## 📅 0.8 ÉVÉNEMENTS À VENIR (Calendrier des Célébrations) ⭐ **NOUVEAU**

### 0.8.1 Vue d'ensemble
Gestion du calendrier des messes, célébrations, pèlerinages et événements religieux à venir.

**Documentation détaillée** : `/guidelines/UPCOMING_EVENTS_BACKEND.md`

### 0.8.2 Structure de données

```typescript
interface UpcomingEvent {
  id: number;
  title: string;
  type: 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other';
  date: string;              // Format: "2025-12-10"
  dayOfWeek: string;         // Ex: "Dimanche"
  time: string;              // Ex: "18h00"
  timeDetails?: string;      // Ex: "précises", "environ"
  location: string;          // Ex: "Cathédrale Notre-Dame"
  locationDetails?: string;
  description?: string;
  image?: string;
  organizer: string;         // Ex: "Archidiocèse de Cotonou"
  contactInfo?: string;
  isRecurring?: boolean;
  recurrencePattern?: string; // Ex: "Tous les dimanches"
  createdAt?: string;
  updatedAt?: string;
}
```

### 0.8.3 API Endpoints requis

#### GET /api/upcoming-events
```typescript
// Query params
{
  type?: 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other',
  startDate?: string,  // ISO 8601
  endDate?: string,
  location?: string,
  organizer?: string,
  limit?: number,
  page?: number
}

// Response
{
  success: true,
  data: UpcomingEvent[],
  total: number,
  page?: number,
  limit?: number
}
```

#### GET /api/upcoming-events/:id
```typescript
// Response
{
  success: true,
  data: UpcomingEvent
}
```

#### POST /api/upcoming-events (Admin/Parish)
```typescript
// Body
{
  title: string,
  type: 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other',
  date: string,
  dayOfWeek: string,
  time: string,
  timeDetails?: string,
  location: string,
  locationDetails?: string,
  description?: string,
  image?: string,
  organizer: string,
  contactInfo?: string,
  isRecurring?: boolean,
  recurrencePattern?: string
}

// Response
{
  success: true,
  data: UpcomingEvent
}
```

#### PUT /api/upcoming-events/:id (Admin/Parish)
```typescript
// Body (tous les champs sont optionnels)
{
  title?: string,
  type?: string,
  date?: string,
  dayOfWeek?: string,
  time?: string,
  // ... autres champs
}

// Response
{
  success: true,
  data: UpcomingEvent
}
```

#### DELETE /api/upcoming-events/:id (Admin uniquement)
```typescript
// Response
{
  success: true
}
```

### 0.8.4 Schéma de table Supabase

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
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  INDEX idx_date (date),
  INDEX idx_type (type),
  INDEX idx_organizer (organizer)
);

CREATE TRIGGER update_upcoming_events_updated_at BEFORE UPDATE ON upcoming_events
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 0.8.5 Permissions

- **Public** : Lecture seule
- **Responsable de Paroisse** : Création/Modification pour sa paroisse
- **Administrateur** : Toutes opérations

---

## 💬 0.9 ACTUALITÉS PAROISSIALES (Discussions) ⭐ **NOUVEAU**

### 0.9.1 Vue d'ensemble
Système de publications officielles de l'archidiocèse et des paroisses avec réactions et commentaires.

**Page** : `/pages/DiscussionsPage.tsx`

### 0.9.2 Structure de données

```typescript
interface ParishPost {
  id: number;
  title: string;
  content: string;
  category: 'announcement' | 'event' | 'prayer' | 'urgent' | 'celebration' | 'news';
  author: {
    name: string;
    logo: string;
    location?: string;
    verified: boolean;
  };
  image?: string;
  attachments?: Array<{
    name: string;
    url: string;
    type: string;
  }>;
  timestamp: string;
  views: number;
  shares: number;
  pinned: boolean;
  featured: boolean;
  reactions: {
    pray: number;
    amen: number;
    love: number;
  };
  comments: Comment[];
}

interface Comment {
  id: number;
  author: {
    name: string;
    avatar: string;
    isParishioner: boolean;
  };
  content: string;
  timestamp: string;
  reactions: number;
}
```

### 0.9.3 API Endpoints requis

#### GET /api/discussions
```typescript
// Query params
{
  category?: string,
  parishId?: number,
  featured?: boolean,
  pinned?: boolean,
  limit?: number,
  page?: number,
  sortBy?: 'recent' | 'popular' | 'reactions'
}

// Response
{
  success: true,
  data: ParishPost[],
  total: number
}
```

#### GET /api/discussions/:id
```typescript
// Response
{
  success: true,
  data: ParishPost
}
```

#### POST /api/discussions (Admin/Parish)
```typescript
// Body
{
  title: string,
  content: string,
  category: string,
  image?: string,
  attachments?: File[],
  pinned?: boolean,
  featured?: boolean
}

// Response
{
  success: true,
  data: ParishPost
}
```

#### POST /api/discussions/:id/comments
```typescript
// Body
{
  content: string,
  authorId: number
}

// Response
{
  success: true,
  data: Comment
}
```

#### POST /api/discussions/:id/reactions
```typescript
// Body
{
  type: 'pray' | 'amen' | 'love',
  userId: number
}

// Response
{
  success: true,
  data: {
    pray: number,
    amen: number,
    love: number
  }
}
```

### 0.9.4 Schéma de tables Supabase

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

CREATE TABLE post_attachments (
  id BIGSERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES parish_posts(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_url VARCHAR(500) NOT NULL,
  file_type VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE post_reactions (
  id BIGSERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES parish_posts(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id),
  reaction_type VARCHAR(20) CHECK (reaction_type IN ('pray', 'amen', 'love')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(post_id, user_id, reaction_type)
);

CREATE TABLE post_comments (
  id BIGSERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES parish_posts(id) ON DELETE CASCADE,
  author_id INTEGER REFERENCES users(id),
  content TEXT NOT NULL,
  reactions INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_posts_category ON parish_posts(category);
CREATE INDEX idx_posts_parish ON parish_posts(parish_id);
CREATE INDEX idx_posts_pinned ON parish_posts(pinned);
CREATE INDEX idx_posts_created ON parish_posts(created_at);
```

### 0.9.5 Optimisations Mobile ⭐ **IMPORTANT**

Le site est entièrement optimisé pour mobile avec :

**Design Responsive** :
- Padding adaptatif (4px → 6px sur desktop)
- Tailles de texte variables (text-xs sm:text-sm)
- Layout en colonne sur mobile, ligne sur desktop
- Icônes seules sur petits écrans, avec texte sur desktop
- Breakpoint personnalisé `xs` (475px) pour très petits écrans

**Composants Optimisés** :
- En-têtes de cartes compacts
- Avatars et images réduits sur mobile
- Boutons avec texte caché/icônes seulement
- Statistiques en colonne sur mobile
- Filtres avec labels abrégés

**Classes Tailwind utilisées** :
```css
/* Exemples */
p-4 sm:p-6                    /* Padding adaptatif */
text-xs sm:text-sm            /* Texte responsive */
flex-col sm:flex-row          /* Layout adaptatif */
hidden sm:inline              /* Caché sur mobile */
gap-1 sm:gap-2                /* Espacement adaptatif */
w-14 h-14 sm:w-16 sm:h-16     /* Tailles adaptatives */
```

---

## 🧭 1. GESTION DE LA NAVIGATION & STRUCTURE DU MENU ⭐ **IMPORTANT**

### 1.1 Vue d'ensemble

Le site utilise une **structure de menu centralisée** qui contrôle automatiquement :
- ✅ Le **MegaMenu** (navigation desktop avec images)
- ✅ Le **Menu Mobile** (navigation mobile/tablette avec breadcrumb)

**Fichier de configuration** : `/config/menuStructure.ts`

### 1.2 Structure de données

```typescript
interface MenuItem {
  label: string;              // Nom de la catégorie principale
  href?: string;              // URL de la page (optionnel)
  description?: string;       // Description pour le MegaMenu
  image?: string;             // URL de l'image pour le MegaMenu (ratio 4:3)
  categories?: (string | CategoryWithSubItems)[];
}

interface CategoryWithSubItems {
  label: string;              // Nom de la sous-catégorie
  href?: string;              // URL de la page
  subItems: SubItem[];        // Liste des sous-items (3ème niveau)
}

interface SubItem {
  label: string;              // Nom du sous-item
  href: string;               // URL de la page
}
```

### 1.3 API Endpoints requis

#### GET /api/menu/structure
Récupère la structure complète du menu
```typescript
// Response
{
  success: true,
  data: {
    menuStructure: MenuItem[],
    lastUpdated: string // ISO 8601
  }
}
```

#### PUT /api/menu/structure (Admin uniquement)
Met à jour la structure du menu
```typescript
// Body
{
  menuStructure: MenuItem[]
}

// Response
{
  success: true,
  message: "Menu structure updated successfully"
}
```

#### POST /api/menu/item (Admin uniquement)
Ajoute un nouvel item au menu
```typescript
// Body
{
  label: string,
  href?: string,
  description?: string,
  image?: string,
  categories?: (string | CategoryWithSubItems)[],
  position?: number  // Position dans le menu (0-based)
}

// Response
{
  success: true,
  data: MenuItem
}
```

#### PUT /api/menu/item/:id (Admin uniquement)
Met à jour un item existant
```typescript
// Body (tous les champs sont optionnels)
{
  label?: string,
  href?: string,
  description?: string,
  image?: string,
  categories?: (string | CategoryWithSubItems)[],
  position?: number
}

// Response
{
  success: true,
  data: MenuItem
}
```

#### DELETE /api/menu/item/:id (Admin uniquement)
Supprime un item du menu
```typescript
// Response
{
  success: true,
  message: "Menu item deleted successfully"
}
```

### 1.4 Schéma de table Supabase

```sql
-- Table principale pour les items du menu
CREATE TABLE menu_items (
  id BIGSERIAL PRIMARY KEY,
  label TEXT NOT NULL UNIQUE,
  href TEXT,
  description TEXT,
  image TEXT,
  position INTEGER NOT NULL DEFAULT 0,
  color TEXT DEFAULT '#2596be',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table pour les catégories et sous-catégories
CREATE TABLE menu_categories (
  id BIGSERIAL PRIMARY KEY,
  menu_item_id BIGINT NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  href TEXT,
  parent_category_id BIGINT REFERENCES menu_categories(id) ON DELETE CASCADE,
  position INTEGER NOT NULL DEFAULT 0,
  image TEXT,
  has_sub_items BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour améliorer les performances
CREATE INDEX idx_menu_items_position ON menu_items(position);
CREATE INDEX idx_menu_categories_menu_item ON menu_categories(menu_item_id);
CREATE INDEX idx_menu_categories_parent ON menu_categories(parent_category_id);

-- Trigger pour mettre à jour updated_at automatiquement
CREATE TRIGGER update_menu_items_updated_at BEFORE UPDATE ON menu_items
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_menu_categories_updated_at BEFORE UPDATE ON menu_categories
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 1.5 Règles de sécurité (Row Level Security)

```sql
-- Autoriser la lecture publique
CREATE POLICY "Public can read menu_items" ON menu_items
  FOR SELECT USING (true);

CREATE POLICY "Public can read menu_categories" ON menu_categories
  FOR SELECT USING (true);

-- Autoriser la modification uniquement aux admins
CREATE POLICY "Admins can manage menu_items" ON menu_items
  FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));

CREATE POLICY "Admins can manage menu_categories" ON menu_categories
  FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
```

### 1.6 Interface d'administration

L'interface d'administration doit permettre :
- ✅ **Visualisation hiérarchique** du menu (arbre expandable)
- ✅ **Drag & drop** pour réorganiser les items
- ✅ **Ajout rapide** d'une nouvelle page/catégorie
- ✅ **Modification en ligne** des labels et URLs
- ✅ **Upload d'images** pour le MegaMenu (ratio 4:3 recommandé)
- ✅ **Prévisualisation** du menu desktop et mobile
- ✅ **Gestion des couleurs** pour chaque section
- ✅ **Import/Export** de la structure (JSON)
- ✅ **Historique des modifications** avec restauration

### 1.7 Fonctionnalités avancées

#### Gestion des niveaux
- **Niveau 1** : Catégories principales (max 8 recommandé)
- **Niveau 2** : Sous-catégories (illimité)
- **Niveau 3** : Sous-items (illimité)

#### Validation automatique
- ✅ Vérifier que les URLs sont valides
- ✅ Vérifier que les images existent
- ✅ Éviter les doublons de labels
- ✅ Limiter la profondeur à 3 niveaux

#### Cache et performance
- Mettre en cache la structure du menu côté client
- Invalider le cache lors d'une mise à jour
- CDN pour les images du menu

### 1.8 Exemple JSON complet

```json
{
  "menuStructure": [
    {
      "label": "Archevêque",
      "href": "/archeveque",
      "description": "Découvrez notre Archevêque",
      "image": "https://cdn.example.com/archeveque.jpg",
      "categories": [
        "Biographie",
        "Armoiries et Photos",
        {
          "label": "Publications",
          "subItems": [
            { "label": "Lettres pastorales", "href": "/archeveque/lettres" },
            { "label": "Homélies et catéchèses", "href": "/archeveque/homelies" }
          ]
        }
      ]
    }
  ]
}
```

### 1.9 Documentation complète

📖 **Lire absolument** : `/config/MENU_BACKEND_INTEGRATION.md`

Ce document contient :
- Format JSON détaillé
- Exemples d'intégration
- Tests à effectuer
- Migration depuis l'ancien système

---

## 📰 2. GESTION DES ARTICLES & ACTUALITÉS

### 1.1 Articles
- **Créer / Modifier / Supprimer** des articles
- Champs :
  - Titre
  - Slug (URL personnalisée)
  - Contenu (éditeur riche WYSIWYG)
  - Image principale
  - Galerie d'images (optionnel)
  - Catégorie (Actualités, Événements, Annonces, etc.)
  - Tags
  - Auteur
  - Date de publication
  - Statut (Brouillon, Publié, Programmé, Archivé)
  - Épinglé (mise en avant sur la page d'accueil)
  - Permettre/Interdire les commentaires
  - Meta description (SEO)
  - Meta keywords (SEO)
  
### 1.2 Catégories d'articles
- **Créer / Modifier / Supprimer** des catégories
- Hiérarchie (catégories et sous-catégories)
- Image de catégorie
- Description

### 1.3 Tags
- Gestion des tags (mots-clés)
- Auto-suggestion lors de la création

---

## ⛪ 2. GESTION DES PAROISSES

### 2.1 Paroisses principales
- **Créer / Modifier / Supprimer** des paroisses
- Champs :
  - Nom de la paroisse
  - Slug (ex: `paroisse-saint-martin`)
  - **Sous-domaine automatique** : `archidiocesedecotonou.com/paroisse-saint-martin`
  - Patron/Patronne (Saint)
  - Description
  - Logo/Image
  - Galerie photos
  - **Adresse complète**
  - Coordonnées GPS (latitude/longitude) pour carte
  - Téléphone
  - Email
  - Curé responsable
  - Vicaires
  - Année de fondation
  - Statut (Active, En construction, Fermée)

### 2.2 Horaires des messes par paroisse
- Jours de la semaine
- Heures des messes
- Types de messes (quotidienne, dominicale, solennelle)
- Langues (Français, Fon, Yoruba, etc.)
- Confessions (horaires)
- Adoration (horaires)

### 2.3 Communautés & groupes par paroisse
- Chorales
- Groupes de prière
- Mouvements d'action catholique
- Catéchèse
- Aumôneries

### 2.4 Événements par paroisse
- Calendrier propre à chaque paroisse
- Événements spéciaux (pèlerinages, retraites, etc.)

### 2.5 Bulletin paroissial
- Publications hebdomadaires/mensuelles
- Upload PDF
- Archives

---

## 🙏 3. GESTION DES DEMANDES & SERVICES

### 3.1 Demandes de messes
- Visualiser toutes les demandes
- Filtrer par :
  - Type (défunt, action de grâce, intention, anniversaire)
  - Statut (En attente, Confirmée, Réalisée, Annulée)
  - Paroisse
  - Date
- **Traiter une demande** :
  - Confirmer
  - Assigner à une paroisse
  - Assigner une date
  - Envoyer email de confirmation
  - Marquer comme réalisée
  - Annuler
- Export CSV/Excel

### 3.2 Demandes de sacrements
- **Baptême**
  - Informations enfant/adulte
  - Parents/Parrains
  - Paroisse souhaitée
  - Date souhaitée
- **Mariage**
  - Informations des fiancés
  - Paroisse
  - Date souhaitée
  - Documents fournis (checklist)
- **Confirmation**
- **Première communion**
- **Réconciliation** (confessions programmées)
- **Onction des malades**

### 3.3 Demandes de certificats
- Certificat de baptême
- Certificat de mariage
- Certificat de confirmation
- Statut : En attente, Prêt, Délivré

### 3.4 Demandes de bénédictions
- Maison
- Véhicule
- Commerce
- Autres

---

## 💰 4. GESTION DES DONS

### 4.1 Dons reçus
- Visualiser tous les dons
- Détails :
  - Nom du donateur
  - Email
  - Montant
  - Destination (général, œuvres caritatives, construction, formation, missions)
  - Mode de paiement
  - Statut (En attente, Confirmé, Reçu)
  - Date
  - Reçu fiscal (générer PDF)
- Statistiques :
  - Total par période
  - Graphiques par destination
  - Top donateurs
- Export comptable

### 4.2 Campagnes de dons
- Créer des campagnes spécifiques
- Objectifs financiers
- Barre de progression
- Date de début/fin

### 4.3 Configuration paiements
- **MTN Mobile Money** : numéro de compte
- **Moov Money** : numéro de compte
- **Compte bancaire** : IBAN, Swift, banque
- **Espèces** : instructions

---

## 👥 5. GESTION DES MEMBRES DU CLERGÉ

### 5.1 Archevêque
- Biographie complète
- Photo officielle
- Messages/Homélies
- Agenda (calendrier public)
- Galerie photos
- Lettres pastorales

### 5.2 Évêques auxiliaires
- Même structure que l'archevêque

### 5.3 Prêtres
- Liste complète
- Informations :
  - Nom complet
  - Photo
  - Date d'ordination
  - Paroisse assignée
  - Fonction (Curé, Vicaire, Aumônier, etc.)
  - Contact
  - Biographie courte
- Statut (Actif, Retraité, Décédé, Transféré)

### 5.4 Diacres
- Même structure

### 5.5 Séminaristes
- Nom
- Année de formation
- Photo
- Séminaire

### 5.6 Religieux/Religieuses
- Congrégations présentes dans le diocèse
- Responsables
- Contacts
- Œuvres

---

## 📖 6. GESTION DU CONTENU LITURGIQUE

### 6.1 Saints du jour
- **Intégration API AELF** (automatique)
- Possibilité d'ajouter des saints locaux
- Photo du saint
- Biographie
- Prière au saint
- Lien avec les paroisses (patron)

### 6.2 Lectures du jour
- **Intégration API AELF** (automatique)
- Première lecture
- Psaume
- Deuxième lecture
- Évangile
- Cache quotidien

### 6.3 Prières
- **Créer / Modifier / Supprimer** des prières
- Catégories :
  - Prières du matin
  - Prières du soir
  - Chapelet
  - Neuvaines
  - Prières de guérison
  - Prières de protection
  - Prières mariales
- Contenu texte
- Audio (upload MP3)
- Durée
- Auteur (si applicable)

### 6.4 Méditations audio
- Upload fichiers audio (MP3)
- Titre
- Prédicateur
- Date
- Durée
- Catégorie (Carême, Avent, Ordinaire, etc.)
- Image de couverture
- Nombre d'écoutes (statistiques)

### 6.5 Catéchèse
- Documents PDF
- Vidéos
- Plans de formation
- Niveaux (enfants, jeunes, adultes)

---

## 📺 7. GESTION MULTIMÉDIA

### 7.1 Vidéos
- Upload ou lien YouTube/Vimeo
- Titre
- Description
- Catégorie (Homélies, Enseignements, Événements, etc.)
- Miniature
- Durée
- Date
- Nombre de vues
- Épingler sur accueil

### 7.2 Streaming Live & Vidéos Embarquées
- **Intégration YouTube Live** :
  - URL de la diffusion en direct (formats supportés : `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/live/`)
  - Extraction automatique de l'ID vidéo
  - Embed direct sur le site (iframe responsive)
  - Lecture automatique sur la carte active du carrousel
- **Intégration Facebook Live** :
  - URL de la vidéo Facebook
  - Embed avec plugin Facebook
  - Support des directs et replays
- **Intégration Zoom** :
  - URL de la réunion Zoom (ex: `zoom.us/j/123456789`)
  - Redirection externe vers l'application Zoom
  - Interface visuelle pour rejoindre
- **Liens directs** :
  - Support pour d'autres plateformes de streaming
  - Redirection vers liens externes
- **Contrôle d'affichage** :
  - Option `embedVideo` : activer/désactiver l'embed sur le site
  - Si désactivé, affiche l'image avec bouton play (redirection externe)
  - Si activé, affiche la vidéo directement dans le carrousel (pour YouTube/Facebook)
- **Paramètres techniques** :
  - Autoplay configurable
  - Désactivation des vidéos suggérées (YouTube)
  - Responsive et adaptatif mobile
  - Fallback en cas d'URL invalide

### 7.3 Galerie photos
- **Albums** :
  - Nom
  - Description
  - Date
  - Couverture
  - Événement associé
- **Photos** :
  - Upload multiple
  - Légende
  - Photographe
  - Tags
  - Ordre d'affichage

### 7.3 Documents
- Bibliothèque de documents PDF
- Lettres pastorales
- Bulletins diocésains
- Documents officiels
- Rapports annuels

---

## 📅 8. GESTION DES ÉVÉNEMENTS

### 8.1 Calendrier diocésain
- **Créer / Modifier / Supprimer** événements
- Types :
  - Messes solennelles
  - Ordinations
  - Confirmations
  - Pèlerinages
  - Retraites
  - Formations
  - Conférences
  - Fêtes patronales
- Détails :
  - Titre
  - Description
  - Date/heure début
  - Date/heure fin
  - Lieu (paroisse ou autre)
  - Organisateur
  - Image de couverture
  - Inscription requise (oui/non)
  - Capacité maximale
  - Publié/Privé
- Export iCal

### 8.1.1 Carrousel d'événements (Frontend)
- **Configuration des événements pour le carrousel** :
  - **Type d'événement** :
    - `upcoming` (À venir) - Badge vert
    - `live` (En direct) - Badge rouge animé avec 🔴
    - `past` (Archive) - Badge gris
  - **Plateforme de diffusion** :
    - `youtube` - Intégration YouTube embed
    - `facebook` - Intégration Facebook Live embed
    - `zoom` - Redirection vers Zoom
    - `direct` - Lien direct externe
  - **Configuration vidéo** :
    - `embedVideo` (true/false) : 
      - **true** = Affiche la vidéo directement sur le site (YouTube/Facebook)
      - **false** = Affiche l'image avec bouton play (redirection)
    - `isLive` (true/false) : Indique si l'événement est actuellement en direct
    - `link` : URL de la vidéo/meeting (obligatoire si plateforme spécifiée)
  - **Informations affichées** :
    - Titre (max 100 caractères, tronqué à 2 lignes)
    - Description (max 200 caractères, tronqué à 2 lignes)
    - Date et heure
    - Nombre de participants/vues estimé
    - Lien "Accéder" pour redirection externe
  - **Comportement du carrousel** :
    - Auto-play toutes les 5 secondes
    - 3 cartes visibles (gauche, centre actif, droite)
    - Navigation par flèches et points de pagination
    - Transitions fluides
    - Carte active plus grande et mise en avant
    - Vidéo embed uniquement sur la carte active si `embedVideo = true`

### 8.1.2 Gestion des URLs vidéo
**Formats YouTube supportés** :
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`
- `https://www.youtube.com/live/VIDEO_ID`

**Formats Facebook supportés** :
- `https://www.facebook.com/username/videos/VIDEO_ID/`
- `https://fb.watch/VIDEO_ID/`

**Formats Zoom** :
- `https://zoom.us/j/MEETING_ID`
- `https://zoom.us/j/MEETING_ID?pwd=PASSWORD`

**Validation côté backend** :
- Vérification de la validité de l'URL
- Extraction de l'ID vidéo (YouTube/Facebook)
- Test de disponibilité de la ressource
- Message d'erreur si URL invalide

### 8.2 Inscriptions aux événements
- Formulaires d'inscription
- Limite de participants
- Confirmation par email
- Liste des inscrits (export)

---

## 🏛️ 9. GESTION DES INSTITUTIONS

### 9.1 Écoles catholiques
- Nom
- Logo
- Adresse
- Directeur
- Téléphone/Email
- Site web
- Niveaux (Maternelle, Primaire, Collège, Lycée)
- Description
- Photos

### 9.2 Centres de santé
- Nom
- Adresse
- Responsable
- Services offerts
- Horaires
- Contact

### 9.3 Œuvres sociales
- Caritas
- Foyers
- Orphelinats
- Centres d'accueil
- Description
- Besoins
- Comment aider

---

## 🕊️ 10. GESTION DES COMMUNAUTÉS & MOUVEMENTS

### 10.1 Mouvements d'action catholique
- Nom
- Logo
- Description
- Responsable diocésain
- Contact
- Activités
- Calendrier propre

### 10.2 Communautés religieuses
- Congrégations
- Maisons
- Responsables
- Effectifs
- Œuvres

### 10.3 Groupes de prière
- Nom
- Lieu de réunion
- Horaires
- Responsable
- Contact

---

## 💬 11. GESTION DES DISCUSSIONS (RÉSEAU SOCIAL) ⭐ **NOUVEAU**

### 11.1 Vue d'ensemble

Page **Discussions** : Un espace type LinkedIn/Facebook pour la communauté diocésaine permettant aux fidèles de partager, discuter et prier ensemble.

**Accès** : `/communautes/discussions`

**Fonctionnalités principales** :
- Posts/Publications
- Commentaires
- Réactions (émojis religieux)
- Partages
- Filtres et tri

### 11.2 Structure de données

#### Post/Discussion

```typescript
interface Post {
  id: number;
  author_id: number;           // Référence à l'utilisateur
  content: string;             // Texte du post (max 5000 caractères)
  image_url?: string;          // URL de l'image (optionnel)
  video_url?: string;          // URL de la vidéo (optionnel)
  status: 'draft' | 'published' | 'archived' | 'hidden';
  visibility: 'public' | 'members_only' | 'clergy_only';
  allow_comments: boolean;     // Autoriser les commentaires
  is_pinned: boolean;          // Épingler le post en haut
  created_at: datetime;
  updated_at: datetime;
  published_at?: datetime;
}
```

#### Réaction

```typescript
interface Reaction {
  id: number;
  post_id?: number;            // Pour une réaction sur un post
  comment_id?: number;         // Pour une réaction sur un commentaire
  user_id: number;
  type: 'like' | 'love' | 'pray' | 'amen';
  created_at: datetime;
}
```

#### Commentaire

```typescript
interface Comment {
  id: number;
  post_id: number;
  parent_comment_id?: number;  // Pour les réponses aux commentaires
  author_id: number;
  content: string;             // Max 2000 caractères
  image_url?: string;          // Optionnel
  status: 'published' | 'hidden' | 'deleted';
  created_at: datetime;
  updated_at: datetime;
}
```

### 11.3 API Endpoints requis

#### Posts

**GET /api/discussions/posts**
```typescript
// Query params
{
  page?: number,
  limit?: number,
  sort?: 'recent' | 'popular' | 'following',
  status?: 'published' | 'draft',
  author_id?: number
}

// Response
{
  success: true,
  data: {
    posts: Post[],
    total: number,
    page: number,
    limit: number
  }
}
```

**GET /api/discussions/posts/:id**
```typescript
// Response
{
  success: true,
  data: {
    post: Post,
    author: User,
    reactions: ReactionSummary,
    comments_count: number
  }
}
```

**POST /api/discussions/posts** (Authentification requise)
```typescript
// Body
{
  content: string,
  image_url?: string,
  video_url?: string,
  visibility?: 'public' | 'members_only',
  status?: 'draft' | 'published'
}

// Response
{
  success: true,
  data: Post
}
```

**PUT /api/discussions/posts/:id** (Auteur ou Admin uniquement)
```typescript
// Body (tous les champs optionnels)
{
  content?: string,
  image_url?: string,
  video_url?: string,
  status?: 'published' | 'archived' | 'hidden',
  allow_comments?: boolean
}

// Response
{
  success: true,
  data: Post
}
```

**DELETE /api/discussions/posts/:id** (Auteur ou Admin uniquement)
```typescript
// Response
{
  success: true,
  message: "Post deleted successfully"
}
```

#### Réactions

**POST /api/discussions/posts/:id/reactions**
```typescript
// Body
{
  type: 'like' | 'love' | 'pray' | 'amen'
}

// Response
{
  success: true,
  data: Reaction
}
```

**DELETE /api/discussions/posts/:id/reactions** (Retirer sa réaction)
```typescript
// Response
{
  success: true,
  message: "Reaction removed"
}
```

**GET /api/discussions/posts/:id/reactions**
```typescript
// Response
{
  success: true,
  data: {
    total: number,
    breakdown: {
      like: number,
      love: number,
      pray: number,
      amen: number
    },
    user_reaction?: 'like' | 'love' | 'pray' | 'amen'
  }
}
```

#### Commentaires

**GET /api/discussions/posts/:id/comments**
```typescript
// Query params
{
  page?: number,
  limit?: number,
  sort?: 'oldest' | 'newest'
}

// Response
{
  success: true,
  data: {
    comments: Comment[],
    total: number
  }
}
```

**POST /api/discussions/posts/:id/comments**
```typescript
// Body
{
  content: string,
  parent_comment_id?: number,  // Pour répondre à un commentaire
  image_url?: string
}

// Response
{
  success: true,
  data: Comment
}
```

**PUT /api/discussions/comments/:id**
```typescript
// Body
{
  content: string
}

// Response
{
  success: true,
  data: Comment
}
```

**DELETE /api/discussions/comments/:id**
```typescript
// Response
{
  success: true,
  message: "Comment deleted"
}
```

**POST /api/discussions/comments/:id/reactions**
```typescript
// Body
{
  type: 'like' | 'love' | 'pray' | 'amen'
}

// Response
{
  success: true,
  data: Reaction
}
```

#### Partages

**POST /api/discussions/posts/:id/share**
```typescript
// Body (optionnel)
{
  comment?: string  // Commentaire lors du partage
}

// Response
{
  success: true,
  data: {
    share_count: number
  }
}
```

### 11.4 Schéma de tables Supabase

```sql
-- Table des posts/discussions
CREATE TABLE discussion_posts (
  id BIGSERIAL PRIMARY KEY,
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  image_url TEXT,
  video_url TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived', 'hidden')),
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'members_only', 'clergy_only')),
  allow_comments BOOLEAN DEFAULT TRUE,
  is_pinned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  published_at TIMESTAMPTZ
);

-- Table des réactions
CREATE TABLE discussion_reactions (
  id BIGSERIAL PRIMARY KEY,
  post_id BIGINT REFERENCES discussion_posts(id) ON DELETE CASCADE,
  comment_id BIGINT REFERENCES discussion_comments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('like', 'love', 'pray', 'amen')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  -- Contrainte : une seule réaction par utilisateur par post/commentaire
  CONSTRAINT unique_user_reaction UNIQUE (user_id, post_id, comment_id)
);

-- Table des commentaires
CREATE TABLE discussion_comments (
  id BIGSERIAL PRIMARY KEY,
  post_id BIGINT NOT NULL REFERENCES discussion_posts(id) ON DELETE CASCADE,
  parent_comment_id BIGINT REFERENCES discussion_comments(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  image_url TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'hidden', 'deleted')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table des partages
CREATE TABLE discussion_shares (
  id BIGSERIAL PRIMARY KEY,
  post_id BIGINT NOT NULL REFERENCES discussion_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  -- Empêcher les partages multiples du même post par le même utilisateur
  CONSTRAINT unique_user_share UNIQUE (user_id, post_id)
);

-- Index pour améliorer les performances
CREATE INDEX idx_posts_author ON discussion_posts(author_id);
CREATE INDEX idx_posts_status ON discussion_posts(status);
CREATE INDEX idx_posts_published_at ON discussion_posts(published_at DESC);
CREATE INDEX idx_reactions_post ON discussion_reactions(post_id);
CREATE INDEX idx_reactions_comment ON discussion_reactions(comment_id);
CREATE INDEX idx_comments_post ON discussion_comments(post_id);
CREATE INDEX idx_comments_parent ON discussion_comments(parent_comment_id);
CREATE INDEX idx_shares_post ON discussion_shares(post_id);

-- Trigger pour mettre à jour updated_at
CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON discussion_posts
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON discussion_comments
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 11.5 Règles de sécurité (Row Level Security)

```sql
-- Posts : lecture publique, écriture pour utilisateurs authentifiés
CREATE POLICY "Public can read published posts" ON discussion_posts
  FOR SELECT USING (status = 'published' AND visibility = 'public');

CREATE POLICY "Members can read members-only posts" ON discussion_posts
  FOR SELECT USING (
    status = 'published' AND 
    (visibility = 'public' OR (visibility = 'members_only' AND auth.uid() IS NOT NULL))
  );

CREATE POLICY "Users can create posts" ON discussion_posts
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update own posts" ON discussion_posts
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Admins can manage all posts" ON discussion_posts
  FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));

-- Réactions
CREATE POLICY "Anyone can read reactions" ON discussion_reactions
  FOR SELECT USING (true);

CREATE POLICY "Users can add reactions" ON discussion_reactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reactions" ON discussion_reactions
  FOR DELETE USING (auth.uid() = user_id);

-- Commentaires
CREATE POLICY "Anyone can read published comments" ON discussion_comments
  FOR SELECT USING (status = 'published');

CREATE POLICY "Users can create comments" ON discussion_comments
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update own comments" ON discussion_comments
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Users can delete own comments" ON discussion_comments
  FOR DELETE USING (auth.uid() = author_id);
```

### 11.6 Interface d'administration

L'interface admin doit permettre :

- ✅ **Dashboard des discussions** :
  - Nombre total de posts
  - Posts actifs aujourd'hui
  - Commentaires totaux
  - Réactions totales
  - Graphiques d'activité

- ✅ **Modération** :
  - Liste de tous les posts (filtres par statut, auteur, date)
  - Approuver/Rejeter/Masquer les posts
  - Modérer les commentaires
  - Signalements (si implémenté)
  - Bloquer/Débloquer des utilisateurs

- ✅ **Permissions** :
  - Définir qui peut poster (tous / membres / clergé / admin)
  - Activer/Désactiver les commentaires globalement
  - Activer/Désactiver les réactions

- ✅ **Gestion des posts épinglés** :
  - Épingler/Désépingler des posts importants
  - Maximum 3 posts épinglés simultanément

- ✅ **Statistiques** :
  - Top posts (par réactions, commentaires, partages)
  - Utilisateurs les plus actifs
  - Évolution dans le temps

### 11.7 Fonctionnalités avancées (optionnel)

- 🔔 **Notifications** :
  - Notification quand quelqu'un commente votre post
  - Notification quand quelqu'un répond à votre commentaire
  - Notification quand quelqu'un réagit à votre post

- 🚫 **Signalement** :
  - Signaler un post inapproprié
  - Signaler un commentaire
  - File de modération pour les signalements

- 👥 **Mentions** :
  - Mentionner d'autres utilisateurs avec @username
  - Notifications de mentions

- 🔖 **Favoris/Sauvegarde** :
  - Sauvegarder des posts pour plus tard
  - Page "Mes posts sauvegardés"

- 🔍 **Recherche** :
  - Rechercher dans les posts
  - Filtrer par auteur, date, réactions

### 11.8 Règles de modération recommandées

1. **Contenu autorisé** :
   - Témoignages de foi
   - Questions théologiques
   - Demandes de prière
   - Partage d'événements diocésains
   - Réflexions spirituelles

2. **Contenu interdit** :
   - Propos blasphématoires
   - Contenus offensants ou haineux
   - Spam ou publicité
   - Informations personnelles sensibles
   - Contenus politiques partisans

3. **Actions de modération** :
   - 1er avertissement : Masquer le post + notification
   - 2ème avertissement : Suspension 7 jours
   - 3ème avertissement : Bannissement permanent

---

## ⚰️ 12. NÉCROLOGIE

### 11.1 Avis de décès
- **Créer / Modifier / Supprimer**
- Informations :
  - Nom du défunt
  - Photo
  - Date de naissance
  - Date de décès
  - Paroisse
  - Lieu du service funèbre
  - Date/heure des obsèques
  - Message de condoléances
  - Famille proche
- Messes de requiem
- Archives

---

## 📄 13. GESTION DES PAGES

### 12.1 Pages statiques
- **Créer / Modifier / Supprimer** des pages
- Éditeur WYSIWYG
- Template au choix :
  - Page simple
  - Page avec sidebar
  - Page pleine largeur
  - Page contact
- URL personnalisée
- Meta SEO
- Pages système :
  - À propos
  - Histoire
  - Mission & Vision
  - Contact
  - Mentions légales
  - Politique de confidentialité

### 12.2 Menu & Navigation
- **Gestion du mega menu** :
  - Ajouter/Supprimer des éléments
  - Réorganiser (drag & drop)
  - Liens vers pages/articles/paroisses
  - Liens externes
  - Icônes
- Menu footer
- Menu secondaire

---

## 🎨 13. APPARENCE & PERSONNALISATION

### 13.1 Logo & Images
- Logo principal
- Favicon
- Logo alternatif (version blanche)
- Image par défaut pour articles

### 13.2 Couleurs
- Couleur primaire (#2596be actuellement)
- Couleur secondaire
- Couleur accent

### 13.3 Ticker d'informations
- **Gérer les messages** du bandeau défilant
- Ajouter/Modifier/Supprimer
- Réorganiser
- Activer/Désactiver
- Programmer (date début/fin)

### 13.4 Bannières & Sliders
- Gérer les images du hero slider
- Texte overlay
- Call-to-action
- Ordre d'affichage

---

## 👤 15. GESTION DES UTILISATEURS

### 14.1 Membres inscrits (frontend)
- Profil
- Email
- Date d'inscription
- Paroisse préférée
- Rôle (Fidèle, Bénévole, etc.)
- Statut (Actif, Inactif, Banni)
- Historique :
  - Demandes de messes
  - Dons
  - Inscriptions événements

### 14.2 Administrateurs (backend)
- Rôles :
  - **Super Admin** : accès total
  - **Admin diocésain** : gestion globale
  - **Responsable paroisse** : gestion de sa paroisse uniquement
  - **Éditeur** : articles et contenu
  - **Modérateur** : validation commentaires
  - **Comptable** : dons et finances
- Permissions granulaires

---

## 📊 15. STATISTIQUES & RAPPORTS

### 15.1 Dashboard
- Visites du site (Google Analytics)
- Articles publiés (cette semaine/mois)
- Demandes en attente
- Dons reçus (ce mois)
- Nouveaux inscrits
- Événements à venir
- Graphiques

### 15.2 Rapports
- Rapport mensuel de dons
- Rapport annuel d'activités
- Statistiques par paroisse
- Demandes de messes (par type, par période)
- Export personnalisés

---

## 📧 16. COMMUNICATION

### 16.1 Newsletter
- **Liste d'abonnés**
- **Créer / Envoyer** newsletters
- Templates d'emails
- Segmentation (par paroisse, par intérêt)
- Statistiques d'ouverture/clics
- Désabonnement (RGPD)

### 16.2 Notifications
- Emails automatiques :
  - Confirmation de demande de messe
  - Confirmation de don
  - Rappel d'événement
  - Nouveau article dans sa catégorie favorite
- SMS (optionnel)
- Push notifications web

### 16.3 Formulaires de contact
- Visualiser les messages
- Répondre
- Archiver
- Assigner à un responsable

---

## 🔒 17. SÉCURITÉ & CONFORMITÉ

### 17.1 RGPD
- Gestion des consentements
- Export des données utilisateur
- Suppression des données (droit à l'oubli)
- Politique de confidentialité
- Cookies (bannière)

### 17.2 Sauvegardes
- Sauvegardes automatiques (quotidiennes)
- Restauration
- Export complet de la base de données

### 17.3 Logs
- Historique des modifications
- Connexions admin
- Actions sensibles

---

## 🌍 18. MULTILINGUE

### 18.1 Langues
- **Français** (par défaut)
- **Fon** (optionnel)
- **Yoruba** (optionnel)
- **Anglais** (optionnel)

### 18.2 Traductions
- Interface admin
- Contenu frontend
- Emails
- Documents

---

## 🔧 19. CONFIGURATION SYSTÈME

### 19.1 Paramètres généraux
- Nom du site
- Description
- Email de contact principal
- Téléphone
- Adresse siège
- Réseaux sociaux (Facebook, YouTube, Twitter, Instagram)
- Fuseau horaire
- Format date/heure
- Devise (FCFA)

### 19.2 Paramètres emails
- SMTP (configuration)
- Email expéditeur
- Nom expéditeur
- Templates d'emails

### 19.3 SEO
- Meta titre global
- Meta description globale
- Google Analytics ID
- Google Search Console
- Sitemap.xml (auto-généré)
- Robots.txt

### 19.4 API & Intégrations
- **AELF API** : clé et configuration
- **Google Maps API** : pour cartes paroisses
- **Paiement mobile** : MTN/Moov credentials (sécurisés)
- **YouTube API** : pour galerie vidéos et validation des URLs
  - Validation de l'existence des vidéos
  - Récupération des métadonnées (titre, durée, vignette)
  - Statistiques de vues
- **Facebook Graph API** : pour validation des vidéos Facebook
- **Mailchimp/Sendinblue** : pour newsletters

---

## 📱 20. FONCTIONNALITÉS AVANCÉES

### 20.1 Recherche
- Recherche globale (articles, paroisses, pages, événements)
- Filtres avancés
- Suggestions automatiques
- Historique de recherche

### 20.2 Commentaires & Modération
- Système de commentaires sur articles
- Modération (approbation manuelle ou automatique)
- Signalement de contenu
- Réponses

### 20.3 Cache & Performance
- Cache des pages
- Cache API AELF
- Optimisation images (compression automatique)
- CDN (optionnel)

### 20.4 Mobile App (future)
- API REST pour application mobile
- Notifications push
- Mode offline

---

## 🏗️ 21. ARCHITECTURE TECHNIQUE

### 21.1 Base de données
**Tables principales** :
- `users` (utilisateurs)
- `roles` & `permissions`
- `articles`
- `categories`
- `tags`
- `parishes` (paroisses)
- `mass_schedules` (horaires messes)
- `mass_requests` (demandes de messes)
- `sacrament_requests`
- `donations`
- `events` (**structure détaillée ci-dessous**)
- `event_registrations`
- `clergy` (clergé)
- `institutions`
- `movements` (mouvements)
- `prayers`
- `meditations`
- `videos`
- `galleries` & `photos`
- `documents`
- `pages`
- `menus`
- `settings`
- `newsletters`
- `necrologies`
- `saints`
- `daily_readings`
- `comments`
- `contact_messages`
- `logs`

### 21.1.1 Structure de la table `events`
```sql
CREATE TABLE events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(250) UNIQUE NOT NULL,
  description TEXT,
  type ENUM('upcoming', 'live', 'past') NOT NULL DEFAULT 'upcoming',
  
  -- Dates et horaires
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP,
  display_date VARCHAR(50), -- Ex: "15 Août 2025" (format d'affichage)
  display_time VARCHAR(20), -- Ex: "10:00" (format d'affichage)
  
  -- Média
  image_url TEXT NOT NULL, -- Image de couverture
  
  -- Vidéo/Streaming
  platform ENUM('youtube', 'facebook', 'zoom', 'direct', NULL),
  video_url TEXT, -- URL de la vidéo/meeting
  embed_video BOOLEAN DEFAULT false, -- Afficher en embed ou redirection
  is_live BOOLEAN DEFAULT false, -- Événement actuellement en direct
  
  -- Localisation
  location VARCHAR(200),
  parish_id INTEGER REFERENCES parishes(id),
  
  -- Statistiques et infos
  attendees INTEGER, -- Nombre de participants estimé/réel
  capacity INTEGER, -- Capacité maximale
  
  -- Organisation
  organizer VARCHAR(150),
  contact_email VARCHAR(100),
  contact_phone VARCHAR(20),
  
  -- Inscription
  registration_required BOOLEAN DEFAULT false,
  registration_url TEXT,
  
  -- Publication
  status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
  featured BOOLEAN DEFAULT false, -- Affiché dans le carrousel
  display_order INTEGER, -- Ordre d'affichage dans le carrousel
  
  -- Métadonnées
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INTEGER REFERENCES users(id),
  updated_by INTEGER REFERENCES users(id),
  
  -- SEO
  meta_title VARCHAR(200),
  meta_description VARCHAR(300),
  
  CONSTRAINT valid_video_config CHECK (
    (platform IS NULL AND video_url IS NULL) OR
    (platform IS NOT NULL AND video_url IS NOT NULL)
  )
);

-- Index pour performance
CREATE INDEX idx_events_type ON events(type);
CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_events_featured ON events(featured);
CREATE INDEX idx_events_start_date ON events(start_date);
CREATE INDEX idx_events_display_order ON events(display_order);
```

### 21.2 Stack recommandée
**Backend** :
- Node.js + Express / NestJS
- OU Laravel (PHP)
- OU Django (Python)

**Base de données** :
- PostgreSQL (recommandé)
- OU MySQL/MariaDB

**Storage** :
- Cloudinary / AWS S3 pour médias
- OU stockage local

**Admin Panel** :
- React Admin
- OU Refine
- OU custom avec Shadcn UI

**Email** :
- SendGrid / Mailgun / AWS SES

---

## ✅ 22. PRIORITÉS DE DÉVELOPPEMENT

### Phase 1 (MVP - Minimum Viable Product)
1. ✅ Gestion des articles
2. ✅ Gestion des paroisses (basique)
3. ✅ Demandes de messes
4. ✅ Dons
5. ✅ Pages statiques
6. ✅ Menu/Navigation
7. ✅ Utilisateurs & rôles
8. ✅ Média (photos/vidéos)

### Phase 2
1. ✅ Événements & calendrier
2. ✅ Saints & lectures du jour (API AELF)
3. ✅ Prières & méditations
4. ✅ Institutions
5. ✅ Clergé complet
6. ✅ Newsletter

### Phase 3
1. ✅ Nécrologie
2. ✅ Sacrements (toutes les demandes)
3. ✅ Mouvements & communautés
4. ✅ Catéchèse
5. ✅ Multi-langue
6. ✅ Statistiques avancées

### Phase 4
1. ✅ Sous-sites paroisses (domaines)
2. ✅ Mobile app (API)
3. ✅ Paiement en ligne intégré
4. ✅ **Streaming live messes (YouTube/Facebook/Zoom embed)**
5. ✅ Chat/Support en ligne

---

## 📋 23. ENDPOINTS API POUR LE FRONTEND

### 23.1 Événements Carrousel
```
GET /api/events/carousel
```
**Paramètres** :
- `limit` (optionnel) : nombre d'événements à retourner (défaut: 5)
- `featured` (optionnel) : `true` pour les événements épinglés uniquement

**Réponse** :
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Messe de l'Assomption - En Direct",
      "type": "live",
      "date": "15 Août 2025",
      "time": "10:00",
      "image": "https://cdn.example.com/event-image.jpg",
      "link": "https://www.youtube.com/watch?v=VIDEO_ID",
      "platform": "youtube",
      "attendees": 1250,
      "description": "Célébration solennelle...",
      "isLive": true,
      "embedVideo": true
    }
  ]
}
```

### 23.2 Validation URL Vidéo
```
POST /api/events/validate-video-url
```
**Body** :
```json
{
  "url": "https://www.youtube.com/watch?v=VIDEO_ID",
  "platform": "youtube"
}
```

**Réponse** :
```json
{
  "valid": true,
  "videoId": "VIDEO_ID",
  "embedUrl": "https://www.youtube.com/embed/VIDEO_ID",
  "metadata": {
    "title": "Titre de la vidéo",
    "duration": "45:30",
    "thumbnail": "https://..."
  }
}
```

---

## 📞 CONTACT & SUPPORT

Pour toute question technique concernant le développement du backend :
- Email technique : dev@archidiocesedecotonou.org
- Documentation API : À créer après développement

---

**Document créé le : 1er Novembre 2025**  
**Dernière mise à jour : 4 Novembre 2025**  
**Version : 1.1** - Ajout streaming live YouTube/Facebook/Zoom embed

---

✝️ **Pour la plus grande gloire de Dieu**
