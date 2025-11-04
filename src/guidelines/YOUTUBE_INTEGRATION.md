# 📺 Guide d'Intégration YouTube - Archidiocèse de Cotonou

## Vue d'ensemble

Ce guide explique comment ajouter et gérer des vidéos YouTube dans le carrousel d'événements.

---

## 🎥 Formats d'URL YouTube Supportés

Le système détecte automatiquement et convertit tous les formats d'URL YouTube :

### ✅ Format Standard
```
https://www.youtube.com/watch?v=jNQXAC9IVRw
```

### ✅ Format Court (youtu.be)
```
https://youtu.be/jNQXAC9IVRw
```

### ✅ Format Embed Direct
```
https://www.youtube.com/embed/jNQXAC9IVRw
```

### ✅ Format Live YouTube
```
https://www.youtube.com/live/jNQXAC9IVRw
```

---

## 📝 Ajouter une Vidéo YouTube

### Étape 1 : Obtenir l'URL de la vidéo

1. Allez sur YouTube et trouvez votre vidéo
2. Cliquez sur "Partager"
3. Copiez l'URL (n'importe quel format fonctionne)

### Étape 2 : Ajouter l'événement dans le code

Ouvrez `/lib/api/events.ts` et ajoutez votre événement dans la fonction `getMockEvents()` :

```typescript
{
  id: 7,  // Incrémentez l'ID
  title: "Messe de Noël 2025",
  type: 'live',  // 'live', 'upcoming', ou 'past'
  date: '2025-12-25T10:00:00Z',  // Format ISO 8601
  time: '10:00',  // Heure à afficher
  image: 'https://images.unsplash.com/photo-...',  // Image de couverture
  platform: 'youtube',
  link: 'https://www.youtube.com/watch?v=VOTRE_VIDEO_ID',
  attendees: 500,  // Nombre de participants (optionnel)
  description: 'Célébration de la messe de Noël en direct',
  isLive: true,  // true si en direct actuellement
  embedVideo: true  // true = vidéo intégrée, false = image avec bouton
}
```

---

## 🎛️ Options de Configuration

### **type** - Statut de l'événement

| Valeur | Badge | Description |
|--------|-------|-------------|
| `'live'` | 🔴 EN DIRECT (rouge, animé) | Événement en cours |
| `'upcoming'` | À VENIR (vert) | Événement futur |
| `'past'` | ARCHIVE (gris) | Événement passé |

### **embedVideo** - Mode d'affichage

| Valeur | Comportement |
|--------|--------------|
| `true` | La vidéo YouTube est **intégrée** directement dans le carrousel (autoplay) |
| `false` | Affiche l'**image** avec un bouton play qui ouvre YouTube dans un nouvel onglet |

### **isLive** - Indicateur de direct

- `true` : Affiche le badge "🔴 EN DIRECT" avec animation pulse
- `false` : Affiche le badge selon le type

---

## 💡 Cas d'Usage Recommandés

### 🔴 Live en Direct avec Vidéo Intégrée
**Parfait pour** : Messes en direct, conférences live

```typescript
{
  type: 'live',
  embedVideo: true,
  isLive: true
}
```

### 📹 Archive avec Vidéo Intégrée  
**Parfait pour** : Revisionner les événements passés

```typescript
{
  type: 'past',
  embedVideo: true,
  isLive: false
}
```

### 🖼️ Événement Futur avec Image
**Parfait pour** : Annoncer un événement à venir sans vidéo

```typescript
{
  type: 'upcoming',
  embedVideo: false,
  isLive: false
}
```

### 🎬 Archive avec Bouton Play
**Parfait pour** : Économiser la bande passante, afficher plusieurs archives

```typescript
{
  type: 'past',
  embedVideo: false,
  isLive: false
}
```

---

## 🎨 Trouver des Images de Couverture

### Option 1 : Miniature YouTube
Récupérez la miniature automatiquement :
```
https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg
```

### Option 2 : Unsplash (recommandé)
Utilisez des images professionnelles :
- Cérémonies religieuses : `https://unsplash.com/s/photos/church-ceremony`
- Cathédrales : `https://unsplash.com/s/photos/cathedral`
- Messes : `https://unsplash.com/s/photos/mass-service`

---

## 🚀 Paramètres Vidéo YouTube

Le système ajoute automatiquement ces paramètres pour optimiser l'expérience :

```
?autoplay=1           → Lecture automatique quand la carte devient active
&rel=0                → N'affiche pas les vidéos suggérées à la fin
&modestbranding=1     → Logo YouTube minimaliste
&playsinline=1        → Lecture inline sur mobile
```

---

## 📱 Comportement du Carrousel

### Desktop (≥768px)
- Affiche **3 cartes** : gauche (60% opacité), centre (100%, active), droite (60% opacité)
- Seule la **carte centrale** affiche la vidéo intégrée
- Les cartes latérales affichent toujours l'image

### Mobile (<768px)
- Affiche **1 carte** : la carte active uniquement
- La vidéo s'intègre si `embedVideo: true`

### Auto-rotation
- Le carrousel change automatiquement toutes les **5 secondes**
- Pause si l'utilisateur interagit (navigation manuelle)

---

## 🔧 Dépannage

### ❌ La vidéo ne s'affiche pas

**Vérifications :**
1. L'URL YouTube est-elle valide ?
2. `embedVideo` est-il à `true` ?
3. La vidéo YouTube autorise-t-elle l'intégration ? (certaines vidéos désactivent l'embed)
4. Vérifiez la console navigateur pour les erreurs

**Solution :** Mettez `embedVideo: false` pour afficher l'image avec bouton de lien

### ❌ La vidéo ne démarre pas automatiquement

**Cause :** Les navigateurs modernes bloquent l'autoplay sans interaction utilisateur

**Solution :** C'est normal. L'utilisateur doit cliquer sur la carte pour démarrer la lecture

### ❌ Erreur "URL YouTube invalide"

**Solution :** Vérifiez que l'URL contient bien un ID vidéo valide

---

## 📊 Exemples Complets

### Exemple 1 : Messe Dominicale Live
```typescript
{
  id: 1,
  title: "Messe Dominicale - En Direct",
  type: 'live',
  date: '2025-11-10T09:00:00Z',
  time: '09:00',
  image: 'https://images.unsplash.com/photo-1738744655193-706236bd4480',
  platform: 'youtube',
  link: 'https://www.youtube.com/watch?v=abc123def',
  attendees: 1500,
  description: 'Célébration eucharistique dominicale en direct de la Cathédrale',
  isLive: true,
  embedVideo: true
}
```

### Exemple 2 : Ordination Sacerdotale (Archive)
```typescript
{
  id: 2,
  title: "Ordination Sacerdotale 2024",
  type: 'past',
  date: '2024-06-15T10:00:00Z',
  time: '10:00',
  image: 'https://images.unsplash.com/photo-1714225304174-ae49c86f7dbd',
  platform: 'youtube',
  link: 'https://youtu.be/xyz789abc',
  attendees: 2800,
  description: 'Ordination de 5 nouveaux prêtres pour l\'Archidiocèse',
  isLive: false,
  embedVideo: true
}
```

### Exemple 3 : Conférence à Venir
```typescript
{
  id: 3,
  title: "Conférence Carême 2026",
  type: 'upcoming',
  date: '2026-03-15T15:00:00Z',
  time: '15:00',
  image: 'https://images.unsplash.com/photo-1762013728479-88478398c7ff',
  platform: 'youtube',
  link: 'https://www.youtube.com/watch?v=future123',
  attendees: 0,
  description: 'Série de conférences pour le temps du Carême',
  isLive: false,
  embedVideo: false  // L'image s'affiche jusqu'au jour J
}
```

---

## 🔐 Passer au Backend Réel

Actuellement, les événements sont stockés dans le code (`getMockEvents()`).

Pour utiliser une vraie base de données Supabase :

1. Consultez `/BACKEND_ADMIN_REQUIREMENTS.md`
2. Configurez Supabase
3. Décommentez le code dans `/lib/api/events.ts` (lignes 19-53)
4. Supprimez `return getMockEvents();` (ligne 17)

Vous pourrez alors gérer les événements via un panneau d'administration !

---

## 📞 Support

Pour toute question :
- Voir `/lib/api/README.md` pour la documentation API complète
- Voir `/BACKEND_ADMIN_REQUIREMENTS.md` pour le backend
- Consulter la documentation YouTube : https://developers.google.com/youtube/iframe_api_reference

---

**Dernière mise à jour :** Novembre 2025  
**Archidiocèse de Cotonou** - Site Web Officiel
