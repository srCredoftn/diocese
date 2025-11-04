/**
 * Types pour les événements en direct
 * Interface entre le frontend et le backend
 */

export type EventStatus = 'upcoming' | 'live' | 'past';
export type VideoPlatform = 'youtube' | 'zoom' | 'facebook' | 'tiktok' | 'direct';

export interface Event {
  id: number;
  title: string;
  type: EventStatus;
  date: string; // ISO 8601 format: "2025-08-15T10:00:00Z"
  time: string; // Format: "10:00"
  image: string; // URL de l'image de couverture
  link?: string; // URL de la vidéo/événement
  platform?: VideoPlatform;
  attendees?: number;
  description?: string;
  isLive?: boolean; // Indique si l'événement est actuellement en direct
  embedVideo?: boolean; // Si true, afficher la vidéo en embed
  createdAt?: string; // Date de création
  updatedAt?: string; // Date de dernière modification
}

/**
 * Réponse de l'API pour la liste des événements
 */
export interface EventsApiResponse {
  success: boolean;
  data: Event[];
  total: number;
  page?: number;
  limit?: number;
}

/**
 * Réponse de l'API pour un événement unique
 */
export interface EventApiResponse {
  success: boolean;
  data: Event;
}

/**
 * Paramètres pour filtrer les événements
 */
export interface EventFilters {
  status?: EventStatus;
  platform?: VideoPlatform;
  limit?: number;
  page?: number;
}

/**
 * Payload pour créer/mettre à jour un événement
 */
export interface EventPayload {
  title: string;
  type: EventStatus;
  date: string;
  time: string;
  image: string;
  link?: string;
  platform?: VideoPlatform;
  description?: string;
  isLive?: boolean;
  embedVideo?: boolean;
}
