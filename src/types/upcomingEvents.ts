/**
 * Types pour les événements à venir (messes, célébrations, etc.)
 * Interface entre le frontend et le backend
 */

export type EventType = 'mass' | 'celebration' | 'conference' | 'pilgrimage' | 'retreat' | 'other';

export interface UpcomingEvent {
  id: number;
  title: string;
  type: EventType;
  date: string; // Format: "2025-12-10" (ISO 8601)
  dayOfWeek: string; // Ex: "Dimanche", "Lundi", etc.
  time: string; // Format: "18h00"
  timeDetails?: string; // Ex: "précises", "environ", etc.
  location: string; // Ex: "Cathédrale Notre-Dame de Cotonou"
  locationDetails?: string; // Détails supplémentaires sur le lieu
  description?: string;
  image?: string; // Image de couverture
  organizer: string; // Paroisse ou entité organisatrice
  contactInfo?: string;
  isRecurring?: boolean; // Si l'événement se répète
  recurrencePattern?: string; // Ex: "Tous les dimanches", "Chaque premier vendredi du mois"
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Réponse de l'API pour la liste des événements à venir
 */
export interface UpcomingEventsApiResponse {
  success: boolean;
  data: UpcomingEvent[];
  total: number;
  page?: number;
  limit?: number;
}

/**
 * Réponse de l'API pour un événement unique
 */
export interface UpcomingEventApiResponse {
  success: boolean;
  data: UpcomingEvent;
}

/**
 * Paramètres pour filtrer les événements à venir
 */
export interface UpcomingEventFilters {
  type?: EventType;
  startDate?: string; // Format ISO 8601
  endDate?: string;
  location?: string;
  organizer?: string;
  limit?: number;
  page?: number;
}

/**
 * Payload pour créer/mettre à jour un événement à venir
 */
export interface UpcomingEventPayload {
  title: string;
  type: EventType;
  date: string;
  dayOfWeek: string;
  time: string;
  timeDetails?: string;
  location: string;
  locationDetails?: string;
  description?: string;
  image?: string;
  organizer: string;
  contactInfo?: string;
  isRecurring?: boolean;
  recurrencePattern?: string;
}
