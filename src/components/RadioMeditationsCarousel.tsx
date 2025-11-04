import { useState } from 'react';
import { ChevronLeft, ChevronRight, Radio, Clock, User, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AudioPlayer } from './AudioPlayer';

interface RadioMeditation {
  id: number;
  title: string;
  description: string;
  duration: string;
  theme: string;
  author: string;
  date: string;
  audioUrl: string;
  color: string;
}

const meditations: RadioMeditation[] = [
  {
    id: 1,
    title: "Méditation du Matin",
    description: "Commencez votre journée dans la présence de Dieu avec cette méditation matinale qui vous aide à vous centrer sur l'essentiel et à accueillir les bénédictions du jour nouveau.",
    duration: "15 min",
    theme: "Prière du Matin",
    author: "Père Jean-Baptiste",
    date: "2025-11-04",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "from-amber-500 to-orange-600"
  },
  {
    id: 2,
    title: "Chapelet Médité",
    description: "Priez le chapelet en méditant sur les mystères joyeux, douloureux, glorieux et lumineux avec des réflexions profondes pour nourrir votre vie spirituelle.",
    duration: "30 min",
    theme: "Chapelet",
    author: "Sœur Marie-Claire",
    date: "2025-11-03",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: 3,
    title: "Lectio Divina",
    description: "Écoutez et méditez la Parole de Dieu à travers cette pratique ancienne de lecture priée des Écritures qui transforme les cœurs.",
    duration: "20 min",
    theme: "Parole de Dieu",
    author: "Père François",
    date: "2025-11-02",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "from-purple-500 to-pink-600"
  },
  {
    id: 4,
    title: "Adoration Eucharistique",
    description: "Un moment de silence et d'adoration devant le Saint-Sacrement avec des musiques contemplatives et des méditations pour approfondir votre relation avec le Christ.",
    duration: "25 min",
    theme: "Adoration",
    author: "Père Michel",
    date: "2025-11-01",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    color: "from-green-500 to-teal-600"
  },
  {
    id: 5,
    title: "Prière du Soir",
    description: "Terminez votre journée en rendant grâce à Dieu et en confiant vos proches à sa divine providence, dans la paix et la sérénité.",
    duration: "12 min",
    theme: "Prière du Soir",
    author: "Sœur Thérèse",
    date: "2025-10-31",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    color: "from-violet-500 to-purple-600"
  },
  {
    id: 6,
    title: "Chemin de Croix",
    description: "Méditez sur la Passion du Christ en suivant ses pas sur le chemin du Calvaire à travers les 14 stations, contemplant son amour infini.",
    duration: "35 min",
    theme: "Passion",
    author: "Père Paul",
    date: "2025-10-30",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    color: "from-red-500 to-rose-600"
  }
];

export function RadioMeditationsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % meditations.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + meditations.length) % meditations.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const getVisibleMeditations = () => {
    const prevIndex = (currentIndex - 1 + meditations.length) % meditations.length;
    const nextIndex = (currentIndex + 1) % meditations.length;
    
    return {
      prev: meditations[prevIndex],
      current: meditations[currentIndex],
      next: meditations[nextIndex]
    };
  };

  const visibleMeditations = getVisibleMeditations();

  return (
    <section className="py-16 bg-gradient-to-b from-white via-[#f9fafd] to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2596be] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#2596be]/10 px-5 py-2.5 rounded-full mb-6">
            <Radio className="w-6 h-6 text-[#2596be]" />
            <span className="text-[#2596be] text-lg">Radio Méditations</span>
          </div>
          <h2 className="text-[#2596be] mb-4 text-4xl md:text-5xl">
            Méditez avec nos programmes audio
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl">
            Découvrez nos méditations guidées, prières et réflexions spirituelles pour nourrir votre vie de foi
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Cards Container */}
          <div className="flex items-center justify-center gap-8 px-4 md:px-20 py-8">
            {/* Left Card */}
            <div
              onClick={handlePrev}
              className={`hidden md:block transition-all duration-500 cursor-pointer ${
                isTransitioning ? 'opacity-0 scale-90' : 'opacity-60 scale-90 hover:opacity-80'
              }`}
            >
              {visibleMeditations.prev && (
                <MeditationCard meditation={visibleMeditations.prev} isActive={false} />
              )}
            </div>

            {/* Center Card (Active) */}
            <div
              className={`transition-all duration-500 ${
                isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              {visibleMeditations.current && (
                <MeditationCard meditation={visibleMeditations.current} isActive={true} />
              )}
            </div>

            {/* Right Card */}
            <div
              onClick={handleNext}
              className={`hidden md:block transition-all duration-500 cursor-pointer ${
                isTransitioning ? 'opacity-0 scale-90' : 'opacity-60 scale-90 hover:opacity-80'
              }`}
            >
              {visibleMeditations.next && (
                <MeditationCard meditation={visibleMeditations.next} isActive={false} />
              )}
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
              {meditations.map((_, index) => (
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

interface MeditationCardProps {
  meditation: RadioMeditation;
  isActive: boolean;
}

function MeditationCard({ meditation, isActive }: MeditationCardProps) {
  // Formater la date depuis le format ISO
  const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <div
      className={`transition-all duration-500 ${
        isActive
          ? 'w-full md:w-[420px]'
          : 'w-full md:w-[350px]'
      }`}
    >
      {/* Unique Card Container */}
      <div className="relative overflow-hidden rounded-3xl shadow-xl bg-white">
        {isActive ? (
          // Carte active avec tout le contenu
          <div className="p-6 space-y-6">
            {/* En haut : Badge + Titre + Description */}
            <div className="space-y-3">
              {/* Theme Badge */}
              <Badge className="bg-[#2596be]/10 text-[#2596be] hover:bg-[#2596be]/20 text-sm px-3 py-1">
                {meditation.theme}
              </Badge>

              {/* Title */}
              <h3 className="text-[#2596be] line-clamp-2 text-xl md:text-2xl">
                {meditation.title}
              </h3>
              
              {/* Description */}
              {meditation.description && (
                <p className="text-gray-600 text-sm md:text-base line-clamp-2">
                  {meditation.description}
                </p>
              )}
            </div>

            {/* Au milieu : Lecteur Audio */}
            <div>
              <AudioPlayer
                url={meditation.audioUrl}
                title={meditation.title}
                isActive={isActive}
              />
            </div>

            {/* En bas : Meta Information */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              {/* Author */}
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <User className="w-4 h-4" />
                <span>{meditation.author}</span>
              </div>

              {/* Date and Duration */}
              <div className="flex items-center justify-between text-gray-500 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(meditation.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{meditation.duration}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Placeholder pour les cartes inactives
          <div className={`h-96 bg-gradient-to-br ${meditation.color} relative overflow-hidden flex flex-col`}>
            {/* Centre : Icône + Titre + CTA */}
            <div className="flex-1 flex flex-col items-center justify-center text-white p-6 relative z-10">
              {/* Icône Radio avec ondes animées */}
              <div className="relative mb-4">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Radio className="w-20 h-20 drop-shadow-lg" />
                </motion.div>
                
                {/* Ondes radio animées */}
                {[1, 2, 3].map((wave) => (
                  <motion.div
                    key={wave}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-full"
                    initial={{ width: 80, height: 80, opacity: 0.8 }}
                    animate={{
                      width: [80, 120 + (wave * 20), 80],
                      height: [80, 120 + (wave * 20), 80],
                      opacity: [0.8, 0, 0.8]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: wave * 0.4,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </div>
              
              <p className="text-xl mb-2 text-center line-clamp-2">{meditation.title}</p>
              <p className="text-sm opacity-90">Cliquez pour écouter</p>
            </div>

            {/* Bas : Meta Information */}
            <div className="bg-black/20 backdrop-blur-sm text-white p-4 space-y-2 relative z-10">
              {/* Author */}
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4" />
                <span>{meditation.author}</span>
              </div>

              {/* Date and Duration */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(meditation.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{meditation.duration}</span>
                </div>
              </div>
            </div>

            {/* Decorative elements animés */}
            <div className="absolute inset-0 opacity-20">
              {/* Cercle haut gauche avec ondes sonores */}
              <div className="absolute top-4 left-4">
                <motion.div
                  className="w-24 h-24 border-4 border-white rounded-full"
                  animate={{ scale: [1, 1.15, 1], rotate: [0, 180, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                {/* Ondes sonores pour cercle haut gauche */}
                {[1, 2].map((wave) => (
                  <motion.div
                    key={`top-left-${wave}`}
                    className="absolute top-0 left-0 border-2 border-white rounded-full"
                    initial={{ width: 96, height: 96, opacity: 0.6 }}
                    animate={{
                      width: [96, 96 + (wave * 30), 96],
                      height: [96, 96 + (wave * 30), 96],
                      opacity: [0.6, 0, 0.6]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: wave * 0.5,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </div>
              
              {/* Cercle bas droite avec ondes sonores */}
              <div className="absolute bottom-20 right-4">
                <motion.div
                  className="w-20 h-20 border-4 border-white rounded-full"
                  animate={{ scale: [1, 1.2, 1], rotate: [360, 180, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />
                {/* Ondes sonores pour cercle bas droite */}
                {[1, 2].map((wave) => (
                  <motion.div
                    key={`bottom-right-${wave}`}
                    className="absolute top-0 left-0 border-2 border-white rounded-full"
                    initial={{ width: 80, height: 80, opacity: 0.6 }}
                    animate={{
                      width: [80, 80 + (wave * 25), 80],
                      height: [80, 80 + (wave * 25), 80],
                      opacity: [0.6, 0, 0.6]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: wave * 0.5,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </div>
              
              {/* Cercle central */}
              <motion.div
                className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-white rounded-full"
                animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
