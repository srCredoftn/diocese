import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Info } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { UpcomingEvent } from '../types/upcomingEvents';
import { eventTypeConfig } from '../data/mockUpcomingEvents';

interface UpcomingEventsCardProps {
  events: UpcomingEvent[];
}

export function UpcomingEventsCard({ events }: UpcomingEventsCardProps) {
  // Trier les événements par date
  const sortedEvents = [...events].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // Prendre les 5 prochains événements
  const upcomingEvents = sortedEvents.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
    >
      <Card className="overflow-hidden border-2 border-[#2596be]/20 shadow-xl hover:shadow-2xl transition-all duration-500">
        {/* En-tête */}
        <div className="bg-gradient-to-r from-[#2596be] to-[#1e7a9d] p-6 text-white">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Calendar className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Événements à Venir</h3>
              <p className="text-base text-white/90 mt-1">Prochaines célébrations et activités</p>
            </div>
          </div>
        </div>

        {/* Liste des événements */}
        <div className="divide-y divide-gray-100">
          {upcomingEvents.map((event, index) => {
            const typeConfig = eventTypeConfig[event.type];
            
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 hover:bg-gray-50 transition-colors duration-300 group"
              >
                {/* Type d'événement */}
                <div className="flex items-center justify-between mb-3">
                  <Badge 
                    className={`${typeConfig.bg} ${typeConfig.color} ${typeConfig.border} border px-3 py-1.5 text-sm`}
                  >
                    <span className="mr-1.5">{typeConfig.icon}</span>
                    {typeConfig.label}
                  </Badge>
                  {event.isRecurring && (
                    <span className="text-sm text-gray-500 italic">
                      {event.recurrencePattern}
                    </span>
                  )}
                </div>

                {/* Titre */}
                <h4 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#2596be] transition-colors">
                  {event.title}
                </h4>

                {/* Informations */}
                <div className="space-y-3">
                  {/* Date */}
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 mt-0.5 flex-shrink-0">
                      <Calendar className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <span className="text-gray-900 font-medium text-base">
                        {event.dayOfWeek} {formatDate(event.date)}
                      </span>
                    </div>
                  </div>

                  {/* Heure */}
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 mt-0.5 flex-shrink-0">
                      <Clock className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <span className="text-gray-900 font-medium text-base">
                        {event.time}
                        {event.timeDetails && (
                          <span className="text-gray-600 ml-1">{event.timeDetails}</span>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Lieu */}
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 mt-0.5 flex-shrink-0">
                      <MapPin className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <span className="text-gray-900 font-medium text-base">{event.location}</span>
                      {event.locationDetails && (
                        <span className="block text-gray-600 mt-1">
                          {event.locationDetails}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  {event.description && (
                    <div className="flex items-start gap-3 pt-2">
                      <div className="w-6 h-6 mt-0.5 flex-shrink-0">
                        <Info className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-gray-600 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  )}

                  {/* Contact */}
                  {event.contactInfo && (
                    <div className="pt-2">
                      <span className="text-gray-500">
                        Contact: <span className="text-[#2596be] font-medium">{event.contactInfo}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Organisateur */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-500">
                    Organisé par <span className="font-semibold text-gray-700">{event.organizer}</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer avec bouton */}
        <div className="bg-gray-50 p-4 border-t">
          <Button 
            variant="outline" 
            className="w-full border-[#2596be] text-[#2596be] hover:bg-[#2596be] hover:text-white transition-all duration-300"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Voir tous les événements
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

/**
 * Formater la date au format français
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const months = [
    'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
    'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
  ];
  
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  
  return `${day} ${month} ${year}`;
}
