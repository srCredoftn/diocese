# 📅 Système de Gestion des Événements - Archidiocèse de Cotonou

## Vue d'ensemble

Le site de l'Archidiocèse de Cotonou dispose d'un système complet de gestion des événements religieux avec **trois composantes principales** :

### 1. 🔴 Événements en Direct
**Fichiers** : `/lib/api/events.ts`, `/types/events.ts`

Diffusions en direct et vidéos de :
- Messes dominicales
- Célébrations spéciales
- Conférences et enseignements
- Événements spéciaux

**Plateformes supportées** :
- YouTube 📺
- Facebook Live 📘
- Zoom 💻
- TikTok 📱
- Streaming direct 🎥

---

### 2. 📆 Événements à Venir
**Fichiers** : 
- Composant : `/components/UpcomingEventsCard.tsx`
- Types : `/types/upcomingEvents.ts`
- API : `/lib/api/upcomingEvents.ts`
- Données mock : `/data/mockUpcomingEvents.ts`
- Documentation : `/guidelines/UPCOMING_EVENTS_BACKEND.md`
- Guide : `/components/README_UPCOMING_EVENTS.md`

**Affichage des informations complètes** :
- 📅 Date et jour de la semaine
- ⏰ Heure précise
- 📍 Lieu exact
- ℹ️ Description détaillée
- 🔄 Récurrence (si applicable)
- 📞 Contact

**Types d'événements** :
1. ✝️ **Messes** - Célébrations eucharistiques
2. 🕯️ **Célébrations** - Adorations, processions, liturgies
3. 📚 **Conférences** - Enseignements, formations
4. 🚶 **Pèlerinages** - Voyages spirituels
5. 🙏 **Retraites** - Temps de recueillement
6. 📅 **Autres** - Activités diverses

---

### 3. 💬 Actualités Paroissiales
**Fichiers** :
- Page : `/pages/DiscussionsPage.tsx`
- Types : `/types/discussions.ts`
- API : `/lib/api/discussions.ts`
- Données mock : `/data/mockParishDiscussions.ts`

Communications officielles de :
- L'Archidiocèse de Cotonou
- Les paroisses du diocèse

**Fonctionnalités** :
- Publications officielles uniquement
- Système de catégories
- Réactions (Prier, Amen, J'aime)
- Commentaires
- Pièces jointes
- Filtrage et tri

---

## Architecture Technique

### Structure des Dossiers

```
📦 Projet
├── 📁 components/
│   ├── UpcomingEventsCard.tsx          # Composant d'affichage des événements
│   └── README_UPCOMING_EVENTS.md       # Documentation du composant
│
├── 📁 data/
│   ├── mockUpcomingEvents.ts           # Données de test pour événements à venir
│   └── mockParishDiscussions.ts        # Données de test pour actualités
│
├── 📁 lib/api/
│   ├── events.ts                       # API événements en direct
│   ├── upcomingEvents.ts               # API événements à venir
│   ├── discussions.ts                  # API actualités
│   ├── index.ts                        # Export centralisé
│   └── README.md                       # Documentation API
│
├── 📁 types/
│   ├── events.ts                       # Types événements en direct
│   ├── upcomingEvents.ts               # Types événements à venir
│   └── discussions.ts                  # Types actualités
│
├── 📁 pages/
│   ├── HomePage.tsx                    # Page d'accueil
│   └── DiscussionsPage.tsx            # Page actualités (+ événements)
│
├── 📁 guidelines/
│   └── UPCOMING_EVENTS_BACKEND.md      # Guide d'intégration backend
│
└── 📄 EVENTS_SYSTEM_OVERVIEW.md        # Ce fichier
```

---

## Intégration dans les Pages

### Page "Actualités Paroissiales" (`DiscussionsPage.tsx`)

Cette page combine :
1. **En-tête avec statistiques**
2. **Filtres et tri des publications**
3. **📆 Carte des événements à venir** (nouveau !)
4. **Liste des actualités paroissiales**
5. **Système de réactions et commentaires**

```tsx
// Dans DiscussionsPage.tsx
import { UpcomingEventsCard } from '../components/UpcomingEventsCard';
import { mockUpcomingEvents } from '../data/mockUpcomingEvents';

export default function DiscussionsPage() {
  return (
    <div>
      {/* Filtres */}
      <Card>...</Card>

      {/* Événements à venir - NOUVEAU */}
      <UpcomingEventsCard events={mockUpcomingEvents} />

      {/* Actualités */}
      <div>...</div>
    </div>
  );
}
```

---

## Flux de Données

### Mode Actuel (Mock)

```
┌─────────────────┐
│  Frontend       │
│  Components     │
└────────┬────────┘
         │
         ├─ Import mockUpcomingEvents
         │
         ▼
┌─────────────────┐
│  Mock Data      │
│  .ts files      │
└─────────────────┘
```

### Mode Production (Backend)

```
┌─────────────────┐
│  Frontend       │
│  Components     │
└────────┬────────┘
         │
         ├─ API Call via lib/api/upcomingEvents.ts
         │
         ▼
┌─────────────────┐     ┌──────────────┐
│  API Layer      │────▶│  Backend     │
│  (REST/GraphQL) │◀────│  (Database)  │
└─────────────────┘     └──────────────┘
```

---

## Cycle de Développement

### Phase 1 : Développement avec Mock Data ✅ ACTUEL

1. Utilisation des données mockées
2. Interface utilisateur complète
3. Toutes les fonctionnalités visuelles opérationnelles
4. Pas de backend requis

### Phase 2 : Intégration Backend (À venir)

1. **Backend** : Implémenter les endpoints selon `/guidelines/UPCOMING_EVENTS_BACKEND.md`
2. **Database** : Créer les tables nécessaires
3. **Frontend** : Remplacer les appels mockés dans `/lib/api/upcomingEvents.ts`
4. **Testing** : Valider l'intégration complète
5. **Deployment** : Mise en production

---

## Endpoints Backend à Implémenter

### Événements à Venir

| Méthode | Endpoint | Description | Auth |
|---------|----------|-------------|------|
| GET | `/api/upcoming-events` | Liste des événements | Non |
| GET | `/api/upcoming-events/:id` | Détails d'un événement | Non |
| POST | `/api/upcoming-events` | Créer un événement | Oui |
| PUT | `/api/upcoming-events/:id` | Modifier un événement | Oui |
| DELETE | `/api/upcoming-events/:id` | Supprimer un événement | Oui |

### Actualités Paroissiales

| Méthode | Endpoint | Description | Auth |
|---------|----------|-------------|------|
| GET | `/api/discussions` | Liste des publications | Non |
| GET | `/api/discussions/:id` | Détails d'une publication | Non |
| POST | `/api/discussions` | Créer une publication | Oui |
| PUT | `/api/discussions/:id` | Modifier une publication | Oui |
| DELETE | `/api/discussions/:id` | Supprimer une publication | Oui |
| POST | `/api/discussions/:id/comments` | Ajouter un commentaire | Oui |
| POST | `/api/discussions/:id/reactions` | Ajouter une réaction | Oui |

---

## Gestion des Permissions

### Niveaux d'accès

```
┌─────────────────────────────────────────────────┐
│  ADMINISTRATEUR DIOCÉSAIN                       │
│  ✅ Toutes les opérations CRUD                  │
│  ✅ Gestion de tous les événements              │
│  ✅ Gestion de toutes les publications          │
└─────────────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│  RESPONSABLE DE PAROISSE                        │
│  ✅ Lecture de tout                             │
│  ✅ Création pour sa paroisse                   │
│  ✅ Modification de ses créations               │
│  ❌ Suppression (sauf ses propres créations)    │
└─────────────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│  UTILISATEUR PUBLIC                             │
│  ✅ Lecture des événements                      │
│  ✅ Lecture des actualités                      │
│  ✅ Commentaires (si connecté)                  │
│  ✅ Réactions (si connecté)                     │
│  ❌ Création/Modification/Suppression           │
└─────────────────────────────────────────────────┘
```

---

## Base de Données

### Table `upcoming_events`

```sql
CREATE TABLE upcoming_events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL,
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
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_date (date),
  INDEX idx_type (type),
  INDEX idx_organizer (organizer)
);
```

---

## Tests et Validation

### Tests Frontend

```bash
# Vérifier l'affichage des événements
npm run dev
# Naviguer vers /actualites-paroissiales
# Vérifier que la carte "Événements à Venir" s'affiche
```

### Tests d'Intégration

1. ✅ Affichage correct de 5 événements maximum
2. ✅ Tri par date (plus proche en premier)
3. ✅ Badges de type corrects avec icônes
4. ✅ Format de date en français
5. ✅ Animations fluides
6. ✅ Responsive sur tous les écrans
7. ✅ Informations complètes affichées

---

## Migration vers Production

### Checklist

- [ ] **Backend** : Implémenter tous les endpoints
- [ ] **Database** : Créer les tables et indexes
- [ ] **Security** : Configurer les permissions et authentification
- [ ] **Frontend** : Remplacer les appels mockés par vrais appels API
- [ ] **Testing** : Valider tous les scénarios
- [ ] **Data** : Importer les événements existants
- [ ] **Monitoring** : Configurer les logs et alertes
- [ ] **Documentation** : Mettre à jour pour l'équipe

---

## Maintenance

### Tâches Régulières

1. **Quotidien** : Vérifier les événements expirés
2. **Hebdomadaire** : Ajouter les nouveaux événements
3. **Mensuel** : Nettoyer les anciennes données
4. **Annuel** : Réviser le calendrier liturgique

### Monitoring

Métriques à surveiller :
- Nombre d'événements actifs
- Taux de création d'événements
- Performances d'affichage
- Erreurs API

---

## Support et Documentation

### Ressources Disponibles

1. **Guide d'intégration backend** : `/guidelines/UPCOMING_EVENTS_BACKEND.md`
2. **Documentation composant** : `/components/README_UPCOMING_EVENTS.md`
3. **Documentation API** : `/lib/api/README.md`
4. **Types TypeScript** : Fichiers dans `/types/`
5. **Exemples de données** : Fichiers dans `/data/`

### Contact

Pour toute question technique :
- Consulter la documentation dans `/guidelines/`
- Examiner les exemples dans `/data/`
- Vérifier les types dans `/types/`

---

## Évolutions Futures

### Fonctionnalités Prévues

1. 📧 **Notifications par email** pour les nouveaux événements
2. 📱 **Notifications push** pour les événements importants
3. 📥 **Export iCal** pour ajouter au calendrier personnel
4. 🔔 **Rappels** avant les événements
5. 🗺️ **Intégration Google Maps** pour les lieux
6. 📊 **Statistiques** de participation
7. 🎫 **Inscription en ligne** pour certains événements
8. 🖼️ **Galerie photos** après les événements

---

## Conclusion

Le système de gestion des événements de l'Archidiocèse de Cotonou est conçu pour être :

✅ **Flexible** : Supporte différents types d'événements  
✅ **Évolutif** : Facile à étendre avec de nouvelles fonctionnalités  
✅ **Maintenable** : Code bien structuré et documenté  
✅ **Performant** : Optimisé pour une expérience utilisateur fluide  
✅ **Accessible** : Interface claire pour tous les utilisateurs  

L'implémentation actuelle avec données mockées permet un développement et des tests rapides, tout en étant prête pour une intégration backend complète.
