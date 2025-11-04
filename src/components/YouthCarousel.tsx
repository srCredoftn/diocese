import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Users, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface YouthEvent {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  location: string;
  participants: number;
  category: 'worship' | 'formation' | 'service' | 'retreat' | 'fun';
  link?: string;
}

const categoryLabels = {
  worship: 'Louange',
  formation: 'Formation',
  service: 'Service',
  retreat: 'Retraite',
  fun: 'Activités'
};

const categoryColors = {
  worship: 'bg-purple-500 hover:bg-purple-600',
  formation: 'bg-blue-500 hover:bg-blue-600',
  service: 'bg-green-500 hover:bg-green-600',
  retreat: 'bg-orange-500 hover:bg-orange-600',
  fun: 'bg-yellow-500 hover:bg-yellow-600'
};

export function YouthCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const youthEvents: YouthEvent[] = [
    {
      id: 1,
      title: "Louange & Adoration Jeunes",
      description: "Soirée de louange et d'adoration pour les jeunes de 15-30 ans. Rejoins-nous pour un moment intense de prière et de communion fraternelle.",
      image: "https://images.unsplash.com/photo-1726679402113-beb32b857a59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHBlb3BsZSUyMGNodXJjaCUyMHdvcnNoaXB8ZW58MXx8fHwxNzYyMjYwMDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      date: "Tous les vendredis - 19h30",
      location: "Cathédrale Notre-Dame",
      participants: 250,
      category: 'worship',
      link: '#aumonerie'
    },
    {
      id: 2,
      title: "Groupe de Prière Jeunes",
      description: "Rencontre hebdomadaire de partage, d'écoute de la Parole et de prière commune. Un temps fort pour approfondir notre foi ensemble.",
      image: "https://images.unsplash.com/photo-1711157771635-b3bdd677491c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGdyb3VwJTIwcHJheWVyfGVufDF8fHx8MTc2MjI2MDA0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      date: "Dimanche 16h00",
      location: "Paroisse Saint-Michel",
      participants: 80,
      category: 'worship',
      link: '#aumonerie'
    },
    {
      id: 3,
      title: "Camp Jeunesse 2025",
      description: "Une semaine inoubliable de foi, d'amitié et d'aventure à Dassa-Zoumé. Ateliers, veillées, randonnées et moments de prière intense.",
      image: "https://images.unsplash.com/photo-1735761013351-9eecd120e305?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJpc3RpYW4lMjB5b3V0aCUyMGNhbXB8ZW58MXx8fHwxNzYyMjYwMDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      date: "15-22 Août 2025",
      location: "Dassa-Zoumé",
      participants: 450,
      category: 'retreat',
      link: '#aumonerie'
    },
    {
      id: 4,
      title: "Étude Biblique",
      description: "Approfondissement de la Parole de Dieu en petit groupe. Découvre les richesses de l'Écriture dans une ambiance conviviale.",
      image: "https://images.unsplash.com/photo-1722962674485-d34e69a9a406?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFkdWx0cyUyMGJpYmxlJTIwc3R1ZHl8ZW58MXx8fHwxNzYyMjYwMDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      date: "Mercredi 18h30",
      location: "Centre de la Jeunesse",
      participants: 35,
      category: 'formation',
      link: '#aumonerie'
    },
    {
      id: 5,
      title: "Concert de Louange",
      description: "Nuit de louange avec des groupes invités nationaux et internationaux. Une expérience musicale et spirituelle inoubliable !",
      image: "https://images.unsplash.com/photo-1630467253785-90f6c2f16e11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMHdvcnNoaXAlMjBjb25jZXJ0fGVufDF8fHx8MTc2MjI2MDA0OHww&ixlib=rb-4.1.0&q=80&w=1080",
      date: "29 Novembre 2025 - 19h00",
      location: "Palais des Congrès",
      participants: 1200,
      category: 'worship',
      link: '#aumonerie'
    },
    {
      id: 6,
      title: "Action Solidaire",
      description: "Visite aux orphelinats et partage avec les enfants. Viens partager l'amour du Christ à travers le service et la charité.",
      image: "https://images.unsplash.com/photo-1758599668299-beebedfabf7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHZvbHVudGVlcnMlMjBjb21tdW5pdHl8ZW58MXx8fHwxNzYyMjYwMDQ4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      date: "1er Samedi du mois - 9h00",
      location: "Divers lieux",
      participants: 60,
      category: 'service',
      link: '#aumonerie'
    }
  ];

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % youthEvents.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + youthEvents.length) % youthEvents.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const getVisibleEvents = () => {
    const prevIndex = (currentIndex - 1 + youthEvents.length) % youthEvents.length;
    const nextIndex = (currentIndex + 1) % youthEvents.length;
    
    return {
      prev: youthEvents[prevIndex],
      current: youthEvents[currentIndex],
      next: youthEvents[nextIndex]
    };
  };

  const visibleEvents = getVisibleEvents();

  return (
    <section className="py-16 bg-gradient-to-b from-purple-50 via-white to-[#f9fafd] relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2596be] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2596be] to-purple-500 px-5 py-2.5 rounded-full mb-6">
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
            <span className="text-white text-lg">Espace Jeunesse</span>
          </div>
          <h2 className="text-[#2596be] mb-4 text-4xl md:text-5xl">Jeunes, Vivez Votre Foi !</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl">
            Rejoignez une communauté dynamique de jeunes chrétiens. Ensemble, grandissons dans la foi, l'amitié et le service
          </p>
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
              <YouthCard event={visibleEvents.prev} isActive={false} />
            </div>

            {/* Center Card (Active) */}
            <div
              className={`transition-all duration-500 ${
                isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              <YouthCard event={visibleEvents.current} isActive={true} />
            </div>

            {/* Right Card */}
            <div
              className={`hidden md:block transition-all duration-500 ${
                isTransitioning ? 'opacity-0 scale-90' : 'opacity-60 scale-90'
              }`}
            >
              <YouthCard event={visibleEvents.next} isActive={false} />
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
              {youthEvents.map((_, index) => (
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

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <a
            href="#aumonerie"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#2596be] to-purple-600 hover:from-[#1e7a9a] hover:to-purple-700 text-white px-8 py-4 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-lg">Découvrir l'Aumônerie des Jeunes</span>
            <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

interface YouthCardProps {
  event: YouthEvent;
  isActive: boolean;
}

function YouthCard({ event, isActive }: YouthCardProps) {
  return (
    <div
      className={`transition-all duration-500 ${
        isActive
          ? 'w-full md:w-[420px]'
          : 'w-full md:w-[350px] cursor-pointer'
      }`}
    >
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden rounded-3xl shadow-xl group mb-5">
        <ImageWithFallback
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <Badge className={`${categoryColors[event.category]} text-sm px-3 py-1`}>
            {categoryLabels[event.category]}
          </Badge>
        </div>

        {/* Participants Badge */}
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
            <Users className="w-4 h-4 text-[#2596be]" />
            <span className="text-gray-800 text-sm">{event.participants}+</span>
          </div>
        </div>

        {/* Date/Location Info on Image */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="flex flex-col gap-2 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{event.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-2">
        <h3 className="text-[#2596be] mb-2 line-clamp-2 text-xl md:text-2xl">{event.title}</h3>
        
        <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-2">
          {event.description}
        </p>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Users className="w-4 h-4" />
            <span>{event.participants} jeunes</span>
          </div>

          {event.link && (
            <a
              href={event.link}
              className="inline-flex items-center gap-2 text-[#2596be] hover:text-[#1e7a9a] transition-colors"
            >
              <span className="text-sm md:text-base">En savoir plus</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
