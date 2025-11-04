import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const prayers = [
  {
    id: 1,
    title: "Notre Père",
    category: "essentielles",
    categoryLabel: "Prières essentielles",
    popularity: "high",
    description: "La prière enseignée par Jésus lui-même",
    text: "Notre Père, qui es aux cieux,\nque ton nom soit sanctifié,\nque ton règne vienne,\nque ta volonté soit faite sur la terre comme au ciel.\nDonne-nous aujourd'hui notre pain de ce jour.\nPardonne-nous nos offenses,\ncomme nous pardonnons aussi à ceux qui nous ont offensés.\nEt ne nous laisse pas entrer en tentation,\nmais délivre-nous du Mal.\nAmen.",
  },
  {
    id: 2,
    title: "Je vous salue Marie",
    category: "essentielles",
    categoryLabel: "Prières essentielles",
    popularity: "high",
    description: "Salutation à la Vierge Marie",
    text: "Je vous salue, Marie pleine de grâce ;\nle Seigneur est avec vous.\nVous êtes bénie entre toutes les femmes\net Jésus, le fruit de vos entrailles, est béni.\nSainte Marie, Mère de Dieu,\npriez pour nous pauvres pécheurs,\nmaintenant et à l'heure de notre mort.\nAmen.",
  },
  {
    id: 3,
    title: "Acte de Contrition",
    category: "penitence",
    categoryLabel: "Prières de pénitence",
    popularity: "medium",
    description: "Demande de pardon",
    text: "Mon Dieu, j'ai un très grand regret de t'avoir offensé\nparce que tu es infiniment bon, infiniment aimable\net que le péché te déplaît.\nJe prends la ferme résolution,\navec le secours de ta sainte grâce,\nde ne plus t'offenser et de faire pénitence.\nAmen.",
  },
  {
    id: 4,
    title: "Prière du matin",
    category: "quotidiennes",
    categoryLabel: "Prières quotidiennes",
    popularity: "medium",
    description: "Pour bien commencer la journée",
    text: "Mon Dieu, je vous offre mon cœur,\nprenez-le s'il vous plaît, qu'aucune créature ne puisse le posséder,\nque lui seul, mon bon Jésus.\nFaites que je fasse tout par amour de Vous,\nque je souffre tout par amour de Vous.\nAmen.",
  },
  {
    id: 5,
    title: "Prière à l'Esprit Saint",
    category: "esprit",
    categoryLabel: "Prières à l'Esprit Saint",
    popularity: "medium",
    description: "Invocation de l'Esprit Saint",
    text: "Viens, Esprit Saint, en nos cœurs\net envoie du haut du ciel\nun rayon de ta lumière.\nViens en nous, père des pauvres,\nviens, dispensateur des dons,\nviens, lumière de nos cœurs.\nAmen.",
  },
  {
    id: 6,
    title: "Prière de Saint François d'Assise",
    category: "saints",
    categoryLabel: "Prières des saints",
    popularity: "high",
    description: "Prière pour la paix",
    text: "Seigneur, fais de moi un instrument de ta paix,\nLà où est la haine, que je mette l'amour.\nLà où est l'offense, que je mette le pardon.\nLà où est la discorde, que je mette l'union.\nLà où est l'erreur, que je mette la vérité.\nLà où est le doute, que je mette la foi.\nLà où est le désespoir, que je mette l'espérance.\nLà où sont les ténèbres, que je mette la lumière.\nLà où est la tristesse, que je mette la joie.\nAmen.",
  },
  {
    id: 7,
    title: "Angélus",
    category: "mariales",
    categoryLabel: "Prières mariales",
    popularity: "high",
    description: "Prière de midi",
    text: "L'ange du Seigneur apporta l'annonce à Marie\nEt elle conçut du Saint-Esprit.\nJe vous salue Marie...\n\nVoici la Servante du Seigneur\nQu'il me soit fait selon votre parole.\nJe vous salue Marie...\n\nEt le Verbe s'est fait chair\nEt il a habité parmi nous.\nJe vous salue Marie...\n\nPriez pour nous, sainte Mère de Dieu\nAfin que nous soyons rendus dignes des promesses du Christ.\nAmen.",
  },
  {
    id: 8,
    title: "Gloire au Père",
    category: "essentielles",
    categoryLabel: "Prières essentielles",
    popularity: "high",
    description: "Doxologie trinitaire",
    text: "Gloire au Père, et au Fils, et au Saint-Esprit,\nau Dieu qui est, qui était, et qui vient,\npour les siècles des siècles.\nAmen.",
  }
];

export function PrayersSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const currentPrayer = prayers[currentIndex];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % prayers.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + prayers.length) % prayers.length);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2596be] rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#62b3d1] rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2596be]/10 to-[#62b3d1]/10 rounded-full mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-[#2596be]">Priez avec nous</span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4">
            Collection de Prières
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Découvrez notre sélection de prières catholiques pour nourrir votre vie spirituelle
          </p>
        </motion.div>

        {/* Letter Container */}
        <div className="flex items-center justify-center mb-12">
          <div className="relative max-w-3xl w-full">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                initial={{
                  x: direction > 0 ? 300 : -300,
                  opacity: 0,
                  rotateY: direction > 0 ? 25 : -25,
                }}
                animate={{
                  x: 0,
                  opacity: 1,
                  rotateY: 0,
                }}
                exit={{
                  x: direction > 0 ? -300 : 300,
                  opacity: 0,
                  rotateY: direction > 0 ? -25 : 25,
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.43, 0.13, 0.23, 0.96]
                }}
                className="w-full"
                style={{ perspective: '1500px' }}
              >
                {/* Letter Paper */}
                <div className="bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-200">
                  {/* Letter Header with Blue Gradient */}
                  <div className="relative bg-gradient-to-r from-[#2596be] to-[#62b3d1] px-8 py-10 md:px-12 md:py-12">
                    {/* Decorative Pattern Overlay */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                      }} />
                    </div>

                    {/* Title */}
                    <div className="relative text-center">
                      <motion.h3
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-2xl md:text-4xl text-white mb-3 drop-shadow-lg"
                      >
                        {currentPrayer.title}
                      </motion.h3>


                    </div>

                    {/* Decorative Bottom Border */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  </div>

                  {/* Letter Body */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="px-8 py-10 md:px-12 md:py-12 bg-gradient-to-br from-gray-50 via-white to-gray-50"
                  >
                    {/* Paper Texture */}
                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOSIgbnVtT2N0YXZlcz0iNCIgLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbm9pc2UpIiAvPjwvc3ZnPg==')]" />
                    
                    {/* Description */}
                    <p className="text-gray-500 italic text-center mb-8 text-lg md:text-xl">
                      {currentPrayer.description}
                    </p>

                    {/* Decorative Line */}
                    <div className="flex items-center gap-3 mb-8">
                      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#2596be]/30 to-transparent" />
                      <div className="w-2 h-2 rounded-full bg-[#2596be]/30" />
                      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#2596be]/30 to-transparent" />
                    </div>

                    {/* Prayer Text */}
                    <div className="relative">
                      <div className="text-gray-700 text-lg md:text-2xl leading-relaxed md:leading-loose whitespace-pre-line text-center max-w-2xl mx-auto">
                        {currentPrayer.text}
                      </div>
                    </div>

                    {/* Signature Line */}
                    <div className="mt-12 pt-8 border-t border-gray-200">
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>Prière n° {currentPrayer.id}</span>
                        <span className="italic">Archidiocèse de Cotonou</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Letter Footer Accent */}
                  <div className="h-2 bg-gradient-to-r from-[#2596be] via-[#62b3d1] to-[#2596be]" />
                </div>

                {/* Paper Shadow */}
                <div className="absolute -bottom-2 left-4 right-4 h-4 bg-black/10 blur-xl rounded-full -z-10" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <motion.button
            onClick={handlePrev}
            className="w-14 h-14 bg-white hover:bg-[#2596be] rounded-full shadow-xl flex items-center justify-center text-[#2596be] hover:text-white transition-all duration-300 border border-gray-200"
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-7 h-7" />
          </motion.button>

          <div className="text-center px-4">
            <p className="text-sm text-gray-500 mb-1">Prière</p>
            <p className="text-lg text-[#2596be]">
              {currentIndex + 1} / {prayers.length}
            </p>
          </div>

          <motion.button
            onClick={handleNext}
            className="w-14 h-14 bg-white hover:bg-[#2596be] rounded-full shadow-xl flex items-center justify-center text-[#2596be] hover:text-white transition-all duration-300 border border-gray-200"
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="w-7 h-7" />
          </motion.button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 flex-wrap max-w-md mx-auto">
          {prayers.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex 
                  ? 'w-8 bg-[#2596be]' 
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
