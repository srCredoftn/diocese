import { Play, Clock, Eye, Volume2, Pause } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const videos = [
  {
    id: 1,
    title: "Homélie du dimanche - L'amour du prochain",
    duration: "18:45",
    views: "2.3k",
    date: "27 Oct 2025",
    category: "HOMÉLIES",
    thumbnail: "https://images.unsplash.com/photo-1586272921630-d84179c5452f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmllc3QlMjBwcmVhY2hpbmd8ZW58MXx8fHwxNzYxNjM3MjkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: true
  },
  {
    id: 2,
    title: "Méditation quotidienne - La miséricorde divine",
    duration: "12:30",
    views: "1.8k",
    date: "26 Oct 2025",
    category: "MÉDITATIONS",
    thumbnail: "https://images.unsplash.com/photo-1568966866738-ce693f2dc2f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmF5ZXIlMjBjYW5kbGVzfGVufDF8fHx8MTc2MTU3NDIxMHww&ixlib=rb-4.1.0&q=80&w=1080",
    featured: true
  },
  {
    id: 3,
    title: "Enseignement - Le sacrement de réconciliation",
    duration: "25:15",
    views: "3.1k",
    date: "25 Oct 2025",
    category: "ENSEIGNEMENTS",
    thumbnail: "https://images.unsplash.com/photo-1593440961575-90edbf8ec242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRob2xpYyUyMG1hc3MlMjBhbHRhcnxlbnwxfHx8fDE3NjE2MzcyOTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    title: "Chapelet médité avec Mgr l'Archevêque",
    duration: "32:00",
    views: "4.5k",
    date: "24 Oct 2025",
    category: "PRIÈRES",
    thumbnail: "https://images.unsplash.com/photo-1717201611909-0f75ee9b0b1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2h1cmNoJTIwY29uZ3JlZ2F0aW9ufGVufDF8fHx8MTc2MTYzNzI5Mnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 5,
    title: "Conférence - La famille chrétienne aujourd'hui",
    duration: "45:20",
    views: "2.7k",
    date: "23 Oct 2025",
    category: "CONFÉRENCES",
    thumbnail: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWJsZSUyMHN0dWR5JTIwZ3JvdXB8ZW58MXx8fHwxNzYxNjI4OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 6,
    title: "Témoignage - Ma conversion à la foi",
    duration: "15:40",
    views: "1.5k",
    date: "22 Oct 2025",
    category: "TÉMOIGNAGES",
    thumbnail: "https://images.unsplash.com/photo-1760295336481-1b89d07552d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWxpZ2lvdXMlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NjE2MzcyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const itemVariants = {
  hidden: { y: 50, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

export function MeditationsSection() {
  const featuredVideos = videos.filter(v => v.featured);
  const regularVideos = videos.filter(v => !v.featured);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Animated Background Gradient Orbs */}
      <motion.div
        className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-[#2596be]/20 to-[#62b3d1]/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-[#1e7a9e]/20 to-[#2596be]/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              className="h-1 bg-gradient-to-r from-[#2596be] via-[#62b3d1] to-[#2596be]"
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            />
            <h2 className="text-2xl text-gray-900 flex items-center gap-2">
              VIDÉOS & MÉDITATIONS
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Volume2 className="w-5 h-5 text-[#2596be]" />
              </motion.div>
            </h2>
          </div>
        </motion.div>

        {/* Featured Videos */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 mb-8"
        >
          {featuredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              variants={itemVariants}
              whileHover={{ y: -12, scale: 1.02 }}
              onHoverStart={() => setHoveredId(video.id)}
              onHoverEnd={() => setHoveredId(null)}
              transition={{ type: "spring", stiffness: 300 }}
              className="h-full"
            >
              <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 relative rounded-sm h-[320px] flex flex-col">
                {/* Glassmorphism overlay on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredId === video.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ pointerEvents: "none" }}
                />

                <div className="relative h-full overflow-hidden flex-1">
                  <motion.div
                    animate={{
                      scale: hoveredId === video.id ? 1.15 : 1,
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  
                  {/* Dark Overlay with gradient animation */}
                  <motion.div
                    className="absolute inset-0"
                    initial={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.3))" }}
                    whileHover={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4))" }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Play Button with advanced animation */}
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setPlayingId(playingId === video.id ? null : video.id)}
                    >
                      {/* Pulsing rings */}
                      <motion.div
                        className="absolute inset-0 rounded-full bg-[#2596be]/30"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut"
                        }}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-full bg-[#2596be]/30"
                        animate={{
                          scale: [1, 1.8, 1],
                          opacity: [0.3, 0, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                          delay: 0.5
                        }}
                      />
                      
                      {/* Main button */}
                      <motion.div
                        className="w-20 h-20 rounded-full bg-[#2596be] flex items-center justify-center shadow-2xl cursor-pointer relative"
                        whileHover={{
                          boxShadow: "0 0 30px rgba(37, 150, 190, 0.6)",
                        }}
                      >
                        <AnimatePresence mode="wait">
                          {playingId === video.id ? (
                            <motion.div
                              key="pause"
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 180 }}
                              transition={{ type: "spring", stiffness: 200 }}
                            >
                              <Pause className="w-10 h-10 text-white" fill="white" />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="play"
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 180 }}
                              transition={{ type: "spring", stiffness: 200 }}
                            >
                              <Play className="w-10 h-10 text-white ml-1" fill="white" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <motion.div
                      initial={{ x: -100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
                    >
                      <Badge className="bg-[#2596be] hover:bg-[#1e7a9e] backdrop-blur-md bg-opacity-90 text-base">
                        {video.category}
                      </Badge>
                    </motion.div>
                  </div>

                  {/* Duration & Views with animation */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
                    <motion.div
                      className="bg-black/80 text-white text-sm px-3 py-1.5 rounded flex items-center gap-1.5 backdrop-blur-sm"
                      initial={{ x: 100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Clock className="w-4 h-4" />
                      {video.duration}
                    </motion.div>
                    <motion.div
                      className="bg-black/80 text-white text-sm px-3 py-1.5 rounded flex items-center gap-1.5 backdrop-blur-sm"
                      initial={{ x: 100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Eye className="w-4 h-4" />
                      {video.views}
                    </motion.div>
                  </div>

                  {/* Title */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-6 text-white z-20"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <motion.p
                      className="text-base text-gray-200 mb-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      {video.date}
                    </motion.p>
                    <motion.h3
                      className="text-2xl line-clamp-2"
                      whileHover={{ x: 5, color: "#62b3d1" }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {video.title}
                    </motion.h3>
                  </motion.div>

                  {/* Progress bar simulation */}
                  <AnimatePresence>
                    {playingId === video.id && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2596be] to-[#62b3d1] z-30"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{ duration: 3, ease: "linear" }}
                        style={{ transformOrigin: "left" }}
                      />
                    )}
                  </AnimatePresence>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Regular Videos Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {regularVideos.map((video, index) => (
            <motion.div
              key={video.id}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.03 }}
              onHoverStart={() => setHoveredId(video.id)}
              onHoverEnd={() => setHoveredId(null)}
              transition={{ type: "spring", stiffness: 300 }}
              className="h-full"
            >
              <Card className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-500 relative rounded-sm h-[340px] flex flex-col">
                {/* Animated border gradient */}
                <motion.div
                  className="absolute inset-0 p-[2px] rounded-lg"
                  style={{
                    background: hoveredId === video.id
                      ? "linear-gradient(45deg, #2596be, #62b3d1, #2596be)"
                      : "transparent",
                  }}
                  animate={{
                    backgroundPosition: hoveredId === video.id ? ["0% 50%", "100% 50%", "0% 50%"] : "0% 50%",
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <div className="w-full h-full bg-white rounded-sm" />
                </motion.div>

                <div className="relative h-44 overflow-hidden rounded-t-sm flex-shrink-0">
                  <motion.div
                    animate={{
                      scale: hoveredId === video.id ? 1.2 : 1,
                      rotate: hoveredId === video.id ? 2 : 0,
                    }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  
                  <motion.div
                    className="absolute inset-0 bg-black/30"
                    whileHover={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Play Button */}
                  <AnimatePresence>
                    {hoveredId === video.id && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <motion.div
                          className="w-14 h-14 rounded-full bg-[#2596be] flex items-center justify-center shadow-2xl cursor-pointer"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Duration */}
                  <motion.div
                    className="absolute bottom-2 right-2 bg-black/80 text-white text-sm px-3 py-1.5 rounded backdrop-blur-sm"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {video.duration}
                  </motion.div>
                </div>

                <div className="p-4 space-y-2 relative z-10 flex flex-col flex-1">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Badge variant="secondary" className="text-sm">
                      {video.category}
                    </Badge>
                  </motion.div>
                  
                  <motion.h3
                    className="text-lg text-gray-900 line-clamp-2 flex-1"
                    whileHover={{ color: "#2596be" }}
                    transition={{ duration: 0.2 }}
                  >
                    {video.title}
                  </motion.h3>

                  <div className="flex items-center justify-between text-base text-gray-500 mt-auto">
                    <span>{video.date}</span>
                    <motion.span
                      className="flex items-center gap-1.5"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Eye className="w-4 h-4" />
                      {video.views}
                    </motion.span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2596be] text-white rounded-md relative overflow-hidden group text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#1e7a9e] via-[#2596be] to-[#62b3d1]"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ backgroundSize: "200% 100%" }}
            />
            <span className="relative z-10">Voir toutes les vidéos</span>
            <Play className="w-5 h-5 relative z-10 group-hover:scale-110 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
