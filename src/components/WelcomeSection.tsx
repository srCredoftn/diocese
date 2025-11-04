import { ImageWithFallback } from './figma/ImageWithFallback';
import { Quote, Heart, Church, Cross, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Card } from './ui/card';
import { StainedGlassPattern, GothicArch, Rosace, ParallaxDecoration } from './shared/ChurchDecorations';
import { useRef } from 'react';

export function WelcomeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-gradient-to-b from-white via-[#f8fbfd] to-white relative overflow-hidden">
      {/* Vitraux pattern */}
      <StainedGlassPattern />
      
      {/* Rayons de lumière divine */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-b from-[#2596be]/5 via-[#2596be]/2 to-transparent"
          style={{ opacity }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-0 right-1/3 w-24 h-full bg-gradient-to-b from-[#62b3d1]/5 via-[#62b3d1]/2 to-transparent"
          style={{ opacity }}
          animate={{
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      {/* Arches gothiques décoratives avec parallax */}
      <ParallaxDecoration speed={0.3} className="absolute left-0 top-20 opacity-[0.02]">
        <GothicArch className="w-48 h-72 text-[#2596be]" />
      </ParallaxDecoration>
      
      <ParallaxDecoration speed={0.4} className="absolute right-0 top-40 opacity-[0.02]">
        <GothicArch className="w-48 h-72 text-[#62b3d1]" />
      </ParallaxDecoration>

      {/* Rosaces décoratives */}
      <motion.div 
        className="absolute top-10 left-1/4 opacity-[0.03]"
        style={{ y }}
      >
        <Rosace className="w-32 h-32 text-[#2596be]" />
      </motion.div>
      
      <motion.div 
        className="absolute bottom-20 right-1/4 opacity-[0.03]"
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
      >
        <Rosace className="w-40 h-40 text-[#62b3d1]" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main image card */}
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2596be]/30 via-transparent to-transparent z-10" />

              <ImageWithFallback
                src="https://images.unsplash.com/photo-1646128441162-6434e10485ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoYmlzaG9wJTIwYmlzaG9wfGVufDF8fHx8MTc2MTU3NDIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Archevêque de Cotonou"
                className="w-full h-[600px] object-cover"
              />

              {/* Top centered badge + title for desktop */}
              <div className="hidden lg:flex absolute top-6 left-1/2 -translate-x-1/2 z-30 flex-col items-center gap-4 px-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2596be] to-[#62b3d1] flex items-center justify-center shadow-lg shadow-[#2596be]/20">
                    <Church className="w-6 h-6 text-white" />
                  </div>
                  <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2596be]/10 to-[#62b3d1]/10 border border-[#2596be]/20 rounded-full text-[#2596be] text-lg">
                    <Cross className="w-5 h-5" />
                    Mot de bienvenue
                    <Sparkles className="w-5 h-5" />
                  </span>
                </div>

                <h2 className="mt-2 text-3xl lg:text-5xl text-white font-medium text-center drop-shadow-md leading-tight">
                  Bienvenue dans notre <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2596be] to-[#62b3d1]">Archidiocèse</span>
                </h2>
              </div>

              {/* Info overlay (bottom) */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-8 z-20"
                initial={{ y: 100 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                <div className="backdrop-blur-xl bg-gradient-to-r from-[#2596be]/90 to-[#1e7a9e]/90 rounded-2xl p-6 border border-white/20 shadow-2xl">
                  <h3 className="text-white text-4xl mb-2">Mgr. Roger HOUNGBÉDJI</h3>
                  <p className="text-white/90 text-xl">Archevêque de Cotonou</p>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <p className="text-white/80 text-lg italic">
                      "Soyons des témoins authentiques de l'amour du Christ"
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative floating elements */}
            <motion.div
              className="absolute -top-8 -right-8 w-40 h-40 bg-gradient-to-br from-[#2596be]/20 to-[#62b3d1]/20 rounded-full -z-10 blur-2xl"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0]
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-tr from-[#62b3d1]/20 to-[#2596be]/20 rounded-full -z-10 blur-2xl"
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, -90, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge + Title for small screens (kept in content flow) */}
            <div className="lg:hidden">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="flex items-center gap-4 mb-4"
              >
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2596be] to-[#62b3d1] flex items-center justify-center shadow-lg shadow-[#2596be]/20"
                >
                  <Church className="w-6 h-6 text-white" />
                </motion.div>

                <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2596be]/10 to-[#62b3d1]/10 border border-[#2596be]/20 rounded-full text-[#2596be] text-lg">
                  <Cross className="w-5 h-5" />
                  Mot de bienvenue
                  <Sparkles className="w-5 h-5" />
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-4xl lg:text-6xl text-gray-900 leading-tight"
              >
                Bienvenue dans notre{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2596be] to-[#62b3d1]">
                  Archidiocèse
                </span>
              </motion.h2>
            </div>
            
            {/* Quote avec effets de lumière */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              {/* Halo lumineux derrière la carte */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#2596be]/20 to-[#62b3d1]/20 blur-2xl rounded-3xl"
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <Card className="relative p-6 lg:p-8 border-l-4 border-l-[#2596be] bg-gradient-to-br from-[#e8f4f8] via-white to-[#f0f9fc] shadow-xl overflow-hidden">
                {/* Motif décoratif en arrière-plan */}
                <div className="absolute top-0 right-0 opacity-[0.03]">
                  <Cross className="w-32 h-32 text-[#2596be] -rotate-12" />
                </div>
                
                <div className="flex items-start gap-4 relative z-10">
                  <motion.div
                    animate={{ 
                      rotate: [0, 5, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="relative"
                  >
                    <motion.div
                      className="absolute inset-0 bg-[#2596be]/20 blur-lg rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity
                      }}
                    />
                    <Quote className="w-10 h-10 text-[#2596be] flex-shrink-0 relative" />
                  </motion.div>
                  <div>
                    <p className="text-2xl lg:text-3xl text-gray-700 italic mb-3 leading-relaxed">
                      "Que la paix du Christ règne dans vos cœurs, à laquelle vous avez été appelés en un seul corps. Soyez reconnaissants."
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="h-px flex-1 bg-gradient-to-r from-[#2596be] to-transparent" />
                      <p className="text-[#2596be] flex items-center gap-2 text-lg">
                        <Cross className="w-5 h-5" />
                        Colossiens 3:15
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
            
            {/* Content paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="space-y-8 text-gray-700 leading-relaxed"
            >
              <p className="text-xl lg:text-2xl">
                Chers frères et sœurs en Christ, c'est avec une grande joie que je vous accueille sur le site web de l'Archidiocèse de Cotonou. Notre communauté de foi est un témoignage vivant de l'amour de Dieu pour son peuple.
              </p>
              <p className="text-xl lg:text-2xl">
                Que vous soyez membre de notre diocèse ou visiteur, nous vous invitons à découvrir les multiples facettes de notre vie ecclésiale : nos paroisses dynamiques, nos œuvres caritatives, nos mouvements spirituels et nos initiatives pastorales.
              </p>
              <p className="text-xl lg:text-2xl text-[#2596be]">
                Ensemble, continuons à bâtir une Église accueillante, missionnaire et au service de tous, particulièrement des plus démunis. Que le Seigneur vous bénisse abondamment.
              </p>
            </motion.div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="pt-6"
            >
              <div className="flex items-center gap-3 text-gray-400">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                <span className="text-sm">✝</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
