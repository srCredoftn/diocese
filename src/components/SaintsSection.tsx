import { useEffect, useState } from 'react';
import { Star, Book, Calendar, Sparkles, Crown, Heart } from 'lucide-react';
import { Card } from './ui/card';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Saint {
  name: string;
  description: string;
  date: string;
  virtue?: string;
  patronOf?: string;
}

const upcomingSaints = [
  { 
    name: "Sainte Thérèse de Lisieux", 
    date: "1 octobre", 
    image: "https://images.unsplash.com/photo-1754141866268-56288af92d10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMHRoZXJlc2UlMjBsaXNpZXV4fGVufDF8fHx8MTc2MTk5NjAwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-pink-500 to-rose-500",
    virtue: "Petite Voie"
  },
  { 
    name: "Saint François d'Assise", 
    date: "4 octobre", 
    image: "https://images.unsplash.com/photo-1703614458863-39f175748d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMGZyYW5jaXMlMjBhc3Npc2l8ZW58MXx8fHwxNzYxOTk2MDAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-green-500 to-emerald-500",
    virtue: "Pauvreté"
  },
  { 
    name: "Sainte Jeanne d'Arc", 
    date: "30 mai", 
    image: "https://images.unsplash.com/photo-1761455615006-d7ab44823c61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqb2FuJTIwYXJjJTIwc2FpbnR8ZW58MXx8fHwxNzYxOTk2MDAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-blue-500 to-indigo-500",
    virtue: "Courage"
  },
  { 
    name: "Saint Joseph", 
    date: "19 mars", 
    image: "https://images.unsplash.com/photo-1578348398360-66ce64ba7b68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMGpvc2VwaHxlbnwxfHx8fDE3NjE5OTYwMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-amber-500 to-orange-500",
    virtue: "Silence"
  }
];

export function SaintsSection() {
  const [todaySaint, setTodaySaint] = useState<Saint | null>(null);

  useEffect(() => {
    // In a real app, this would fetch from an API
    // For now, we'll use mock data based on today's date
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    // Sample saints data
    const saintsData: { [key: string]: Saint } = {
      '10-27': {
        name: "Saint Simon et Saint Jude",
        description: "Apôtres du Christ, ils ont prêché l'Évangile avec zèle et ont témoigné de leur foi jusqu'au martyre. Ils sont souvent invoqués ensemble car leur fête est célébrée le même jour.",
        date: "27 octobre",
        virtue: "Fidélité",
        patronOf: "Causes désespérées"
      },
      '10-28': {
        name: "Saint Simon et Saint Jude",
        description: "Apôtres du Christ, ils ont prêché l'Évangile avec zèle et ont témoigné de leur foi jusqu'au martyre.",
        date: "28 octobre",
        virtue: "Témoignage",
        patronOf: "Missionnaires"
      },
      'default': {
        name: "Saint du Jour",
        description: "Découvrez chaque jour la vie d'un saint ou d'une sainte de l'Église catholique pour vous inspirer dans votre cheminement spirituel.",
        date: today.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }),
        virtue: "Foi",
        patronOf: "Tous les chrétiens"
      }
    };

    const key = `${month}-${day}`;
    setTodaySaint(saintsData[key] || saintsData['default']);
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute top-1/3 left-1/3 w-96 h-96 bg-[#2596be] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-[#62b3d1] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 30, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/20 rounded-full text-yellow-700 text-lg">
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Crown className="w-6 h-6" />
                </motion.div>
                Saints du Jour
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-4xl lg:text-6xl mb-4 leading-tight"
            >
              <span className="text-gray-900">Qui fêtons-nous</span>{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2596be] to-[#62b3d1]">
                aujourd'hui ?
              </span>
            </motion.h2>
          </motion.div>

          {/* Main Saint Card */}
          {todaySaint && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="overflow-hidden shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50">
                  {/* Header with gradient */}
                  <div className="relative bg-gradient-to-r from-[#2596be] via-[#62b3d1] to-[#2596be] p-10 lg:p-12 text-white overflow-hidden">
                    {/* Animated background pattern */}
                    <motion.div
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: "radial-gradient(circle, white 2px, transparent 2px)",
                        backgroundSize: "30px 30px"
                      }}
                      animate={{
                        backgroundPosition: ["0px 0px", "30px 30px"]
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />

                    {/* Floating orbs */}
                    <motion.div
                      className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start gap-6">
                      {/* Icon */}
                      <motion.div
                        className="w-20 h-20 lg:w-24 lg:h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border-2 border-white/30"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <Star className="w-10 h-10 lg:w-12 lg:h-12" fill="white" />
                      </motion.div>

                      {/* Content */}
                      <div className="flex-1 text-center lg:text-left">
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-lg text-white/90 mb-3">
                          <Calendar className="w-5 h-5" />
                          <span>{todaySaint.date}</span>
                        </div>
                        
                        <h3 className="text-3xl lg:text-5xl mb-2">
                          {todaySaint.name}
                        </h3>
                        
                        {todaySaint.patronOf && (
                          <p className="text-white/80 text-xl">
                            Patron(ne) de : {todaySaint.patronOf}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-8 lg:p-10">
                    <div className="flex flex-col lg:flex-row items-start gap-6">
                      <motion.div
                        className="w-14 h-14 bg-gradient-to-br from-[#2596be] to-[#62b3d1] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                        whileHover={{ rotate: 360 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <Book className="w-7 h-7 text-white" />
                      </motion.div>

                      <div className="flex-1 space-y-6">
                        <motion.p
                          className="text-gray-700 text-xl leading-relaxed"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 }}
                        >
                          {todaySaint.description}
                        </motion.p>
                        
                        {/* Prayer Card */}
                        <motion.div
                          className="bg-gradient-to-br from-[#e8f4f8] via-white to-[#e8f4f8] rounded-2xl p-6 lg:p-8 border border-[#2596be]/10 relative overflow-hidden"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 }}
                        >
                          {/* Decorative elements */}
                          <motion.div
                            className="absolute top-0 right-0 w-32 h-32 bg-[#2596be]/5 rounded-full blur-2xl"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />

                          <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                              <Heart className="w-6 h-6 text-[#2596be]" />
                              <h4 className="text-[#2596be] text-xl">
                                Prière d'intercession
                              </h4>
                            </div>
                            <p className="text-gray-700 italic leading-relaxed text-lg">
                              {todaySaint.name}, vous qui avez servi Dieu avec fidélité,
                              intercédez pour nous auprès du Seigneur.
                              Aidez-nous à suivre votre exemple de foi et de charité.
                              Guidez nos pas sur le chemin de la sainteté.
                              Amen.
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          )}

          {/* Upcoming Saints */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl text-gray-900 flex items-center justify-center gap-2">
                <Sparkles className="w-7 h-7 text-[#2596be]" />
                Saints à venir
              </h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {upcomingSaints.map((saint, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <Card className={`h-full p-6 bg-gradient-to-br ${saint.color} text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer group overflow-hidden relative`}>
                    {/* Background pattern */}
                    <motion.div
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                        backgroundSize: "20px 20px"
                      }}
                      animate={{
                        backgroundPosition: ["0px 0px", "20px 20px"]
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />

                    <div className="relative z-10 text-center">
                      <motion.div
                        className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white/30 shadow-xl"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <ImageWithFallback
                          src={saint.image}
                          alt={saint.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      
                      <h4 className="text-white mb-2 group-hover:scale-105 transition-transform">
                        {saint.name}
                      </h4>
                      
                      <div className="flex items-center justify-center gap-2 text-sm text-white/80">
                        <Calendar className="w-4 h-4" />
                        <p>{saint.date}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
