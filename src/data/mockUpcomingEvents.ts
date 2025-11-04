import { UpcomingEvent } from '../types/upcomingEvents';

/**
 * Données mockées pour les événements à venir
 * Ces données seront remplacées par des appels API au backend
 */

export const mockUpcomingEvents: UpcomingEvent[] = [
  {
    id: 1,
    title: 'Messe Dominicale',
    type: 'mass',
    date: '2025-12-10',
    dayOfWeek: 'Dimanche',
    time: '18h00',
    timeDetails: 'précises',
    location: 'Cathédrale Notre-Dame de Cotonou',
    description: 'Messe dominicale en présence de Monseigneur l\'Archevêque',
    organizer: 'Archidiocèse de Cotonou',
    isRecurring: true,
    recurrencePattern: 'Tous les dimanches',
    createdAt: '2025-11-01T10:00:00Z'
  },
  {
    id: 2,
    title: 'Adoration Eucharistique',
    type: 'celebration',
    date: '2025-12-06',
    dayOfWeek: 'Vendredi',
    time: '19h30',
    location: 'Paroisse Sainte-Cécile',
    description: 'Temps d\'adoration et de prière devant le Saint-Sacrement',
    organizer: 'Paroisse Sainte-Cécile',
    isRecurring: true,
    recurrencePattern: 'Chaque premier vendredi du mois',
    createdAt: '2025-11-02T14:30:00Z'
  },
  {
    id: 3,
    title: 'Conférence: Foi et Jeunesse Moderne',
    type: 'conference',
    date: '2025-12-15',
    dayOfWeek: 'Samedi',
    time: '15h00',
    location: 'Centre Pastoral Jean-Paul II',
    description: 'Conférence sur l\'engagement de la jeunesse dans la foi catholique au 21ème siècle',
    organizer: 'Pastorale des Jeunes',
    contactInfo: 'pastoralejeunes@archicotonou.org',
    createdAt: '2025-11-05T09:00:00Z'
  },
  {
    id: 4,
    title: 'Pèlerinage à Dassa-Zoumé',
    type: 'pilgrimage',
    date: '2025-12-20',
    dayOfWeek: 'Jeudi',
    time: '06h00',
    timeDetails: 'départ',
    location: 'Grotte Mariale de Dassa-Zoumé',
    locationDetails: 'Départ depuis la Cathédrale Notre-Dame',
    description: 'Pèlerinage marial à la grotte de Dassa-Zoumé. Inscription obligatoire.',
    organizer: 'Archidiocèse de Cotonou',
    contactInfo: '+229 21 31 52 84',
    createdAt: '2025-11-10T11:00:00Z'
  },
  {
    id: 5,
    title: 'Retraite Spirituelle',
    type: 'retreat',
    date: '2025-12-27',
    dayOfWeek: 'Vendredi',
    time: '08h00',
    location: 'Centre de Retraite Bethléem',
    description: 'Retraite spirituelle de fin d\'année - 3 jours de prière et de méditation',
    organizer: 'Centre Bethléem',
    contactInfo: 'centrebethleem@gmail.com',
    createdAt: '2025-11-15T16:00:00Z'
  },
  {
    id: 6,
    title: 'Messe de Minuit - Noël',
    type: 'mass',
    date: '2025-12-24',
    dayOfWeek: 'Mardi',
    time: '23h30',
    location: 'Cathédrale Notre-Dame de Cotonou',
    description: 'Célébration solennelle de la Nativité de Notre Seigneur Jésus-Christ',
    organizer: 'Archidiocèse de Cotonou',
    createdAt: '2025-11-20T10:00:00Z'
  }
];

/**
 * Configuration des types d'événements avec icônes et couleurs
 */
export const eventTypeConfig = {
  mass: {
    label: 'Messe',
    color: 'text-blue-700',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    icon: '✝️'
  },
  celebration: {
    label: 'Célébration',
    color: 'text-purple-700',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    icon: '🕯️'
  },
  conference: {
    label: 'Conférence',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: '📚'
  },
  pilgrimage: {
    label: 'Pèlerinage',
    color: 'text-green-700',
    bg: 'bg-green-50',
    border: 'border-green-200',
    icon: '🚶'
  },
  retreat: {
    label: 'Retraite',
    color: 'text-indigo-700',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    icon: '🙏'
  },
  other: {
    label: 'Autre',
    color: 'text-gray-700',
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    icon: '📅'
  }
};
