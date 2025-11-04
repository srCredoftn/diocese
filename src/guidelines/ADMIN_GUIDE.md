# 👨‍💼 Guide Administrateur - Gestion des Événements

## Vue d'ensemble

Ce guide est destiné aux administrateurs du site de l'Archidiocèse de Cotonou pour gérer les événements en direct, les vidéos YouTube, et les célébrations.

---

## 🎯 Accès Rapide

| Action | Fichier | Ligne |
|--------|---------|-------|
| Ajouter un événement | `/lib/api/events.ts` | Fonction `getMockEvents()` |
| Modifier un événement existant | `/lib/api/events.ts` | Trouvez l'événement par son `id` |
| Supprimer un événement | `/lib/api/events.ts` | Supprimez l'objet de l'événement |
| Changer l'ordre | `/lib/api/events.ts` | Réorganisez les objets dans le tableau |

---

## ➕ Ajouter un Nouvel Événement

### Étape 1 : Ouvrir le fichier
Ouvrez `/lib/api/events.ts`

### Étape 2 : Localiser la fonction
Trouvez la fonction `getMockEvents()` (vers la ligne 200)

### Étape 3 : Ajouter l'événement
Copiez-collez ce template avant le dernier événement :

```typescript
{
  id: 7,  // ⚠️ IMPORTANT : Incrémentez toujours (dernier ID + 1)
  title: "Titre de votre événement",
  type: 'live',  // Options : 'live', 'upcoming', 'past'
  date: '2025-12-25T10:00:00Z',  // Format : AAAA-MM-JJTHH:MM:SSZ
  time: '10:00',  // Heure à afficher (format 24h)
  image: 'https://...',  // URL de l'image de couverture
  platform: 'youtube',  // Options : 'youtube', 'facebook', 'tiktok', 'zoom'
  link: 'https://www.youtube.com/watch?v=abc123',  // Lien vers la vidéo
  attendees: 500,  // Nombre de participants (optionnel)
  description: 'Description de l\'événement',
  isLive: true,  // true = badge "EN DIRECT" animé
  embedVideo: true  // true = vidéo intégrée, false = image avec bouton
},
```

### Étape 4 : Personnaliser les champs

#### 📝 **title** - Titre de l'événement
```typescript
title: "Messe de Noël 2025"
```

#### 🏷️ **type** - Type d'événement

| Type | Quand utiliser | Badge affiché |
|------|----------------|---------------|
| `'live'` | Événement en cours maintenant | 🔴 EN DIRECT (rouge, animé) |
| `'upcoming'` | Événement futur | À VENIR (vert) |
| `'past'` | Événement passé/archive | ARCHIVE (gris) |

```typescript
type: 'live'  // ou 'upcoming' ou 'past'
```

#### 📅 **date** - Date de l'événement
Format ISO 8601 : `AAAA-MM-JJTHH:MM:SSZ`

```typescript
date: '2025-12-25T10:00:00Z'  // 25 décembre 2025, 10h00 UTC
```

💡 **Astuce :** Utilisez un convertisseur en ligne : https://www.timestamp-converter.com/

#### ⏰ **time** - Heure affichée
Format 24 heures, pour l'affichage seulement

```typescript
time: '10:00'  // Affiché aux utilisateurs
```

#### 🖼️ **image** - Image de couverture

**Option 1 : Miniature YouTube**
```typescript
image: 'https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg'
```

**Option 2 : Unsplash (recommandé)**
```typescript
image: 'https://images.unsplash.com/photo-...'
```

Trouvez des images sur : https://unsplash.com/s/photos/church-ceremony

#### 🎬 **platform** - Plateforme vidéo

| Plateforme | Utilisation |
|------------|-------------|
| `'youtube'` | Vidéos et lives YouTube |
| `'facebook'` | Lives Facebook |
| `'tiktok'` | Lives et vidéos TikTok |
| `'zoom'` | Conférences Zoom |

```typescript
platform: 'youtube'
```

#### 🔗 **link** - Lien vidéo

**YouTube** (tous formats acceptés) :
```typescript
link: 'https://www.youtube.com/watch?v=abc123'
link: 'https://youtu.be/abc123'
link: 'https://www.youtube.com/live/abc123'
```

**Facebook** :
```typescript
link: 'https://www.facebook.com/archidiocesedecotonou/videos/123456'
```

**Zoom** :
```typescript
link: 'https://zoom.us/j/1234567890'
```

#### 👥 **attendees** - Participants (optionnel)
```typescript
attendees: 1500
```

Laissez à `0` ou supprimez la ligne si vous ne voulez pas afficher

#### 📄 **description** - Description
```typescript
description: 'Célébration eucharistique dominicale en direct'
```

⚠️ **Attention aux apostrophes !** Utilisez `\'` dans les descriptions :
```typescript
description: 'Messe de l\'Avent'  // ✅ Correct
description: 'Messe de l'Avent'   // ❌ Erreur de syntaxe
```

#### 🔴 **isLive** - Indicateur de direct
```typescript
isLive: true   // Badge "🔴 EN DIRECT" animé
isLive: false  // Badge normal selon le type
```

#### 📺 **embedVideo** - Mode d'affichage

| Valeur | Résultat |
|--------|----------|
| `true` | Vidéo YouTube **intégrée** dans le carrousel (autoplay) |
| `false` | **Image** avec bouton play qui ouvre un nouvel onglet |

```typescript
embedVideo: true
```

**Recommandations :**
- ✅ `embedVideo: true` pour les lives et vidéos importantes
- ✅ `embedVideo: false` pour économiser la bande passante
- ✅ `embedVideo: false` pour les événements futurs (affiche l'image en attente)

---

## ✏️ Modifier un Événement Existant

### Étape 1 : Trouver l'événement
Dans `/lib/api/events.ts`, cherchez l'événement par son titre ou son ID :

```typescript
{
  id: 3,  // ← ID de l'événement
  title: "Ordination Sacerdotale 2024",
  // ...
}
```

### Étape 2 : Modifier les champs
Changez uniquement les champs nécessaires

**Exemple : Passer un événement de "live" à "archive"**
```typescript
// Avant
type: 'live',
isLive: true,

// Après
type: 'past',
isLive: false,
```

---

## 🗑️ Supprimer un Événement

### Méthode 1 : Suppression complète
Supprimez tout l'objet de l'événement :

```typescript
// AVANT (3 événements)
return [
  { id: 1, title: "Événement 1", ... },
  { id: 2, title: "Événement 2", ... },  // ← À supprimer
  { id: 3, title: "Événement 3", ... }
];

// APRÈS (2 événements)
return [
  { id: 1, title: "Événement 1", ... },
  { id: 3, title: "Événement 3", ... }
];
```

⚠️ **Attention :** N'oubliez pas de supprimer la virgule du dernier élément !

### Méthode 2 : Archivage (recommandé)
Changez simplement le type en `'past'` :

```typescript
{
  id: 2,
  type: 'past',  // Au lieu de 'live' ou 'upcoming'
  // ... reste inchangé
}
```

---

## 🔄 Changer l'Ordre des Événements

Les événements sont affichés dans l'ordre du tableau. Le **premier événement** sera affiché en premier dans le carrousel.

**Pour réorganiser :** Coupez et collez les événements dans l'ordre souhaité

```typescript
return [
  { id: 1, title: "Messe du Dimanche", ... },      // 1er affiché
  { id: 3, title: "Conférence Carême", ... },      // 2ème affiché
  { id: 2, title: "Ordination", ... }              // 3ème affiché
];
```

💡 **Conseil :** Mettez les événements "live" en premier

---

## 🎨 Obtenir des Images de Qualité

### Option 1 : Miniature YouTube automatique
Remplacez `VIDEO_ID` par l'ID de votre vidéo YouTube :

```
https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg
```

**Exemple :**
```
https://www.youtube.com/watch?v=jNQXAC9IVRw
                                  └─ VIDEO_ID ─┘

Image → https://img.youtube.com/vi/jNQXAC9IVRw/maxresdefault.jpg
```

### Option 2 : Unsplash (recommandé pour qualité)

1. Allez sur https://unsplash.com
2. Cherchez : `church ceremony`, `cathedral`, `religious celebration`
3. Cliquez sur l'image → Bouton "Copy URL"
4. Collez l'URL dans `image: '...'`

---

## 📋 Checklist Avant Publication

Avant d'enregistrer vos modifications :

- [ ] ✅ Chaque événement a un **ID unique**
- [ ] ✅ Le format de **date** est correct (`AAAA-MM-JJTHH:MM:SSZ`)
- [ ] ✅ L'**URL YouTube** est valide
- [ ] ✅ L'**URL de l'image** fonctionne
- [ ] ✅ Les apostrophes sont échappées : `l\'` au lieu de `l'`
- [ ] ✅ La virgule du dernier événement est supprimée : `...}` (pas `...},`)
- [ ] ✅ Tous les champs obligatoires sont remplis

---

## 🚨 Erreurs Courantes et Solutions

### ❌ "Unexpected token"
**Cause :** Virgule manquante ou en trop

**Solution :**
```typescript
// ❌ ERREUR : Virgule manquante
{ id: 1, title: "..." }
{ id: 2, title: "..." }

// ✅ CORRECT
{ id: 1, title: "..." },  // ← virgule
{ id: 2, title: "..." }   // ← pas de virgule au dernier
```

### ❌ "Unterminated string constant"
**Cause :** Apostrophe non échappée dans une chaîne

**Solution :**
```typescript
// ❌ ERREUR
description: "Messe de l'Avent"

// ✅ CORRECT
description: "Messe de l\'Avent"
```

### ❌ Les événements ne s'affichent pas
**Solution :**
1. Vérifiez la console du navigateur (F12)
2. Assurez-vous que le tableau `return [...]` contient au moins 1 événement
3. Vérifiez qu'il n'y a pas d'erreurs de syntaxe JavaScript

### ❌ La vidéo YouTube ne se charge pas
**Solutions :**
1. Mettez `embedVideo: false` (affiche l'image avec bouton)
2. Vérifiez que la vidéo n'a pas désactivé l'intégration
3. Testez l'URL dans un navigateur

---

## 🔐 Passage au Backend Supabase

Actuellement, les événements sont stockés dans le code source. Pour une gestion via base de données :

### Avantages du Backend
- ✅ Modification sans toucher au code
- ✅ Interface d'administration web
- ✅ Gestion multi-utilisateurs
- ✅ Historique des modifications
- ✅ Planification automatique

### Étapes de Migration
1. Consultez `/BACKEND_ADMIN_REQUIREMENTS.md`
2. Créez un compte Supabase : https://supabase.com
3. Suivez les instructions de configuration
4. Un panneau d'administration sera alors disponible

---

## 📞 Support

### Documentation Technique
- Guide YouTube : `/guidelines/YOUTUBE_INTEGRATION.md`
- Documentation API : `/lib/api/README.md`
- Backend : `/BACKEND_ADMIN_REQUIREMENTS.md`

### Ressources Externes
- Unsplash : https://unsplash.com
- Convertisseur de dates : https://www.timestamp-converter.com
- Documentation YouTube : https://developers.google.com/youtube

---

## 📖 Exemples Complets

### Exemple 1 : Messe Dominicale en Direct
```typescript
{
  id: 1,
  title: "Messe Dominicale - En Direct",
  type: 'live',
  date: '2025-11-10T09:00:00Z',
  time: '09:00',
  image: 'https://images.unsplash.com/photo-1738744655193-706236bd4480',
  platform: 'youtube',
  link: 'https://www.youtube.com/watch?v=abc123def456',
  attendees: 1500,
  description: 'Célébration eucharistique dominicale en direct de la Cathédrale Notre-Dame',
  isLive: true,
  embedVideo: true
}
```

### Exemple 2 : Événement à Venir
```typescript
{
  id: 2,
  title: "Pèlerinage Marial à Dassa",
  type: 'upcoming',
  date: '2025-12-08T06:00:00Z',
  time: '06:00',
  image: 'https://images.unsplash.com/photo-1761574373001-4677c1548397',
  platform: 'youtube',
  link: 'https://www.youtube.com/watch?v=future789',
  attendees: 0,
  description: 'Grand pèlerinage annuel à la grotte mariale de Dassa-Zoumé',
  isLive: false,
  embedVideo: false  // Affiche l'image jusqu'au jour J
}
```

### Exemple 3 : Archive Vidéo
```typescript
{
  id: 3,
  title: "Ordination Sacerdotale 2024",
  type: 'past',
  date: '2024-06-15T10:00:00Z',
  time: '10:00',
  image: 'https://img.youtube.com/vi/past123/maxresdefault.jpg',
  platform: 'youtube',
  link: 'https://youtu.be/past123',
  attendees: 2800,
  description: 'Ordination de 5 nouveaux prêtres pour l\'Archidiocèse de Cotonou',
  isLive: false,
  embedVideo: true  // Vidéo intégrée pour revisionner
}
```

---

**Dernière mise à jour :** Novembre 2025  
**Archidiocèse de Cotonou** - Documentation Administrateur
