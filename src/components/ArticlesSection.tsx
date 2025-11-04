import { Calendar, User, ArrowRight, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

const featuredArticles = [
  {
    id: 1,
    title: "Message de Mgr l'Archevêque pour la Toussaint 2025",
    excerpt: "Dans son message pastoral, Monseigneur l'Archevêque nous invite à méditer sur la sainteté et notre appel universel à devenir saints.",
    author: "Mgr. Roger HOUNGBÉDJI",
    date: "28 Octobre 2025",
    category: "MESSAGE PASTORAL",
    image: "https://images.unsplash.com/photo-1586272921630-d84179c5452f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmllc3QlMjBwcmVhY2hpbmd8ZW58MXx8fHwxNzYxNjM3MjkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: true
  },
  {
    id: 2,
    title: "Grande collecte pour les œuvres caritatives de l'archidiocèse",
    excerpt: "La communauté diocésaine se mobilise pour venir en aide aux plus démunis à travers une campagne de solidarité.",
    author: "Sœur Marie-Claire",
    date: "27 Octobre 2025",
    category: "SOLIDARITÉ",
    image: "https://images.unsplash.com/photo-1717201611909-0f75ee9b0b1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2h1cmNoJTIwY29uZ3JlZ2F0aW9ufGVufDF8fHx8MTc2MTYzNzI5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: true
  }
];

const latestNews = [
  {
    id: 3,
    title: "Ordination sacerdotale : trois nouveaux prêtres pour notre diocèse",
    excerpt: "Une célébration émouvante marquera l'ordination de trois diacres qui deviendront prêtres.",
    author: "Père Jean-Marie",
    date: "26 Octobre 2025",
    category: "ACTUALITÉS",
    image: "https://images.unsplash.com/photo-1593440961575-90edbf8ec242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRob2xpYyUyMG1hc3MlMjBhbHRhcnxlbnwxfHx8fDE3NjE2MzcyOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 4,
    title: "Formation des catéchistes : session de perfectionnement",
    excerpt: "L'archidiocèse organise une session de formation continue pour tous les catéchistes.",
    author: "Père Thomas",
    date: "25 Octobre 2025",
    category: "FORMATION",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWJsZSUyMHN0dWR5JTIwZ3JvdXB8ZW58MXx8fHwxNzYxNjI4OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 5,
    title: "Pèlerinage marial : préparatifs pour décembre",
    excerpt: "Les inscriptions sont ouvertes pour le grand pèlerinage diocésain au sanctuaire Notre-Dame.",
    author: "Commission des pèlerinages",
    date: "24 Octobre 2025",
    category: "ÉVÉNEMENTS",
    image: "https://images.unsplash.com/photo-1760295336481-1b89d07552d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWxpZ2lvdXMlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NjE2MzcyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 6,
    title: "Chorale diocésaine : répétitions pour Noël",
    excerpt: "La chorale de la cathédrale prépare activement les célébrations de Noël avec de nouveaux chants.",
    author: "Maître de chorale",
    date: "23 Octobre 2025",
    category: "LITURGIE",
    image: "https://images.unsplash.com/photo-1745852737143-a8b275407f2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBjaG9pciUyMHNpbmdpbmd8ZW58MXx8fHwxNzYxNjM3Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 7,
    title: "Synode diocésain : phase de consultation",
    excerpt: "Tous les fidèles sont invités à participer à la consultation dans le cadre du synode diocésain.",
    author: "Secrétariat du synode",
    date: "22 Octobre 2025",
    category: "VIE DIOCÉSAINE",
    image: "https://images.unsplash.com/photo-1619937812556-6c697ff9f61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRoZWRyYWwlMjBjaHVyY2h8ZW58MXx8fHwxNzYxNTc0MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 8,
    title: "Journée mondiale des missions : collecte spéciale",
    excerpt: "L'Église universelle célèbre la journée mondiale des missions avec une quête pour soutenir l'évangélisation.",
    author: "Œuvres Pontificales Missionnaires",
    date: "21 Octobre 2025",
    category: "MISSIONS",
    image: "https://images.unsplash.com/photo-1568966866738-ce693f2dc2f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmF5ZXIlMjBjYW5kbGVzfGVufDF8fHx8MTc2MTU3NDIxMHww&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
};

export function ArticlesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #2596be 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2596be]/10 rounded-full mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <TrendingUp className="w-5 h-5 text-[#2596be]" />
            <span className="text-lg text-[#2596be]">Actualités</span>
          </motion.div>
          <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4">
            Dernières Nouvelles
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-2xl">
            Restez informés de la vie de l'archidiocèse et des événements à venir
          </p>
        </motion.div>

        {/* Featured Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          
          <div className="grid lg:grid-cols-2 gap-6">
            {featuredArticles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <Card className="overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 h-[480px] flex flex-col bg-white">
                  {/* Image Container */}
                  <div className="relative h-56 overflow-hidden bg-gray-100">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-[#2596be] text-white border-0 shadow-lg text-base">
                        {article.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="w-4 h-4" />
                        {article.author}
                      </span>
                    </div>
                    
                    <h3 className="text-3xl text-gray-900 mb-3 line-clamp-1 group-hover:text-[#2596be] transition-colors">
                      {article.title}
                    </h3>
                    
                    <p className="text-xl text-gray-600 line-clamp-2 mb-4 flex-1">
                      {article.excerpt}
                    </p>

                    <motion.button
                      className="flex items-center gap-2 text-lg text-[#2596be] hover:gap-3 transition-all"
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Lire la suite</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Latest News Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <Card className="overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 h-[450px] flex flex-col bg-white">
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden bg-gray-100 flex-shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    
                    <div className="absolute top-3 left-3">
                      <Badge variant="secondary" className="bg-white/95 text-gray-700 border-0 shadow text-sm">
                        {article.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>

                    <h3 className="text-2xl text-gray-900 mb-3 line-clamp-1 group-hover:text-[#2596be] transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-lg text-gray-600 line-clamp-2 mb-5">
                      {article.excerpt}
                    </p>

                    <motion.button
                      className="flex items-center gap-2 text-lg text-[#2596be] hover:gap-3 transition-all"
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Lire plus</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <motion.button
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2596be] text-white rounded-lg hover:bg-[#1e7a9e] transition-colors shadow-lg shadow-[#2596be]/20 text-lg"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Voir toutes les actualités</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
