# Page Actualités Paroissiales - Documentation

## 📍 Emplacement
**URL:** `/communautes/discussions`

## 🎯 Concept

Cette page n'est **PAS** un réseau social personnel. C'est un **fil d'actualités officielles** où :

✅ **Qui peut poster ?**
- L'Archidiocèse de Cotonou
- Les Paroisses officielles uniquement

❌ **Qui ne peut PAS poster ?**
- Les individus (prêtres, religieux, laïcs)
- Les groupes de prière
- Les mouvements

👥 **Les fidèles peuvent :**
- Réagir aux publications (Je prie, Amen, J'aime)
- Commenter les publications
- Partager les publications
- Sauvegarder pour relire plus tard

## 🎨 Design Premium

### Caractéristiques visuelles

1. **Hero Section élégante**
   - Gradient moderne avec effets de lumière
   - Icône monumentale
   - Titre impactant
   - Badges de confiance (Publications officielles, Communauté active)

2. **Cards sophistiquées**
   - Bordure gauche colorée selon la catégorie
   - Ombre subtile avec effet hover
   - Logo de la paroisse avec badge vérifié
   - Layout en 3 sections : En-tête / Contenu / Actions

3. **Hiérarchie visuelle claire**
   - **Titre** : Grand, gras, visible
   - **Catégorie** : Badge coloré avec icône
   - **Métadonnées** : Localisation, timestamp, statut
   - **Contenu** : Texte aéré avec bouton "Voir plus"

4. **Animations fluides**
   - Apparition des cards avec stagger
   - Expansion des commentaires
   - Hover effects sur tous les boutons
   - Transitions douces

## 📊 Catégories de publications

| Catégorie | Icône | Couleur | Usage |
|-----------|-------|---------|-------|
| **Annonce** | 📢 | Bleu | Communications générales |
| **Événement** | 📅 | Violet | Messes, concerts, pèlerinages |
| **Prière** | 🙏 | Rose | Neuvaines, chapelet, intercessions |
| **Enseignement** | 📖 | Vert | Catéchèses, formations |
| **Actualité** | 📰 | Ambre | Nouvelles diocésaines |
| **Urgent** | 🆘 | Rouge | Collectes, demandes urgentes |

## 📦 Fichiers

### Composants
- **`/pages/DiscussionsPage.tsx`** - Composant principal (design premium)
- **`/data/mockParishDiscussions.ts`** - 8 publications officielles
- **`/types/discussions.ts`** - Définitions TypeScript (à mettre à jour)
- **`/lib/api/discussions.ts`** - Client API (à mettre à jour)

## 🎨 Structure d'une publication

```typescript
{
  id: number,
  author: {
    name: "Paroisse Saint-Michel" | "Archidiocèse de Cotonou",
    type: "parish" | "archdiocese",
    logo: string,
    location?: string, // Seulement pour paroisses
    verified: true // Badge vérifié
  },
  category: "announcement" | "event" | "prayer" | "teaching" | "news" | "urgent",
  timestamp: string,
  title: string, // Nouveau : Titre accrocheur
  content: string,
  image?: string,
  attachments?: Array<{
    type: "pdf" | "image" | "video",
    url: string,
    name: string
  }>,
  reactions: {
    pray: number,
    amen: number,
    love: number
  },
  comments: Comment[],
  shares: number,
  views: number, // Nouveau : Nombre de vues
  pinned?: boolean, // Nouveau : Épinglé en haut
  featured?: boolean // Nouveau : Mis en avant
}
```

## 📊 Données mockées - 8 Publications

1. **Archidiocèse** - Message de l'Archevêque pour l'Avent (Annonce, Épinglé, Vedette)
2. **Cathédrale Notre-Dame** - Concert de l'Avent le 10 décembre (Événement, Vedette)
3. **Saint-Michel Archange** - Neuvaine à Saint Michel 21-29 nov (Prière)
4. **Sacré-Cœur** - Catéchèse pour adultes cycle Avent (Enseignement)
5. **Saint-Paul** - Collecte urgente famille sinistrée (Urgent, Épinglé)
6. **Archidiocèse** - Ordination sacerdotale 14 novembre (Actualité)
7. **Sainte-Rita** - Pèlerinage marial à Arigbo 23 nov (Événement)
8. **Saint-Joseph** - Lancement Pastorale des Jeunes (Annonce)

### Statistiques totales
- **15,252 vues cumulées**
- **5,687 réactions** (Je prie, Amen, J'aime)
- **16 commentaires**
- **1,118 partages**

## 🎯 Fonctionnalités

### 1. Filtrage par catégorie
- Bouton "Tout voir" (par défaut)
- 6 boutons de catégories avec icônes
- Compteur de publications filtrées
- Animation smooth lors du changement

### 2. Tri des publications
- **Récents** : Ordre chronologique inverse (défaut)
- **Populaires** : Par nombre de vues
- **+ Réactions** : Par nombre total de réactions

### 3. Réactions
3 types uniquement (simplifié) :
- **🙏 Amen** (Ambre)
- **✨ Je prie** (Violet)  
- **❤️ J'aime** (Rouge)

Compteurs affichés directement sur les boutons.

### 4. Commentaires
- Zone de commentaire avec avatar
- Badge "Paroissien" pour les membres
- Possibilité de répondre
- Bouton J'aime sur chaque commentaire
- **Réponses officielles** : Les paroisses peuvent répondre aux questions

### 5. Chargement progressif
- 5 publications initialement
- Bouton "Charger plus" avec compteur
- Message de fin élégant
- Message si aucun résultat dans la catégorie

### 6. Fonctionnalités premium
- **Épingler** : Posts importants en haut
- **Mettre en vedette** : Badge étoile dorée
- **Pièces jointes** : PDF, images, vidéos téléchargeables
- **Expansion du texte** : "Voir plus" si > 400 caractères
- **Sauvegarde** : Icône bookmark

## 🎨 Code couleur des bordures

```css
Urgent    → border-red-500 shadow-red-100
Événement → border-purple-500 shadow-purple-100
Prière    → border-pink-500 shadow-pink-100
Autres    → border-blue-500 shadow-blue-100
```

## 📱 Responsive Design

### Desktop (lg+)
- Layout optimal avec toutes les fonctionnalités
- Filtres et tri sur une seule ligne
- Texte complet dans les boutons

### Tablette (md)
- Adaptation des espacements
- Filtres et tri empilés si nécessaire

### Mobile (sm)
- Texte des boutons de réaction masqué (icônes seulement)
- Filtres en scroll horizontal
- Cards pleine largeur
- Padding réduit

## 🔐 Permissions Backend

### Créer une publication
**Requis :**
- Authentification via compte paroisse
- Rôle : `parish_admin` ou `archdiocese_admin`
- Vérification du logo/nom officiel

**Champs obligatoires :**
- `author` (vérifié automatiquement)
- `category`
- `title`
- `content`

**Champs optionnels :**
- `image`
- `attachments`
- `pinned` (archidiocèse uniquement)
- `featured` (archidiocèse uniquement)

### Réagir / Commenter
**Requis :**
- Authentification fidèle (simple compte utilisateur)
- Email vérifié

### Modération
**Suppression de commentaires :**
- Curé de la paroisse concernée
- Archidiocèse (tous les commentaires)

**Signalements :**
- Tout utilisateur peut signaler
- Examen par modérateur sous 24h

## 🚀 Intégration Backend

### 1. Tables Supabase

```sql
-- Table publications officielles
CREATE TABLE parish_posts (
  id BIGSERIAL PRIMARY KEY,
  author_id UUID REFERENCES parishes(id), -- Table paroisses
  author_type VARCHAR(20) CHECK (author_type IN ('parish', 'archdiocese')),
  category VARCHAR(20) CHECK (category IN ('announcement', 'event', 'prayer', 'teaching', 'news', 'urgent')),
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  attachments JSONB,
  pinned BOOLEAN DEFAULT false,
  featured BOOLEAN DEFAULT false,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table réactions
CREATE TABLE parish_post_reactions (
  id BIGSERIAL PRIMARY KEY,
  post_id BIGINT REFERENCES parish_posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  reaction_type VARCHAR(10) CHECK (reaction_type IN ('pray', 'amen', 'love')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(post_id, user_id, reaction_type)
);

-- Table commentaires
CREATE TABLE parish_post_comments (
  id BIGSERIAL PRIMARY KEY,
  post_id BIGINT REFERENCES parish_posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  parent_comment_id BIGINT REFERENCES parish_post_comments(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table partages
CREATE TABLE parish_post_shares (
  id BIGSERIAL PRIMARY KEY,
  post_id BIGINT REFERENCES parish_posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  shared_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table vues
CREATE TABLE parish_post_views (
  post_id BIGINT REFERENCES parish_posts(id) ON DELETE CASCADE,
  user_id UUID,
  viewed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(post_id, user_id)
);
```

### 2. Row Level Security (RLS)

```sql
-- Publications : Tout le monde peut lire, seules paroisses peuvent créer
ALTER TABLE parish_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lecture publique" ON parish_posts FOR SELECT USING (true);

CREATE POLICY "Création paroisse/archidiocèse" ON parish_posts FOR INSERT
WITH CHECK (
  auth.uid() IN (
    SELECT user_id FROM parish_admins WHERE parish_id = author_id
  )
);

-- Commentaires : Utilisateurs authentifiés
ALTER TABLE parish_post_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lecture publique" ON parish_post_comments FOR SELECT USING (true);

CREATE POLICY "Création authentifié" ON parish_post_comments FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Suppression auteur ou modérateur" ON parish_post_comments FOR DELETE
USING (
  auth.uid() = user_id OR
  auth.uid() IN (SELECT user_id FROM moderators)
);
```

### 3. Endpoints API

```typescript
// GET /api/parish-posts
// Paramètres : category?, sort?, limit?, offset?
export async function getParishPosts(params: {
  category?: string;
  sort?: 'recent' | 'popular' | 'reactions';
  limit?: number;
  offset?: number;
}) {
  // Implémenter avec Supabase
}

// POST /api/parish-posts (Admin paroisse uniquement)
export async function createParishPost(data: ParishPostCreate) {
  // Vérifier permissions
  // Uploader image si nécessaire
  // Créer la publication
}

// POST /api/parish-posts/:id/react
export async function reactToPost(postId: number, reactionType: string) {
  // Toggle reaction
  // Mettre à jour compteur
}

// POST /api/parish-posts/:id/comment
export async function commentPost(postId: number, content: string) {
  // Créer commentaire
  // Notifier paroisse
}

// POST /api/parish-posts/:id/share
export async function sharePost(postId: number) {
  // Enregistrer partage
  // Incrémenter compteur
}

// POST /api/parish-posts/:id/view
export async function trackView(postId: number) {
  // Enregistrer vue unique par user
  // Incrémenter compteur
}
```

### 4. Remplacer les données mockées

```typescript
// Au lieu de
import { mockParishPosts } from '../data/mockParishDiscussions';

// Utiliser
import { getParishPosts } from '../lib/api/parishDiscussions';

function DiscussionsPage() {
  const { data: posts, isLoading } = useQuery({
    queryKey: ['parish-posts', category, sortBy],
    queryFn: () => getParishPosts({ category, sort: sortBy, limit: displayedPosts })
  });
  
  // ...
}
```

## 🎨 Personnalisation

### Nombre de posts affichés initialement
```typescript
const [displayedPosts, setDisplayedPosts] = useState(5); // Modifier ici
```

### Longueur avant troncature
```typescript
const shouldTruncate = post.content.length > 400; // Modifier le 400
```

### Couleurs des catégories
Modifier dans `/data/mockParishDiscussions.ts` :
```typescript
export const categoryConfig = {
  announcement: { label: "Annonce", color: "blue", icon: "📢" },
  // ...
};
```

## ✨ Améliorations futures

### Phase 1 (Backend)
- [ ] Connexion Supabase
- [ ] CRUD publications (admin paroisse)
- [ ] Système de réactions
- [ ] Système de commentaires
- [ ] Compteurs en temps réel

### Phase 2 (Fonctionnalités)
- [ ] Notifications push (nouvelle publication)
- [ ] Newsletter email (résumé hebdomadaire)
- [ ] Recherche dans les publications
- [ ] Archives par mois/année
- [ ] Export PDF des publications importantes
- [ ] Calendrier des événements annoncés

### Phase 3 (Admin)
- [ ] Dashboard paroisse (statistiques)
- [ ] Programmation de publications
- [ ] Brouillons
- [ ] Modération commentaires
- [ ] Analytics (portée, engagement)
- [ ] Templates de publications

### Phase 4 (Avancé)
- [ ] Application mobile (React Native)
- [ ] Notifications WhatsApp (opt-in)
- [ ] Intégration avec calendrier Google
- [ ] Multi-langues (Français, Fon, Yoruba)
- [ ] Mode offline (PWA)
- [ ] Partage direct sur réseaux sociaux

## 📊 Métriques à suivre

### Engagement
- Taux de réaction par publication
- Taux de commentaires
- Taux de partage
- Temps de lecture moyen

### Portée
- Vues par publication
- Vues par catégorie
- Paroisses les plus actives
- Heures de pointe

### Qualité
- Nombre de signalements
- Commentaires supprimés (%)
- Satisfaction (sondages)

## 📞 Support

- Documentation backend : `/BACKEND_ADMIN_REQUIREMENTS.md`
- Types TypeScript : `/types/discussions.ts` (à mettre à jour)
- API client : `/lib/api/discussions.ts` (à renommer en parishDiscussions.ts)

---

**Dernière mise à jour** : 4 novembre 2025  
**Version** : 2.0.0 - Design Premium Institutionnel  
**Statut** : ✅ Frontend complet - Backend en attente
