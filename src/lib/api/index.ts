/**
 * Index des services API
 * Facilite les importations dans l'application
 */

// Événements en direct (YouTube, Facebook, Zoom, etc.)
export {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
} from './events';

// Événements à venir (Calendrier des célébrations)
export {
  getUpcomingEvents,
  getUpcomingEventById,
  createUpcomingEvent,
  updateUpcomingEvent,
  deleteUpcomingEvent
} from './upcomingEvents';

// Discussions paroissiales (Actualités)
export {
  getDiscussions,
  getDiscussionById,
  createDiscussion,
  updateDiscussion,
  deleteDiscussion,
  addComment,
  addReaction
} from './discussions';

/**
 * Exemple d'utilisation :
 * 
 * import { getUpcomingEvents, createUpcomingEvent } from '@/lib/api';
 * 
 * const events = await getUpcomingEvents({ limit: 10 });
 */
