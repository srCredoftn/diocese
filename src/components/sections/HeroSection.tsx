import { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { motion, AnimatePresence } from 'motion/react';

const events = [
  {
    id: 1,
    title: "Messe de la Toussaint",
    date: "1er Novembre 2025",
    location: "Cathédrale Notre-Dame",
    image: "https://images.unsplash.com/photo-1619937812556-6c697ff9f61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRoZWRyYWwlMjBjaHVyY2h8ZW58MXx8fHwxNzYxNTc0MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Célébration solennelle en l'honneur de tous les saints",
    color: "from-blue-600 to-cyan-600"
  },
  {
    id: 2,
    title: "Pèlerinage Diocésain",
    date: "15 Décembre 2025",
    location: "Sanctuaire Notre-Dame",
    image: "https://images.unsplash.com/photo-1760319726429-fcda77d3cb05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBjb21tdW5pdHklMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzYxNDkwNjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Journée de prière et de recueillement pour toute la communauté",
    color: "from-purple-600 to-pink-600"
  },
  {
    id: 3,
    title: "Ordination Sacerdotale",
    date: "20 Décembre 2025",
    location: "Cathédrale Notre-Dame",
    image: "https://images.unsplash.com/photo-1696238173596-554e92268051?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBjZXJlbW9ueXxlbnwxfHx8fDE3NjE1NzQyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Ordination de trois nouveaux prêtres",
    color: "from-amber-600 to-orange-600"
  }
];

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % events.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + events.length) % events.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % events.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    }
    if (isRightSwipe) {
      goToPrevious();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setTouchStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (touchStart) {
      setTouchEnd(e.clientX);
    }
  };

  const handleMouseUp = () => {
    if (!touchStart || !touchEnd) {
      setTouchStart(0);
      setTouchEnd(0);
      return;
    }
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    }
    if (isRightSwipe) {
      goToPrevious();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <section 
      ref={containerRef}
      className="relative h-[700px] lg:h-[800px] bg-gray-900 overflow-hidden cursor-grab active:cursor-grabbing select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={events[currentIndex].image}
            alt={events[currentIndex].title}
            className="w-full h-full object-cover"
          />
          
          {/* Multi-layer gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Animated gradient accent */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${events[currentIndex].color} opacity-20`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ duration: 1 }}
          />

          {/* Content */}
          <div className="absolute inset-0 flex justify-center items-center lg:items-start">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl pt-6 lg:pt-12">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-6"
                >
                  <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-lg">
                    <span className="w-2 h-2 bg-[#2596be] rounded-full animate-pulse" />
                    Événement à venir
                  </span>
                </motion.div>

                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-5xl lg:text-7xl text-white mb-6 leading-tight text-center"
                >
                  {events[currentIndex].title}
                </motion.h2>

                {/* Meta Info */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex flex-wrap gap-6 text-xl text-white/90 mb-6 justify-center text-center"
                >
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <Calendar className="w-6 h-6 text-[#62b3d1]" />
                    <span>{events[currentIndex].date}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <MapPin className="w-6 h-6 text-[#62b3d1]" />
                    <span>{events[currentIndex].location}</span>
                  </div>
                </motion.div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-2xl lg:text-3xl text-gray-200 mb-8 max-w-2xl text-center mx-auto"
                >
                  {events[currentIndex].description}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex flex-wrap gap-4 justify-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      size="lg" 
                      className="bg-gradient-to-r from-[#2596be] to-[#62b3d1] hover:from-[#1e7a9e] hover:to-[#2596be] text-white shadow-2xl px-8 py-6 text-lg min-w-[280px] group"
                    >
                      En savoir plus
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="border-2 border-white bg-white text-black hover:bg-white/90 hover:text-black px-8 py-6 text-lg min-w-[280px] shadow-xl"
                    >
                      Voir le calendrier
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Dots */}
      <div className="absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
        {events.map((event, index) => (
          <motion.button
            key={index}
            onClick={() => goToSlide(index)}
            className="group relative"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            {/* Background glow */}
            {index === currentIndex && (
              <motion.div
                layoutId="activeDot"
                className={`absolute inset-0 bg-gradient-to-r ${event.color} rounded-full blur-md`}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            
            {/* Dot */}
            <div
              className={`relative transition-all duration-300 rounded-full backdrop-blur-sm ${
                index === currentIndex
                  ? 'w-16 h-4 bg-white shadow-lg'
                  : 'w-4 h-4 bg-white/40 hover:bg-white/60 border border-white/20'
              }`}
            />
          </motion.button>
        ))}
      </div>

    </section>
  );
}
