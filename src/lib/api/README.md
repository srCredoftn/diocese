# 📚 API Documentation - Events Management

## Vue d'ensemble

Ce dossier contient les services pour communiquer avec le backend pour :
- **Événements en direct** (`events.ts`) - Messes en live, vidéos YouTube, etc.
- **Événements à venir** (`upcomingEvents.ts`) - Calendrier des célébrations, messes, pèlerinages
- **Discussions paroissiales** (`discussions.ts`) - Actualités et communications officielles

## 📋 Services Disponibles

### 1. Events (Événements en direct) - `events.ts`
Gestion des événements en direct et vidéos YouTube/Facebook.

### 2. Upcoming Events (Événements à venir) - `upcomingEvents.ts`
Calendrier des messes, célébrations, pèlerinages et retraites.  
📖 **Documentation détaillée** : `/guidelines/UPCOMING_EVENTS_BACKEND.md`

### 3. Discussions (Actualités paroissiales) - `discussions.ts`
Gestion des publications officielles de l'archidiocèse et des paroisses.

---

## 🔧 Configuration

### Variables d'environnement requises

Créez un fichier `.env.local` à la racine du projet :

```env
# API Configuration
REACT_APP_API_URL=https://your-api-url.com/api

# Supabase Configuration (optionnel)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 📦 Installation

Les fonctions API utilisent le SDK Supabase. Assurez-vous d'avoir installé :

```bash
npm install @supabase/supabase-js
```

## 🎯 Utilisation

### Importer les fonctions

```typescript
import { getEvents, getEventById, createEvent, updateEvent, deleteEvent } from '@/lib/api/events';
```

### Exemples d'utilisation

#### 1. Récupérer tous les événements

```typescript
// Sans filtre
const events = await getEvents();

// Avec filtres
const liveEvents = await getEvents({ 
  status: 'live',
  limit: 10 
});

const youtubeEvents = await getEvents({ 
  platform: 'youtube' 
});
```

#### 2. Récupérer un événement par ID

```typescript
const event = await getEventById(1);
if (event) {
  console.log(event.title);
}
```

#### 3. Créer un nouvel événement (Admin)

```typescript
const newEvent = await createEvent({
  title: "Messe dominicale en direct",
  type: "live",
  date: "2025-11-10T10:00:00Z",
  time: "10:00",
  image: "https://example.com/image.jpg",
  link: "https://www.youtube.com/watch?v=VIDEO_ID",
  platform: "youtube",
  description: "Célébration eucharistique dominicale",
  isLive: true,
  embedVideo: true
});
```

#### 4. Mettre à jour un événement (Admin)

```typescript
const updatedEvent = await updateEvent(1, {
  type: "past",
  isLive: false,
  attendees: 1500
});
```

#### 5. Supprimer un événement (Admin)

```typescript
const success = await deleteEvent(1);
if (success) {
  console.log("Événement supprimé avec succès");
}
```

## 🔒 Authentification

Les endpoints de création, modification et suppression nécessitent une authentification admin.

Pour ajouter l'authentification, vous devrez :

1. Configurer Supabase Auth
2. Créer une table `admin_users`
3. Ajouter le token dans les headers :

```typescript
const token = await supabase.auth.getSession();

fetch('/api/events', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## 🎨 Types TypeScript

Tous les types sont définis dans `/types/events.ts` :

- `Event` : Structure d'un événement
- `EventStatus` : 'upcoming' | 'live' | 'past'
- `VideoPlatform` : 'youtube' | 'zoom' | 'facebook' | 'tiktok' | 'direct'
- `EventsApiResponse` : Réponse API pour liste
- `EventApiResponse` : Réponse API pour événement unique
- `EventFilters` : Paramètres de filtrage
- `EventPayload` : Données pour créer/modifier

## 🚀 Déploiement

### Étapes pour connecter Supabase

1. **Créer un projet Supabase** : https://supabase.com
2. **Exécuter le schéma SQL** (voir `/BACKEND_ADMIN_REQUIREMENTS.md`)
3. **Configurer les variables d'environnement**
4. **Activer Row Level Security (RLS)**
5. **Créer les policies de sécurité**

### Script SQL complet

Voir la section "0.4 Schéma de table Supabase" dans `/BACKEND_ADMIN_REQUIREMENTS.md`

## 📊 Données mockées

En attendant la connexion au backend, les fonctions retournent automatiquement des données mockées en cas d'erreur.

Pour désactiver les données mockées et afficher les erreurs réelles :

```typescript
// Dans events.ts, commentez cette ligne :
return getMockEvents();

// Et remplacez par :
throw error;
```

## 🛠️ Développement

### Tester l'API localement

1. Installez les dépendances
2. Configurez les variables d'environnement
3. Lancez le serveur de développement :

```bash
npm run dev
```

4. Les endpoints seront disponibles sur `http://localhost:3000/api/events`

## 📝 TODO

- [ ] Implémenter l'authentification admin
- [ ] Ajouter la validation des URLs vidéo
- [ ] Implémenter le cache pour améliorer les performances
- [ ] Ajouter la pagination
- [ ] Créer des webhooks pour YouTube/Facebook API
- [ ] Ajouter les tests unitaires
- [ ] Implémenter le rate limiting
- [ ] Ajouter les logs d'audit

## 📞 Support

Pour toute question, consultez :
- Documentation Supabase : https://supabase.com/docs
- Guide d'intégration vidéo : `/BACKEND_ADMIN_REQUIREMENTS.md`
