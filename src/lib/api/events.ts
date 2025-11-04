/**
 * Service API pour les événements en direct
 * Gère la communication avec le backend Supabase
 */

import type { Event, EventsApiResponse, EventApiResponse, EventFilters, EventPayload } from '../../types/events';

// Configuration de l'API
const API_BASE_URL = '/api';

/**
 * Récupère tous les événements
 */
export async function getEvents(filters?: EventFilters): Promise<Event[]> {
  // TEMPORAIRE : Utiliser les données mockées jusqu'à ce que le backend soit connecté
  // Pour connecter au backend réel, décommentez le code ci-dessous et supprimez cette ligne
  return getMockEvents();

  /* DÉCOMMENTEZ CE CODE QUAND LE BACKEND SERA PRÊT :
  try {
    // Construction des paramètres de requête
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.platform) params.append('platform', filters.platform);
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.page) params.append('page', filters.page.toString());

    const url = `${API_BASE_URL}/events${params.toString() ? `?${params.toString()}` : ''}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: EventsApiResponse = await response.json();
    
    if (!result.success) {
      throw new Error('Failed to fetch events');
    }

    return result.data;
  } catch (error) {
    console.error('Error fetching events:', error);
    // Retourner les données mockées en cas d'erreur
    return getMockEvents();
  }
  */
}

/**
 * Récupère un événement par son ID
 */
export async function getEventById(id: number): Promise<Event | null> {
  // TEMPORAIRE : Utiliser les données mockées
  const events = getMockEvents();
  return events.find(event => event.id === id) || null;

  /* DÉCOMMENTEZ CE CODE QUAND LE BACKEND SERA PRÊT :
  try {
    const response = await fetch(`${API_BASE_URL}/events/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: EventApiResponse = await response.json();
    
    if (!result.success) {
      throw new Error('Failed to fetch event');
    }

    return result.data;
  } catch (error) {
    console.error(`Error fetching event ${id}:`, error);
    return null;
  }
  */
}

/**
 * Crée un nouvel événement (Admin uniquement)
 */
export async function createEvent(payload: EventPayload): Promise<Event | null> {
  console.warn('createEvent: Backend non connecté. Cette fonctionnalité nécessite Supabase.');
  return null;

  /* DÉCOMMENTEZ CE CODE QUAND LE BACKEND SERA PRÊT :
  try {
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // TODO: Ajouter l'authentification
        // 'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: EventApiResponse = await response.json();
    
    if (!result.success) {
      throw new Error('Failed to create event');
    }

    return result.data;
  } catch (error) {
    console.error('Error creating event:', error);
    return null;
  }
  */
}

/**
 * Met à jour un événement existant (Admin uniquement)
 */
export async function updateEvent(id: number, payload: Partial<EventPayload>): Promise<Event | null> {
  console.warn('updateEvent: Backend non connecté. Cette fonctionnalité nécessite Supabase.');
  return null;

  /* DÉCOMMENTEZ CE CODE QUAND LE BACKEND SERA PRÊT :
  try {
    const response = await fetch(`${API_BASE_URL}/events/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        // TODO: Ajouter l'authentification
        // 'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: EventApiResponse = await response.json();
    
    if (!result.success) {
      throw new Error('Failed to update event');
    }

    return result.data;
  } catch (error) {
    console.error(`Error updating event ${id}:`, error);
    return null;
  }
  */
}

/**
 * Supprime un événement (Admin uniquement)
 */
export async function deleteEvent(id: number): Promise<boolean> {
  console.warn('deleteEvent: Backend non connecté. Cette fonctionnalité nécessite Supabase.');
  return false;

  /* DÉCOMMENTEZ CE CODE QUAND LE BACKEND SERA PRÊT :
  try {
    const response = await fetch(`${API_BASE_URL}/events/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        // TODO: Ajouter l'authentification
        // 'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.success;
  } catch (error) {
    console.error(`Error deleting event ${id}:`, error);
    return false;
  }
  */
}

/**
 * Données mockées pour le développement
 * À supprimer quand le backend sera connecté
 */
export function getMockEvents(): Event[] {
  return [
    {
      id: 1,
      title: "Messe de l'Assomption - En Direct",
      type: 'live',
      date: '2025-08-15T10:00:00Z',
      time: '10:00',
      image: 'https://images.unsplash.com/photo-1738744655193-706236bd4480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBjZXJlbW9ueSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc2MjI1ODczNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      platform: 'youtube',
      link: 'https://www.youtube.com/watch?v=jNQXAC9IVRw', // Me at the zoo - premier video YouTube
      attendees: 1250,
      description: 'Célébration solennelle de la fête de l\'Assomption en direct depuis la Cathédrale',
      isLive: true,
      embedVideo: true  // Vidéo embed activée
    },
    {
      id: 2,
      title: 'Conférence Pastorale - Zoom',
      type: 'upcoming',
      date: '2025-08-20T15:30:00Z',
      time: '15:30',
      image: 'https://images.unsplash.com/photo-1762013728479-88478398c7ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWxpZ2lvdXMlMjBnYXRoZXJpbmclMjBldmVudHxlbnwxfHx8fDE3NjIyNTg3MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      platform: 'zoom',
      link: 'https://zoom.us/j/1234567890',
      attendees: 320,
      description: 'Rencontre avec les responsables paroissiaux pour la planification pastorale',
      embedVideo: true  // Affiche l'interface Zoom
    },
    {
      id: 3,
      title: 'Ordination Sacerdotale 2024',
      type: 'past',
      date: '2024-07-25T09:00:00Z',
      time: '09:00',
      image: 'https://images.unsplash.com/photo-1714225304174-ae49c86f7dbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRoZWRyYWwlMjBtYXNzJTIwc2VydmljZXxlbnwxfHx8fDE3NjIyNTg3MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      platform: 'youtube',
      link: 'https://youtu.be/kJQP7kiw5Fk', // Luis Fonsi - Despacito (format youtu.be)
      attendees: 2800,
      description: 'Ordination de 5 nouveaux prêtres pour l\'Archidiocèse de Cotonou',
      embedVideo: true  // Vidéo embed activée
    },
    {
      id: 4,
      title: 'Pèlerinage Marial à Dassa',
      type: 'upcoming',
      date: '2025-09-08T06:00:00Z',
      time: '06:00',
      image: 'https://images.unsplash.com/photo-1761574373001-4677c1548397?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJpc3RpYW4lMjBwaWxncmltYWdlJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjIyNTg3MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      platform: 'facebook',
      link: 'https://www.facebook.com/vatican/videos/123456789',
      attendees: 5000,
      description: 'Grand pèlerinage annuel à la grotte mariale de Dassa-Zoumé',
      embedVideo: false  // Facebook reste en image avec bouton de lien
    },
    {
      id: 5,
      title: 'Enseignement du Dimanche - Jeunesse',
      type: 'upcoming',
      date: '2025-11-10T20:00:00Z',
      time: '20:00',
      image: 'https://images.unsplash.com/photo-1644072638582-aa78792a9cd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjB0ZWFjaGluZyUyMHdvcnNoaXB8ZW58MXx8fHwxNzYyMjU4NzM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      platform: 'youtube',
      link: 'https://www.youtube.com/embed/9bZkp7q19f0', // Format embed direct
      attendees: 850,
      description: 'Enseignement spirituel avec la jeunesse de l\'archidiocèse',
      isLive: false,
      embedVideo: false  // Affiche l'image avec bouton play
    },
    {
      id: 6,
      title: 'Messe du Dimanche - Cathédrale',
      type: 'live',
      date: '2025-11-04T09:00:00Z',
      time: '09:00',
      image: 'https://images.unsplash.com/photo-1738744655193-706236bd4480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBjZXJlbW9ueSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc2MjI1ODczNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      platform: 'youtube',
      link: 'https://www.youtube.com/live/dQw4w9WgXcQ', // Format live YouTube
      attendees: 3200,
      description: 'Messe dominicale en direct depuis la Cathédrale Notre-Dame de Cotonou',
      isLive: true,
      embedVideo: true  // Vidéo embed activée pour le live
    }
  ];
}
