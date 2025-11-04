# Composant Événements à Venir

## Description

Le composant `UpcomingEventsCard` affiche les événements religieux à venir (messes, célébrations, conférences, pèlerinages, retraites) de manière élégante et organisée.

## Fonctionnalités

### Affichage des Informations

Chaque événement affiche :

- 📅 **Date** : Jour de la semaine + date complète (ex: "Dimanche 10 décembre 2025")
- ⏰ **Heure** : Heure précise de l'événement (ex: "18h00 précises")
- 📍 **Lieu** : Localisation de l'événement (ex: "Cathédrale Notre-Dame de Cotonou")
- ℹ️ **Description** : Détails sur l'événement
- 📞 **Contact** : Informations de contact si disponibles
- 🔄 **Récurrence** : Indication si l'événement se répète (ex: "Tous les dimanches")
- 🏛️ **Organisateur** : Entité responsable de l'événement

### Types d'Événements

6 types d'événements avec icônes et couleurs distinctives :

| Type | Icône | Couleur | Description |
|------|-------|---------|-------------|
| `mass` | ✝️ | Bleu | Messes |
| `celebration` | 🕯️ | Violet | Célébrations liturgiques |
| `conference` | 📚 | Ambre | Conférences et enseignements |
| `pilgrimage` | 🚶 | Vert | Pèlerinages |
| `retreat` | 🙏 | Indigo | Retraites spirituelles |
| `other` | 📅 | Gris | Autres événements |

## Utilisation

### Import

```tsx
import { UpcomingEventsCard } from '../components/UpcomingEventsCard';
import { mockUpcomingEvents } from '../data/mockUpcomingEvents';
```

### Exemple Basique

```tsx
<UpcomingEventsCard events={mockUpcomingEvents} />
```

### Avec Chargement Dynamique

```tsx
import { useState, useEffect } from 'react';
import { getUpcomingEvents } from '../lib/api/upcomingEvents';
import { UpcomingEventsCard } from '../components/UpcomingEventsCard';

function MyPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await getUpcomingEvents({ limit: 5 });
        setEvents(response.data);
      } catch (error) {
        console.error('Error loading events:', error);
      }
    }
    loadEvents();
  }, []);

  return (
    <div>
      <UpcomingEventsCard events={events} />
    </div>
  );
}
```

### Avec Filtres

```tsx
// Afficher seulement les messes
const masses = events.filter(event => event.type === 'mass');
<UpcomingEventsCard events={masses} />

// Afficher les événements d'une paroisse spécifique
const parishEvents = events.filter(event => 
  event.organizer === 'Paroisse Sainte-Cécile'
);
<UpcomingEventsCard events={parishEvents} />
```

## Props

### UpcomingEventsCardProps

```typescript
interface UpcomingEventsCardProps {
  events: UpcomingEvent[];  // Tableau d'événements à afficher
}
```

### UpcomingEvent

```typescript
interface UpcomingEvent {
  id: number;
  title: string;
  type: 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other';
  date: string;              // Format: "2025-12-10"
  dayOfWeek: string;         // Ex: "Dimanche"
  time: string;              // Ex: "18h00"
  timeDetails?: string;      // Ex: "précises"
  location: string;
  locationDetails?: string;
  description?: string;
  image?: string;
  organizer: string;
  contactInfo?: string;
  isRecurring?: boolean;
  recurrencePattern?: string;
}
```

## Comportement

### Tri Automatique
Les événements sont automatiquement triés par date (du plus proche au plus éloigné).

### Limite d'Affichage
Par défaut, seuls les **5 prochains événements** sont affichés.

### Animations
- Apparition en fondu avec translation verticale
- Animation séquentielle (délai entre chaque événement)
- Effet hover sur chaque carte d'événement

### Responsive
Le composant s'adapte automatiquement à toutes les tailles d'écran.

## Personnalisation

### Modifier le Nombre d'Événements Affichés

Dans `UpcomingEventsCard.tsx`, ligne 19 :

```tsx
// Afficher 10 événements au lieu de 5
const upcomingEvents = sortedEvents.slice(0, 10);
```

### Personnaliser les Couleurs

Modifier `eventTypeConfig` dans `/data/mockUpcomingEvents.ts` :

```tsx
export const eventTypeConfig = {
  mass: {
    label: 'Messe',
    color: 'text-blue-700',      // Couleur du texte
    bg: 'bg-blue-50',             // Couleur de fond
    border: 'border-blue-200',    // Couleur de la bordure
    icon: '✝️'
  },
  // ...
};
```

### Ajouter un Type d'Événement

1. Mettre à jour le type dans `/types/upcomingEvents.ts` :

```typescript
export type EventType = 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'workshop' | 'other';
```

2. Ajouter la configuration dans `/data/mockUpcomingEvents.ts` :

```typescript
export const eventTypeConfig = {
  // ... types existants
  workshop: {
    label: 'Atelier',
    color: 'text-teal-700',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    icon: '🛠️'
  }
};
```

## Intégration Backend

### Étapes pour Connecter au Backend

1. **Implémenter les endpoints API** selon la documentation dans `/guidelines/UPCOMING_EVENTS_BACKEND.md`

2. **Mettre à jour les appels API** dans `/lib/api/upcomingEvents.ts` :
   - Remplacer les fonctions mockées par de vrais appels fetch
   - Décommenter le code TODO

3. **Configurer l'URL de l'API** dans `.env` :
   ```
   REACT_APP_API_URL=https://your-api-url.com/api
   ```

4. **Tester l'intégration** :
   ```bash
   npm run dev
   ```

### Exemple d'Appel API Réel

```typescript
// Dans /lib/api/upcomingEvents.ts
export async function getUpcomingEvents(
  filters?: UpcomingEventFilters
): Promise<UpcomingEventsApiResponse> {
  const queryParams = new URLSearchParams(filters as any);
  const response = await fetch(`${API_BASE_URL}/upcoming-events?${queryParams}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch events');
  }
  
  return await response.json();
}
```

## Gestion des Erreurs

```tsx
import { useState, useEffect } from 'react';
import { getUpcomingEvents } from '../lib/api/upcomingEvents';
import { UpcomingEventsCard } from '../components/UpcomingEventsCard';
import { Alert } from '../components/ui/alert';

function MyPage() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEvents() {
      try {
        setLoading(true);
        const response = await getUpcomingEvents({ limit: 5 });
        setEvents(response.data);
        setError(null);
      } catch (err) {
        setError('Impossible de charger les événements');
        console.error('Error loading events:', err);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (error) return <Alert variant="destructive">{error}</Alert>;

  return <UpcomingEventsCard events={events} />;
}
```

## Données de Test

Le fichier `/data/mockUpcomingEvents.ts` contient 6 événements de test :

1. Messe Dominicale (récurrente)
2. Adoration Eucharistique
3. Conférence sur la jeunesse
4. Pèlerinage à Dassa-Zoumé
5. Retraite spirituelle
6. Messe de minuit de Noël

Ces données peuvent être utilisées pour le développement et les tests avant l'intégration backend.

## Design

### Palette de Couleurs
- **Primaire** : #2596be (Bleu diocésain)
- **Secondaire** : #1e7a9d (Bleu foncé)
- **Fond** : Blanc avec dégradés subtils
- **Bordures** : Gris clair avec accent coloré selon le type

### Typographie
- **Titres** : Font-bold
- **Corps** : Font-medium pour les informations importantes
- **Détails** : Font-normal pour les informations secondaires

### Espacement
- Padding interne : 1.5rem (24px)
- Marges entre événements : 0.625rem (10px)
- Gap entre icônes et texte : 0.75rem (12px)

## Accessibilité

✅ **Navigation au clavier** : Tous les éléments interactifs sont accessibles au clavier  
✅ **Contraste** : Ratios de contraste conformes WCAG 2.1 AA  
✅ **Sémantique** : HTML sémantique avec balises appropriées  
✅ **Aria labels** : Labels descriptifs pour les lecteurs d'écran  

## Performance

### Optimisations
- **Tri une seule fois** au chargement
- **Slice pour limiter** le nombre d'éléments rendus
- **Animations GPU** avec motion/react
- **Images lazy-loaded** (si configuré)

### Métriques Cibles
- **First Contentful Paint** : < 1.5s
- **Time to Interactive** : < 3s
- **Cumulative Layout Shift** : < 0.1

## Maintenance

### Fichiers à Surveiller
- `/components/UpcomingEventsCard.tsx` - Composant principal
- `/data/mockUpcomingEvents.ts` - Données de test
- `/types/upcomingEvents.ts` - Types TypeScript
- `/lib/api/upcomingEvents.ts` - Appels API

### Tests Recommandés
1. Affichage correct avec différents nombres d'événements
2. Tri par date fonctionnel
3. Affichage des badges de type corrects
4. Responsive sur mobile/tablette/desktop
5. Animations fluides

## Support

Pour toute question ou problème :
1. Consulter `/guidelines/UPCOMING_EVENTS_BACKEND.md`
2. Vérifier les types dans `/types/upcomingEvents.ts`
3. Examiner les exemples dans `/data/mockUpcomingEvents.ts`
