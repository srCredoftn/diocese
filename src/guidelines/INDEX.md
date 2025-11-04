# 📚 Documentation - Site Archidiocèse de Cotonou

## Vue d'ensemble

Bienvenue dans la documentation du site web de l'Archidiocèse de Cotonou. Cette documentation vous guidera pour gérer les événements, intégrer des vidéos YouTube, et maintenir le site.

---

## 📖 Guides Disponibles

### 👨‍💼 Pour les Administrateurs

#### [ADMIN_GUIDE.md](./ADMIN_GUIDE.md) - 🌟 GUIDE PRINCIPAL
**📌 Lisez ce guide en premier !**

Guide complet pour gérer les événements au quotidien :
- ➕ Ajouter un nouvel événement
- ✏️ Modifier un événement existant
- 🗑️ Supprimer un événement
- 🔄 Changer l'ordre des événements
- 🎨 Obtenir des images de qualité
- 🚨 Résolution des erreurs courantes
- 📋 Checklist avant publication

**Qui doit lire ce guide :**
- Administrateurs du site
- Responsables de communication
- Gestionnaires de contenu

---

### 📺 Pour l'Intégration Vidéo

#### [YOUTUBE_INTEGRATION.md](./YOUTUBE_INTEGRATION.md) - Guide YouTube
Documentation technique pour l'intégration de vidéos YouTube :
- 🎥 Formats d'URL supportés (watch, youtu.be, embed, live)
- 📝 Ajouter une vidéo YouTube étape par étape
- 🎛️ Options de configuration (embedVideo, isLive, type)
- 💡 Cas d'usage recommandés
- 🔧 Dépannage vidéo
- 📊 Exemples complets avec code

**Qui doit lire ce guide :**
- Administrateurs techniques
- Webmasters
- Développeurs

---

## 🚀 Démarrage Rapide

### Vous êtes administrateur et vous voulez...

#### ➕ Ajouter un événement en direct YouTube
```
1. Lisez : ADMIN_GUIDE.md (Section "Ajouter un Événement")
2. Ouvrez : /lib/api/events.ts
3. Copiez le template d'événement
4. Collez l'URL YouTube (tous formats acceptés)
5. Configurez embedVideo: true pour intégrer la vidéo
```

#### 📺 Intégrer une messe en live
```
1. Obtenez l'URL de votre live YouTube
2. Ouvrez : /lib/api/events.ts
3. Ajoutez un événement avec :
   - type: 'live'
   - isLive: true
   - embedVideo: true
   - link: 'https://www.youtube.com/watch?v=...'
```

#### ✏️ Changer un événement de "live" à "archive"
```
1. Ouvrez : /lib/api/events.ts
2. Trouvez votre événement par son titre
3. Changez :
   - type: 'live' → type: 'past'
   - isLive: true → isLive: false
```

---

## 📂 Structure du Projet

```
/
├── components/
│   ├── EventsCarousel.tsx    ⭐ Carrousel d'événements
│   ├── VideoPlayer.tsx       ⭐ Lecteur vidéo multi-plateforme
│   └── ...
│
├── lib/
│   └── api/
│       ├── events.ts         ⭐⭐⭐ MODIFIEZ ICI pour les événements
│       └── README.md         Documentation API complète
│
├── types/
│   └── events.ts            Types TypeScript des événements
│
├── guidelines/              📍 VOUS ÊTES ICI
│   ├── INDEX.md                 (Ce fichier)
│   ├── ADMIN_GUIDE.md       ⭐⭐⭐ Guide administrateur principal
│   ├── YOUTUBE_INTEGRATION.md   Guide technique YouTube
│   └── Guidelines.md            Template système
│
└── BACKEND_ADMIN_REQUIREMENTS.md  Configuration Supabase (futur)

⭐ = Important à connaître
⭐⭐⭐ = Fichier que vous modifierez souvent
```

---

## 🎯 Fichier Principal : `/lib/api/events.ts`

C'est ici que vous gérez tous les événements. Structure :

```typescript
export function getMockEvents(): Event[] {
  return [
    {
      id: 1,
      title: "Messe du Dimanche",
      type: 'live',        // 'live', 'upcoming', 'past'
      date: '2025-11-10T09:00:00Z',
      time: '09:00',
      image: 'https://...',
      platform: 'youtube', // 'youtube', 'facebook', 'tiktok', 'zoom'
      link: 'https://www.youtube.com/watch?v=...',
      attendees: 1500,
      description: 'Description...',
      isLive: true,       // Badge "EN DIRECT" animé
      embedVideo: true    // true = vidéo intégrée, false = image + bouton
    },
    // ... autres événements
  ];
}
```

---

## 📋 Badges de Statut

Le carrousel affiche automatiquement des badges selon le type :

| Type | Badge | Couleur | Animation |
|------|-------|---------|-----------|
| `'live'` + `isLive: true` | 🔴 EN DIRECT | Rouge | Pulse animé |
| `'live'` + `isLive: false` | 🔴 EN DIRECT | Rouge | Pas d'animation |
| `'upcoming'` | À VENIR | Vert | - |
| `'past'` | ARCHIVE | Gris | - |

---

## 📺 Plateformes Vidéo Supportées

| Plateforme | Type | Embed | Exemple URL |
|------------|------|-------|-------------|
| **YouTube** | Vidéo/Live | ✅ Oui | `https://www.youtube.com/watch?v=abc` |
| **Facebook** | Live/Vidéo | ✅ Oui | `https://www.facebook.com/.../videos/123` |
| **TikTok** | Live/Vidéo | ✅ Oui | `https://www.tiktok.com/@.../video/...` |
| **Zoom** | Visio | ⚠️ Lien | `https://zoom.us/j/1234567890` |
| **Direct** | Autre | ⚠️ Lien | Toute URL personnalisée |

---

## 💡 Exemples Rapides

### Exemple 1 : Live YouTube Maintenant
```typescript
{
  id: 1,
  title: "Messe Dominicale - En Direct",
  type: 'live',
  date: '2025-11-10T09:00:00Z',
  time: '09:00',
  image: 'https://images.unsplash.com/photo-...',
  platform: 'youtube',
  link: 'https://www.youtube.com/watch?v=abc123',
  attendees: 1500,
  description: 'Célébration eucharistique en direct',
  isLive: true,      // Badge rouge animé
  embedVideo: true   // Vidéo intégrée dans le carrousel
}
```

### Exemple 2 : Événement Futur
```typescript
{
  id: 2,
  title: "Pèlerinage à Dassa",
  type: 'upcoming',
  date: '2025-12-08T06:00:00Z',
  time: '06:00',
  image: 'https://images.unsplash.com/photo-...',
  platform: 'youtube',
  link: 'https://www.youtube.com/watch?v=future123',
  description: 'Pèlerinage marial annuel',
  isLive: false,
  embedVideo: false  // Affiche juste l'image pour l'instant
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
  image: 'https://img.youtube.com/vi/xyz789/maxresdefault.jpg',
  platform: 'youtube',
  link: 'https://youtu.be/xyz789',
  attendees: 2800,
  description: 'Ordination de 5 nouveaux prêtres',
  isLive: false,
  embedVideo: true   // Vidéo archive intégrée pour revisionner
}
```

---

## 🚨 Erreurs Fréquentes

### ❌ "Le site ne charge pas / Page blanche"
**Causes communes :**
- Virgule manquante entre les événements
- Apostrophe non échappée dans les descriptions
- Syntaxe JavaScript incorrecte

**Solution rapide :** Ouvrez la Console (F12) pour voir l'erreur exacte

📖 **Détails :** [ADMIN_GUIDE.md - Erreurs Courantes](./ADMIN_GUIDE.md#-erreurs-courantes-et-solutions)

### ❌ "La vidéo YouTube ne s'affiche pas"
**Solutions :**
1. Vérifiez que l'URL YouTube est correcte
2. Testez l'URL dans un navigateur
3. Mettez `embedVideo: false` si la vidéo bloque l'intégration
4. Vérifiez que `isActive` est sur la bonne carte du carrousel

📖 **Détails :** [YOUTUBE_INTEGRATION.md - Dépannage](./YOUTUBE_INTEGRATION.md#-dépannage)

---

## ✅ Checklist Avant Publication

Avant de sauvegarder et déployer :

- [ ] ✅ Chaque événement a un **ID unique** (pas de doublons)
- [ ] ✅ Le format **date** est correct : `AAAA-MM-JJTHH:MM:SSZ`
- [ ] ✅ L'**URL YouTube** fonctionne (testée dans un navigateur)
- [ ] ✅ L'**URL de l'image** fonctionne (testée dans un navigateur)
- [ ] ✅ Les apostrophes sont échappées : `l\'église` au lieu de `l'église`
- [ ] ✅ Syntaxe correcte : virgules entre événements, pas de virgule au dernier
- [ ] ✅ Testé localement avant de déployer

---

## 📞 Ressources et Support

### Documentation Interne
| Document | Usage |
|----------|-------|
| [`ADMIN_GUIDE.md`](./ADMIN_GUIDE.md) | Guide administrateur complet ⭐ |
| [`YOUTUBE_INTEGRATION.md`](./YOUTUBE_INTEGRATION.md) | Intégration vidéo technique |
| [`/lib/api/README.md`](../lib/api/README.md) | Documentation API |
| [`/BACKEND_ADMIN_REQUIREMENTS.md`](../BACKEND_ADMIN_REQUIREMENTS.md) | Configuration Supabase |

### Outils Externes
| Outil | Lien | Usage |
|-------|------|-------|
| **Unsplash** | https://unsplash.com | Images gratuites de qualité |
| **Timestamp Converter** | https://www.timestamp-converter.com | Convertir dates en ISO 8601 |
| **YouTube** | https://youtube.com | Plateforme vidéo |
| **Supabase** | https://supabase.com | Backend base de données (futur) |

---

## 🔐 Passage au Backend Supabase

### État Actuel
📂 Les événements sont stockés dans `/lib/api/events.ts` (fichier code)

### Futur avec Supabase
🚀 Base de données avec interface d'administration

**Avantages :**
- ✅ Modification sans toucher au code
- ✅ Interface web conviviale
- ✅ Plusieurs administrateurs
- ✅ Historique des changements
- ✅ Planification automatique

**Pour migrer :**
Consultez [`/BACKEND_ADMIN_REQUIREMENTS.md`](../BACKEND_ADMIN_REQUIREMENTS.md)

---

## 🎉 Fonctionnalités du Carrousel

### Actuellement Disponible
- ✅ Affichage de 3 cartes sur desktop (gauche, centre, droite)
- ✅ 1 carte sur mobile
- ✅ Auto-rotation toutes les 5 secondes
- ✅ Navigation manuelle (flèches + pagination)
- ✅ Intégration vidéo YouTube/Facebook/TikTok
- ✅ Mode fullscreen pour les vidéos
- ✅ Badges de statut animés (Live, À Venir, Archive)
- ✅ Responsive design (desktop/tablette/mobile)
- ✅ Transitions fluides
- ✅ Autoplay vidéo sur carte active

### Comportement Intelligent
- 🎬 Les vidéos ne s'affichent que sur la **carte centrale active** (économie de bande passante)
- 📱 Sur mobile, seule la carte active est visible
- ⏸️ L'auto-rotation s'arrête si l'utilisateur navigue manuellement
- 🔄 Le carrousel boucle infiniment (retour au début après la dernière carte)

---

## 🛠️ Technologies

- **React** - Framework UI
- **TypeScript** - Typage fort pour moins d'erreurs
- **Tailwind CSS** - Styles responsive
- **Lucide Icons** - Icônes modernes
- **Supabase** *(futur)* - Backend base de données

---

## 📈 Roadmap

### ✅ Version Actuelle (v1.0)
- Carrousel d'événements fonctionnel
- Intégration multi-plateformes (YouTube, Facebook, TikTok, Zoom)
- Design responsive premium
- Documentation complète

### 🔜 Prochaines Versions
- **v2.0** : Backend Supabase avec interface admin
- **v2.1** : Statistiques de visionnage
- **v2.2** : Notifications push pour nouveaux événements
- **v2.3** : Planification automatique (passage auto de "upcoming" à "live" à "past")

---

## 📝 Contribuer

Cette documentation évolue avec vos besoins !

**Vous avez trouvé :**
- Une erreur ?
- Un cas d'usage non documenté ?
- Une amélioration possible ?

→ Notez-le et proposez une modification

---

## 📜 Crédits

**Archidiocèse de Cotonou** - Site Web Officiel  
**Date de mise à jour :** Novembre 2025

**Remerciements :**
- Images : Unsplash (https://unsplash.com)
- Icônes : Lucide Icons
- Framework : React + Tailwind CSS
- Backend : Supabase (à venir)

---

**🎉 Merci d'utiliser cette documentation !**

**Besoin d'aide ?**
1. Consultez d'abord les guides ([ADMIN_GUIDE.md](./ADMIN_GUIDE.md) ou [YOUTUBE_INTEGRATION.md](./YOUTUBE_INTEGRATION.md))
2. Vérifiez la console navigateur (F12) pour les erreurs
3. Contactez l'équipe technique

---

**📌 IMPORTANT : Commencez par lire [`ADMIN_GUIDE.md`](./ADMIN_GUIDE.md) pour gérer les événements au quotidien !**
