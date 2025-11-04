import { useEffect, useState, useRef } from 'react';
import { Book, Loader2, BookOpen, Sparkles, Calendar, Cross, Scroll } from 'lucide-react';
import { Card } from './ui/card';
import { motion, useScroll, useTransform } from 'motion/react';
import { StainedGlassPattern, GothicArch, ParallaxDecoration, DivineLightBeam } from './shared/ChurchDecorations';

interface Reading {
  title: string;
  reference: string;
  text: string;
}

const readingIcons = [Scroll, BookOpen, Cross];

export function DailyWordSection() {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  useEffect(() => {
    // Afficher directement les lectures liturgiques du jour
    // Note: L'API AELF a des restrictions CORS qui empêchent l'accès direct depuis le navigateur
    // Dans un environnement de production, il faudrait un backend pour faire la requête API
    const loadReadings = () => {
      setLoading(true);
      
      // Simuler un délai de chargement pour l'UX
      setTimeout(() => {
        // Lectures pour la Toussaint (1er novembre 2025)
        const today = new Date();
        const month = today.getMonth() + 1; // 0-11 -> 1-12
        const day = today.getDate();
        
        let dailyReadings: Reading[] = [];
        
        // Toussaint - 1er novembre
        if (month === 11 && day === 1) {
          dailyReadings = [
            {
              title: "Première Lecture",
              reference: "Apocalypse 7, 2-4.9-14",
              text: "Moi, Jean, j'ai vu un ange qui montait du côté où le soleil se lève, avec le sceau qui imprime la marque du Dieu vivant ; d'une voix forte, il cria aux quatre anges qui avaient reçu le pouvoir de faire du mal à la terre et à la mer : « Ne faites pas de mal à la terre, ni à la mer, ni aux arbres, avant que nous ayons marqué du sceau le front des serviteurs de notre Dieu. » Et j'entendis le nombre de ceux qui étaient marqués du sceau : ils étaient cent quarante-quatre mille, de toutes les tribus des fils d'Israël. Après cela, j'ai vu : et voici une foule immense, que nul ne pouvait dénombrer, une foule de toutes nations, tribus, peuples et langues. Ils se tenaient debout devant le Trône et devant l'Agneau, vêtus de robes blanches, avec des palmes à la main."
            },
            {
              title: "Psaume",
              reference: "Psaume 23 (24), 1-2, 3-4ab, 5-6",
              text: "Au Seigneur, le monde et sa richesse, la terre et tous ses habitants ! C'est lui qui l'a fondée sur les mers et la tient stable sur les flots. Qui peut gravir la montagne du Seigneur et se tenir dans le lieu saint ? L'homme au cœur pur, aux mains innocentes, qui ne livre pas son âme aux idoles. Il obtient, du Seigneur, la bénédiction, et de Dieu son Sauveur, la justice. Voici le peuple de ceux qui le cherchent ! Voici Jacob qui recherche ta face !"
            },
            {
              title: "Deuxième Lecture",
              reference: "1 Jean 3, 1-3",
              text: "Bien-aimés, voyez quel grand amour nous a donné le Père pour que nous soyons appelés enfants de Dieu – et nous le sommes. Voici pourquoi le monde ne nous connaît pas : c'est qu'il n'a pas connu Dieu. Bien-aimés, dès maintenant, nous sommes enfants de Dieu, mais ce que nous serons n'a pas encore été manifesté. Nous le savons : quand cela sera manifesté, nous lui serons semblables car nous le verrons tel qu'il est. Et quiconque met en lui une telle espérance se rend pur comme lui-même est pur."
            },
            {
              title: "Évangile",
              reference: "Matthieu 5, 1-12a",
              text: "En ce temps-là, voyant les foules, Jésus gravit la montagne. Il s'assit, et ses disciples s'approchèrent de lui. Alors, ouvrant la bouche, il les enseignait. Il disait : « Heureux les pauvres de cœur, car le royaume des Cieux est à eux. Heureux ceux qui pleurent, car ils seront consolés. Heureux les doux, car ils recevront la terre en héritage. Heureux ceux qui ont faim et soif de la justice, car ils seront rassasiés. Heureux les miséricordieux, car ils obtiendront miséricorde. Heureux les cœurs purs, car ils verront Dieu. Heureux les artisans de paix, car ils seront appelés fils de Dieu. Heureux ceux qui sont persécutés pour la justice, car le royaume des Cieux est à eux. Heureux êtes-vous si l'on vous insulte, si l'on vous persécute et si l'on dit faussement toute sorte de mal contre vous, à cause de moi. Réjouissez-vous, soyez dans l'allégresse, car votre récompante est grande dans les cieux ! »"
            }
          ];
        } else {
          // Lectures génériques pour les autres jours
          dailyReadings = [
            {
              title: "Première Lecture",
              reference: "Livre de la Sagesse 11, 22 - 12, 2",
              text: "Seigneur, le monde entier est devant toi comme un rien sur la balance, comme la goutte de rosée matinale qui descend sur la terre. Pourtant, tu as pitié de tous les hommes, parce que tu peux tout. Tu fermes les yeux sur leurs péchés, pour qu'ils se convertissent. Tu aimes en effet tout ce qui existe, tu n'as de répulsion envers aucune de tes œuvres, car tu n'aurais pas créé un être en ayant de la haine envers lui. Et comment aurait-il subsisté, si tu ne l'avais pas voulu ? Comment aurait-il conservé l'existence, si tu ne l'y avais pas appelé ? Mais tu épargnes tous les êtres, parce qu'ils sont à toi, Maître qui aimes les vivants, toi dont le souffle impérissable anime tous les êtres."
            },
            {
              title: "Psaume",
              reference: "Psaume 144 (145), 1-2, 8-9, 10-11, 13cd-14",
              text: "Je t'exalterai, mon Dieu, mon Roi, je bénirai ton nom toujours et à jamais ! Chaque jour je te bénirai, je louerai ton nom toujours et à jamais. Le Seigneur est tendresse et pitié, lent à la colère et plein d'amour ; la bonté du Seigneur est pour tous, sa tendresse, pour toutes ses œuvres. Que tes œuvres, Seigneur, te rendent grâce et que tes fidèles te bénissent ! Ils diront la gloire de ton règne, ils parleront de tes exploits. Le Seigneur est vrai en tout ce qu'il dit, fidèle en tout ce qu'il fait. Le Seigneur soutient tous ceux qui tombent, il redresse tous les accablés."
            },
            {
              title: "Évangile",
              reference: "Luc 19, 1-10",
              text: "En ce temps-là, entré dans la ville de Jéricho, Jésus la traversait. Or, il y avait un homme du nom de Zachée ; il était le chef des collecteurs d'impôts, et c'était quelqu'un de riche. Il cherchait à voir qui était Jésus, mais il ne le pouvait pas à cause de la foule, car il était de petite taille. Il courut donc en avant et grimpa sur un sycomore pour voir Jésus qui allait passer par là. Arrivé à cet endroit, Jésus leva les yeux et lui dit : « Zachée, descends vite : aujourd'hui il faut que j'aille demeurer dans ta maison. » Vite, il descendit et reçut Jésus avec joie. Voyant cela, tous récriminaient : « Il est allé loger chez un homme qui est un pécheur. » Zachée, debout, s'adressa au Seigneur : « Voici, Seigneur : je fais don aux pauvres de la moitié de mes biens, et si j'ai fait du tort à quelqu'un, je vais lui rendre quatre fois plus. » Alors Jésus dit à son sujet : « Aujourd'hui, le salut est arrivé pour cette maison, car lui aussi est un fils d'Abraham. En effet, le Fils de l'homme est venu chercher et sauver ce qui était perdu. »"
            }
          ];
        }
        
        setReadings(dailyReadings);
        setLoading(false);
        setError(false);
      }, 800);
    };

    loadReadings();
  }, []);

  const today = new Date();
  const dateStr = today.toLocaleDateString('fr-FR', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-gradient-to-b from-white via-[#f8fbfd] to-white relative overflow-hidden">
      {/* Vitraux pattern */}
      <StainedGlassPattern />
      
      {/* Rayons de lumière divine */}
      <DivineLightBeam className="absolute top-0 left-1/4 w-40 h-full" />
      <DivineLightBeam className="absolute top-0 right-1/3 w-32 h-full opacity-70" />
      
      {/* Arches gothiques avec parallax */}
      <ParallaxDecoration speed={0.6} className="absolute left-0 top-1/4 opacity-[0.02]">
        <GothicArch className="w-56 h-80 text-[#2596be]" />
      </ParallaxDecoration>
      
      <ParallaxDecoration speed={0.5} className="absolute right-0 bottom-1/4 opacity-[0.02]">
        <GothicArch className="w-56 h-80 text-[#62b3d1]" />
      </ParallaxDecoration>

      {/* Croix décoratives flottantes */}
      <motion.div 
        className="absolute top-20 right-20 opacity-[0.03]"
        style={{ y }}
      >
        <Cross className="w-16 h-16 text-[#2596be]" />
      </motion.div>
      
      <motion.div 
        className="absolute bottom-20 left-20 opacity-[0.03]"
        style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]) }}
      >
        <Cross className="w-20 h-20 text-[#62b3d1]" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Badge avec effet de lumière divine */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-6 relative"
          >
            {/* Halo lumineux */}
            <motion.div
              className="absolute inset-0 bg-[#2596be]/20 blur-2xl rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <span className="relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-white via-[#f8fbfd] to-white border-2 border-[#2596be]/30 rounded-full text-[#2596be] shadow-xl">
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative"
              >
                <motion.div
                  className="absolute inset-0 bg-[#2596be]/30 blur-md rounded-full"
                  animate={{
                    scale: [1, 1.5, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                />
                <BookOpen className="w-5 h-5 relative" />
              </motion.div>
              <span className="flex items-center gap-2">
                Parole du Jour
                <Cross className="w-4 h-4" />
              </span>
              <Sparkles className="w-4 h-4" />
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-4xl lg:text-6xl mb-6 leading-tight"
          >
            <span className="text-gray-900">Lectures</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2596be] to-[#62b3d1]">
              du Jour
            </span>
          </motion.h2>

          {/* Date */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-3 text-gray-600 text-lg"
          >
            <Calendar className="w-5 h-5 text-[#2596be]" />
            <p className="capitalize">{dateStr}</p>
          </motion.div>
        </motion.div>

        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 className="w-12 h-12 text-[#2596be]" />
            </motion.div>
            <p className="mt-4 text-gray-600">Chargement des lectures...</p>
          </motion.div>
        ) : (
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15
                  }
                }
              }}
            >
              {readings.map((reading, index) => {
                const Icon = readingIcons[index % readingIcons.length];
                
                // Si c'est l'évangile et qu'il n'y a que 3 lectures, il prend toute la largeur
                const isFullWidthGospel = readings.length === 3 && index === 2;
                
                return (
                  <motion.div
                    key={index}
                    className={isFullWidthGospel ? "lg:col-span-2" : ""}
                    variants={{
                      hidden: { y: 50, opacity: 0 },
                      visible: {
                        y: 0,
                        opacity: 1,
                        transition: {
                          type: "spring",
                          stiffness: 100,
                          damping: 15
                        }
                      }
                    }}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="h-full"
                    >
                      <Card className="h-full p-4 sm:p-6 lg:p-8 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden group">
                        {/* Decorative gradient bar */}
                        <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#2596be] to-[#62b3d1]" />
                        
                        {/* Hover effect overlay */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-[#2596be]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          initial={false}
                        />

                        {/* Floating decorative element */}
                        <motion.div
                          className="absolute top-4 right-4 w-24 h-24 bg-gradient-to-br from-[#2596be]/10 to-[#62b3d1]/10 rounded-full blur-2xl"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.6, 0.3]
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />

                        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 relative z-10">
                          {/* Icon */}
                          <motion.div
                            className="flex-shrink-0"
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 200 }}
                          >
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-[#2596be] to-[#62b3d1] rounded-2xl flex items-center justify-center shadow-lg">
                              <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                            </div>
                          </motion.div>

                          {/* Content */}
                          <div className="flex-1 min-w-0 w-full">
                            {/* Title */}
                            <motion.h3
                              className="text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#2596be] to-[#62b3d1] mb-2 sm:mb-3"
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.2 }}
                            >
                              {reading.title}
                            </motion.h3>

                            {/* Reference */}
                            <motion.p
                              className="text-base sm:text-lg text-gray-600 mb-4 italic flex items-center gap-2 flex-wrap"
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.3 }}
                            >
                              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-[#2596be] flex-shrink-0" />
                              <span className="break-words">{reading.reference}</span>
                            </motion.p>

                            {/* Text */}
                            <motion.div
                              className="relative"
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.4 }}
                            >
                              <div className="bg-gradient-to-br from-[#e8f4f8]/50 to-white rounded-xl p-4 sm:p-6 border border-[#2596be]/10">
                                <p className="text-gray-700 text-lg sm:text-xl leading-relaxed break-words">
                                  {reading.text}
                                </p>
                              </div>
                            </motion.div>
                          </div>
                        </div>

                        {/* Reading number badge */}
                        <motion.div
                          className="absolute bottom-4 right-4 w-10 h-10 bg-gradient-to-br from-[#2596be]/20 to-[#62b3d1]/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5, type: "spring" }}
                        >
                          <span className="text-[#2596be]">{index + 1}</span>
                        </motion.div>
                      </Card>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
            
            {/* Footer note */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-12 text-center"
            >
              <Card className="inline-block px-6 py-3 bg-gradient-to-r from-gray-50 to-white border border-gray-200 shadow-sm">
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <Book className="w-4 h-4" />
                  <span>Lectures liturgiques du jour - Archidiocèse de Cotonou</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Note : Pour l'intégration API AELF en production, un backend est nécessaire pour contourner les restrictions CORS
                </p>
              </Card>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
