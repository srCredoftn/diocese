import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, Video, Users, ExternalLink, Maximize, X } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { VideoPlayer } from './VideoPlayer';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { getEvents, getMockEvents } from '../lib/api/events';
import type { Event } from '../types/events';

export function EventsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Charger les événements depuis le backend
  useEffect(() => {
    async function loadEvents() {
      setIsLoading(true);
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (error) {
        console.error('Error loading events:', error);
        // Fallback sur les données mockées
        setEvents(getMockEvents());
      } finally {
        setIsLoading(false);
      }
    }

    loadEvents();
  }, []);

  // Auto-play carousel
  useEffect(() => {
    if (events.length === 0) return; // Ne pas démarrer l'auto-play sans événements
    
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, events.length]);

  const handleNext = () => {
    if (isTransitioning || events.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % events.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handlePrev = () => {
    if (isTransitioning || events.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + events.length) % events.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const getVisibleEvents = () => {
    // Vérifier qu'il y a des événements
    if (events.length === 0) {
      return { prev: undefined, current: undefined, next: undefined };
    }

    const prevIndex = (currentIndex - 1 + events.length) % events.length;
    const nextIndex = (currentIndex + 1) % events.length;
    
    return {
      prev: events[prevIndex],
      current: events[currentIndex],
      next: events[nextIndex]
    };
  };

  // Afficher un loader pendant le chargement
  if (isLoading) {
    return (
      <section className="py-16 bg-gradient-to-b from-white via-[#f9fafd] to-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#2596be]/10 px-5 py-2.5 rounded-full mb-6">
              <Video className="w-6 h-6 text-[#2596be] animate-pulse" />
              <span className="text-[#2596be] text-lg">Chargement des événements...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Afficher un message si aucun événement
  if (events.length === 0) {
    return (
      <section className="py-16 bg-gradient-to-b from-white via-[#f9fafd] to-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#2596be]/10 px-5 py-2.5 rounded-full mb-6">
              <Video className="w-6 h-6 text-[#2596be]" />
              <span className="text-[#2596be] text-lg">Aucun événement disponible</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const visibleEvents = getVisibleEvents();

  return (
    <section className="py-16 bg-gradient-to-b from-white via-[#f9fafd] to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2596be] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2596be] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#2596be]/10 px-5 py-2.5 rounded-full mb-6">
            <Video className="w-6 h-6 text-[#2596be]" />
            <span className="text-[#2596be] text-lg">Événements & Directs</span>
          </div>
          <h2 className="text-[#2596be] mb-4 text-4xl md:text-5xl">Suivez nos Célébrations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl">
            Participez à nos événements en direct ou revivez les moments forts de notre Archidiocèse
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-gray-700">En Direct</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">À Venir</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
              <span className="text-gray-700">Archive</span>
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Cards Container */}
          <div className="flex items-center justify-center gap-8 px-4 md:px-20 py-8">
            {/* Left Card */}
            <div
              className={`hidden md:block transition-all duration-500 ${
                isTransitioning ? 'opacity-0 scale-90' : 'opacity-60 scale-90'
              }`}
            >
              {visibleEvents.prev && <EventCard event={visibleEvents.prev} isActive={false} />}
            </div>

            {/* Center Card (Active) */}
            <div
              className={`transition-all duration-500 ${
                isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              {visibleEvents.current && <EventCard event={visibleEvents.current} isActive={true} />}
            </div>

            {/* Right Card */}
            <div
              className={`hidden md:block transition-all duration-500 ${
                isTransitioning ? 'opacity-0 scale-90' : 'opacity-60 scale-90'
              }`}
            >
              {visibleEvents.next && <EventCard event={visibleEvents.next} isActive={false} />}
            </div>
          </div>

          {/* Navigation Buttons - Bottom */}
          <div className="flex items-center justify-center gap-6 mt-4">
            <Button
              onClick={handlePrev}
              disabled={isTransitioning}
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full bg-white border-2 border-[#2596be] hover:bg-[#2596be] hover:text-white transition-all duration-300 disabled:opacity-50 shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2">
              {events.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isTransitioning) {
                      setIsTransitioning(true);
                      setCurrentIndex(index);
                      setTimeout(() => setIsTransitioning(false), 500);
                    }
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex
                      ? 'w-8 h-2 bg-[#2596be]'
                      : 'w-2 h-2 bg-gray-300 hover:bg-[#2596be]/50'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={handleNext}
              disabled={isTransitioning}
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full bg-white border-2 border-[#2596be] hover:bg-[#2596be] hover:text-white transition-all duration-300 disabled:opacity-50 shadow-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface EventCardProps {
  event: Event | undefined;
  isActive: boolean;
}

function EventCard({ event, isActive }: EventCardProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Si l'événement n'existe pas, ne rien afficher
  if (!event) {
    return null;
  }

  // Formater la date depuis le format ISO
  const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'upcoming':
        return <Badge className="bg-green-500 hover:bg-green-600 text-sm px-3 py-1">À VENIR</Badge>;
      case 'live':
        return <Badge className="bg-red-500 hover:bg-red-600 animate-pulse text-sm px-3 py-1">🔴 EN DIRECT</Badge>;
      case 'past':
        return <Badge className="bg-gray-500 hover:bg-gray-600 text-sm px-3 py-1">ARCHIVE</Badge>;
      default:
        return null;
    }
  };

  // Afficher la vidéo embed si la carte est active et embedVideo est true
  const shouldShowVideo = isActive && event.embedVideo && event.link && event.platform;

  return (
    <div
      className={`transition-all duration-500 ${
        isActive
          ? 'w-full md:w-[420px]'
          : 'w-full md:w-[350px] cursor-pointer'
      }`}
    >
      {/* Image/Video Container - Separate Component */}
      <div className="relative aspect-video overflow-hidden rounded-3xl shadow-xl group mb-5">
        {shouldShowVideo ? (
          // Afficher le lecteur vidéo intégré
          <>
            <div className="absolute inset-0 bg-black z-10">
              <VideoPlayer
                url={event.link!}
                platform={event.platform!}
                isActive={isActive}
                title={event.title}
              />
            </div>
            
            {/* Type Badge par-dessus la vidéo */}
            <div className="absolute top-4 left-4 z-20">
              {getTypeBadge(event.type)}
            </div>

            {/* Fullscreen Button */}
            <button
              onClick={() => setIsFullscreen(true)}
              className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-lg transition-all duration-300 hover:scale-110 backdrop-blur-sm"
              title="Agrandir"
            >
              <Maximize className="w-5 h-5" />
            </button>
          </>
        ) : (
          // Afficher l'image avec le bouton play
          <>
            <ImageWithFallback
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

            {/* Type Badge */}
            <div className="absolute top-4 left-4">
              {getTypeBadge(event.type)}
            </div>

            {/* Play Button Overlay */}
            {event.link && (
              <div className="absolute inset-0 flex items-center justify-center">
                <a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2596be] hover:bg-[#1e7a9a] text-white rounded-full p-5 transition-all duration-300 hover:scale-110 shadow-2xl"
                >
                  <Video className="w-8 h-8" />
                </a>
              </div>
            )}

            {/* Date/Time Info on Image */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="flex items-center gap-4 text-sm md:text-base">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{event.time}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Content - Separate Component */}
      <div className="px-2">
        <h3 className="text-[#2596be] mb-2 line-clamp-2 text-xl md:text-2xl">{event.title}</h3>
        
        {event.description && (
          <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-2">
            {event.description}
          </p>
        )}

        <div className="flex items-center justify-between mt-4">
          {event.attendees && (
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Users className="w-4 h-4" />
              <span>{event.attendees.toLocaleString()} participants</span>
            </div>
          )}

          {event.link && (
            <a
              href={event.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#2596be] hover:text-[#1e7a9a] transition-colors"
            >
              <span className="text-sm md:text-base">Accéder</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Fullscreen Dialog */}
      <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
        <DialogContent className="max-w-[95vw] w-full h-[95vh] p-0 bg-black border-none">
          {/* Hidden title for accessibility */}
          <DialogTitle className="sr-only">{event.title}</DialogTitle>
          <DialogDescription className="sr-only">
            Visualisation en plein écran de {event.title}
          </DialogDescription>

          <div className="relative w-full h-full">
            {/* Close Button */}
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-4 right-4 z-50 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
              title="Fermer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Video Player in Fullscreen */}
            {event.link && event.platform && (
              <div className="w-full h-full">
                <VideoPlayer
                  url={event.link}
                  platform={event.platform}
                  isActive={true}
                  title={event.title}
                />
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
