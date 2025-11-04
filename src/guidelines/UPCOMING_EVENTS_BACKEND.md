# Guide d'Intégration Backend - Événements à Venir

## Vue d'ensemble

Ce document décrit l'intégration backend pour la fonctionnalité **Événements à Venir** affichée sur la page "Actualités Paroissiales". Cette fonctionnalité permet aux administrateurs et aux paroisses de gérer les événements religieux (messes, célébrations, pèlerinages, etc.).

## Architecture

### Frontend
- **Composant principal**: `/components/UpcomingEventsCard.tsx`
- **Types TypeScript**: `/types/upcomingEvents.ts`
- **Données mockées**: `/data/mockUpcomingEvents.ts`
- **API Client**: `/lib/api/upcomingEvents.ts`
- **Page d'affichage**: `/pages/DiscussionsPage.tsx`

### Backend (à implémenter)

Les endpoints suivants doivent être implémentés côté backend :

## Endpoints API

### 1. Récupérer les événements à venir

**GET** `/api/upcoming-events`

**Query Parameters:**
```typescript
{
  type?: 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other',
  startDate?: string,  // Format ISO 8601: "2025-12-01"
  endDate?: string,    // Format ISO 8601: "2025-12-31"
  location?: string,
  organizer?: string,
  limit?: number,      // Défaut: 50
  page?: number        // Défaut: 1
}
```

**Response:**
```typescript
{
  success: boolean,
  data: UpcomingEvent[],
  total: number,
  page?: number,
  limit?: number
}
```

**Exemple de requête:**
```bash
GET /api/upcoming-events?type=mass&limit=10&page=1
```

---

### 2. Récupérer un événement spécifique

**GET** `/api/upcoming-events/:id`

**Response:**
```typescript
{
  success: boolean,
  data: UpcomingEvent
}
```

**Exemple de requête:**
```bash
GET /api/upcoming-events/1
```

---

### 3. Créer un événement

**POST** `/api/upcoming-events`

**Authentification**: Requise (Admin ou responsable de paroisse)

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {token}
```

**Body:**
```typescript
{
  title: string,
  type: 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other',
  date: string,              // Format: "2025-12-10"
  dayOfWeek: string,         // Ex: "Dimanche"
  time: string,              // Ex: "18h00"
  timeDetails?: string,      // Ex: "précises", "environ"
  location: string,          // Ex: "Cathédrale Notre-Dame de Cotonou"
  locationDetails?: string,
  description?: string,
  image?: string,            // URL de l'image
  organizer: string,         // Ex: "Archidiocèse de Cotonou"
  contactInfo?: string,
  isRecurring?: boolean,
  recurrencePattern?: string // Ex: "Tous les dimanches"
}
```

**Response:**
```typescript
{
  success: boolean,
  data: UpcomingEvent  // Inclut l'ID généré et les timestamps
}
```

**Exemple de requête:**
```bash
POST /api/upcoming-events
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "title": "Messe Dominicale",
  "type": "mass",
  "date": "2025-12-10",
  "dayOfWeek": "Dimanche",
  "time": "18h00",
  "timeDetails": "précises",
  "location": "Cathédrale Notre-Dame de Cotonou",
  "organizer": "Archidiocèse de Cotonou",
  "isRecurring": true,
  "recurrencePattern": "Tous les dimanches"
}
```

---

### 4. Mettre à jour un événement

**PUT** `/api/upcoming-events/:id`

**Authentification**: Requise (Admin ou responsable de paroisse)

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {token}
```

**Body:** (Tous les champs sont optionnels)
```typescript
{
  title?: string,
  type?: 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other',
  date?: string,
  dayOfWeek?: string,
  time?: string,
  timeDetails?: string,
  location?: string,
  locationDetails?: string,
  description?: string,
  image?: string,
  organizer?: string,
  contactInfo?: string,
  isRecurring?: boolean,
  recurrencePattern?: string
}
```

**Response:**
```typescript
{
  success: boolean,
  data: UpcomingEvent  // Version mise à jour avec updatedAt actualisé
}
```

---

### 5. Supprimer un événement

**DELETE** `/api/upcoming-events/:id`

**Authentification**: Requise (Admin uniquement)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```typescript
{
  success: boolean
}
```

---

## Structure de Données

### Type UpcomingEvent

```typescript
interface UpcomingEvent {
  id: number;
  title: string;
  type: 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other';
  date: string;              // Format ISO 8601: "2025-12-10"
  dayOfWeek: string;         // Ex: "Dimanche", "Lundi", etc.
  time: string;              // Ex: "18h00"
  timeDetails?: string;      // Ex: "précises", "environ", etc.
  location: string;          // Ex: "Cathédrale Notre-Dame de Cotonou"
  locationDetails?: string;  // Détails supplémentaires sur le lieu
  description?: string;
  image?: string;            // URL de l'image de couverture
  organizer: string;         // Paroisse ou entité organisatrice
  contactInfo?: string;      // Email ou téléphone
  isRecurring?: boolean;     // Si l'événement se répète
  recurrencePattern?: string; // Ex: "Tous les dimanches"
  createdAt?: string;        // Timestamp ISO 8601
  updatedAt?: string;        // Timestamp ISO 8601
}
```

---

## Base de Données

### Table `upcoming_events`

```sql
CREATE TABLE upcoming_events (
  id SERIAL PRIMARY KEY,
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
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_date (date),
  INDEX idx_type (type),
  INDEX idx_organizer (organizer)
);
```

### Triggers

Créer un trigger pour mettre à jour automatiquement `updated_at` :

```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_upcoming_events_updated_at
BEFORE UPDATE ON upcoming_events
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
```

---

## Permissions et Sécurité

### Niveaux d'accès

1. **Public (Non authentifié)**
   - ✅ Lecture des événements (GET)
   - ❌ Création, modification, suppression

2. **Responsable de Paroisse**
   - ✅ Lecture de tous les événements
   - ✅ Création d'événements pour sa paroisse
   - ✅ Modification des événements de sa paroisse
   - ❌ Suppression (sauf ses propres créations)

3. **Administrateur Diocésain**
   - ✅ Toutes les opérations (CRUD complet)
   - ✅ Gestion de tous les événements

### Validation Backend

Côté backend, implémenter les validations suivantes :

```javascript
// Exemple de validation (Node.js/Express)
function validateUpcomingEvent(data) {
  const errors = [];

  // Titre obligatoire
  if (!data.title || data.title.trim().length < 5) {
    errors.push('Le titre doit contenir au moins 5 caractères');
  }

  // Type valide
  const validTypes = ['mass', 'celebration', 'conference', 'pilgrimage', 'retreat', 'other'];
  if (!validTypes.includes(data.type)) {
    errors.push('Type d\'événement invalide');
  }

  // Date valide et future
  const eventDate = new Date(data.date);
  if (isNaN(eventDate.getTime())) {
    errors.push('Date invalide');
  }

  // Location obligatoire
  if (!data.location || data.location.trim().length < 3) {
    errors.push('Le lieu est obligatoire');
  }

  // Time obligatoire
  if (!data.time) {
    errors.push('L\'heure est obligatoire');
  }

  // Organizer obligatoire
  if (!data.organizer) {
    errors.push('L\'organisateur est obligatoire');
  }

  return errors;
}
```

---

## Utilisation Frontend

### Récupérer et afficher les événements

```typescript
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

  return <UpcomingEventsCard events={events} />;
}
```

### Créer un événement

```typescript
import { createUpcomingEvent } from '../lib/api/upcomingEvents';

async function handleCreateEvent(formData) {
  try {
    const response = await createUpcomingEvent({
      title: formData.title,
      type: formData.type,
      date: formData.date,
      dayOfWeek: formData.dayOfWeek,
      time: formData.time,
      location: formData.location,
      organizer: formData.organizer,
      // ... autres champs
    });
    
    console.log('Événement créé:', response.data);
    // Actualiser la liste ou afficher un message de succès
  } catch (error) {
    console.error('Error creating event:', error);
  }
}
```

---

## Tests

### Tests à implémenter côté backend

1. **Test de création d'événement**
   - Vérifier que tous les champs obligatoires sont présents
   - Vérifier la génération correcte de l'ID
   - Vérifier les timestamps

2. **Test de récupération**
   - Pagination correcte
   - Filtres fonctionnels
   - Tri par date

3. **Test de mise à jour**
   - Vérifier que seuls les champs fournis sont modifiés
   - Vérifier la mise à jour du timestamp `updatedAt`

4. **Test de suppression**
   - Vérifier les permissions
   - Vérifier la suppression effective

5. **Test de permissions**
   - Vérifier qu'un utilisateur non authentifié ne peut pas créer/modifier
   - Vérifier qu'un responsable ne peut modifier que ses événements

---

## Exemple de Données Mockées

Voici un exemple d'événement complet :

```json
{
  "id": 1,
  "title": "Messe Dominicale",
  "type": "mass",
  "date": "2025-12-10",
  "dayOfWeek": "Dimanche",
  "time": "18h00",
  "timeDetails": "précises",
  "location": "Cathédrale Notre-Dame de Cotonou",
  "description": "Messe dominicale en présence de Monseigneur l'Archevêque",
  "organizer": "Archidiocèse de Cotonou",
  "isRecurring": true,
  "recurrencePattern": "Tous les dimanches",
  "createdAt": "2025-11-01T10:00:00Z",
  "updatedAt": "2025-11-01T10:00:00Z"
}
```

---

## Migration des Données Mockées vers le Backend

Une fois le backend implémenté :

1. **Importer les données mockées** dans la base de données
2. **Modifier** `/lib/api/upcomingEvents.ts` pour remplacer les appels mockés par de vrais appels API
3. **Supprimer** les commentaires `// MOCK:` et `// TODO:`
4. **Tester** toutes les fonctionnalités

---

## Support et Questions

Pour toute question concernant l'implémentation backend, consultez :
- Le code TypeScript dans `/types/upcomingEvents.ts`
- Les fonctions API dans `/lib/api/upcomingEvents.ts`
- Les données mockées dans `/data/mockUpcomingEvents.ts`
- Le composant d'affichage dans `/components/UpcomingEventsCard.tsx`
