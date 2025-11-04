import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Heart, Share2, Eye, MapPin, FileText, Download, ChevronDown, ChevronUp, Bookmark, Shield, Sparkles, Pin, Star, Filter, TrendingUp, Clock, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Avatar } from '../components/ui/avatar';
import { Card } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { mockParishPosts, categoryConfig, type ParishPost } from '../data/mockParishDiscussions';
import { UpcomingEventsCard } from '../components/UpcomingEventsCard';
import { mockUpcomingEvents } from '../data/mockUpcomingEvents';

const reactionConfig = {
  pray: { label: 'Je prie', color: 'text-purple-600', bg: 'bg-purple-50', hoverBg: 'hover:bg-purple-100' },
  amen: { label: 'Amen', color: 'text-amber-600', bg: 'bg-amber-50', hoverBg: 'hover:bg-amber-100' },
  love: { label: 'J\'aime', color: 'text-red-600', bg: 'bg-red-50', hoverBg: 'hover:bg-red-100' }
};

function ParishPostCard({ post }: { post: ParishPost }) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [expanded, setExpanded] = useState(false);

  const category = categoryConfig[post.category];
  const totalReactions = post.reactions.pray + post.reactions.amen + post.reactions.love;
  const shouldTruncate = post.content.length > 400;
  const displayContent = expanded || !shouldTruncate ? post.content : post.content.slice(0, 400) + '...';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
    >
      <Card className={`overflow-hidden mb-6 sm:mb-8 hover:shadow-2xl transition-all duration-500 border-l-4 ${
        post.category === 'urgent' ? 'border-red-500 shadow-red-100' :
        post.category === 'event' ? 'border-purple-500 shadow-purple-100' :
        post.category === 'prayer' ? 'border-pink-500 shadow-pink-100' :
        'border-blue-500 shadow-blue-100'
      }`}>
        {/* En-tête Premium */}
        <div className="bg-gradient-to-r from-gray-50 to-white p-4 sm:p-6 border-b">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
            <div className="flex items-start gap-3 sm:gap-4 flex-1">
              {/* Logo de la paroisse */}
              <div className="relative flex-shrink-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden ring-4 ring-white shadow-lg">
                  <ImageWithFallback
                    src={post.author.logo}
                    alt={post.author.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {post.author.verified && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                    <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg sm:text-xl text-gray-900 truncate">{post.author.name}</h3>
                  {post.featured && (
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500 flex-shrink-0" />
                  )}
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-sm sm:text-base text-gray-500">
                  {post.author.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{post.author.location}</span>
                    </div>
                  )}
                  <span className="hidden sm:inline">•</span>
                  <span className="whitespace-nowrap">{post.timestamp}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <Badge 
                    className={`
                      ${category.color === 'red' ? 'bg-red-100 text-red-700 border-red-200' : ''}
                      ${category.color === 'blue' ? 'bg-blue-100 text-blue-700 border-blue-200' : ''}
                      ${category.color === 'purple' ? 'bg-purple-100 text-purple-700 border-purple-200' : ''}
                      ${category.color === 'pink' ? 'bg-pink-100 text-pink-700 border-pink-200' : ''}
                      ${category.color === 'green' ? 'bg-green-100 text-green-700 border-green-200' : ''}
                      ${category.color === 'amber' ? 'bg-amber-100 text-amber-700 border-amber-200' : ''}
                      border text-sm px-3 py-1
                    `}
                    variant="outline"
                  >
                    {category.icon} {category.label}
                  </Badge>

                  {post.pinned && (
                    <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200 border text-sm px-3 py-1" variant="outline">
                      <Pin className="w-4 h-4 mr-1" />
                      Épinglé
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <Button variant="ghost" size="sm" className="text-gray-400 self-start sm:self-auto">
              <Bookmark className="w-5 h-5" />
            </Button>
          </div>

          {/* Titre du post */}
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-0 leading-tight">
            {post.title}
          </h2>
        </div>

        {/* Contenu */}
        <div className="px-4 sm:px-6 pt-3 pb-6">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 whitespace-pre-wrap leading-relaxed">
              {displayContent}
            </p>
          </div>

          {shouldTruncate && (
            <Button
              variant="link"
              className="mt-2 text-[#2596be] hover:text-[#1e7a9d] p-0 h-auto text-base"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? (
                <>
                  Voir moins <ChevronUp className="w-5 h-5 ml-1" />
                </>
              ) : (
                <>
                  Voir plus <ChevronDown className="w-5 h-5 ml-1" />
                </>
              )}
            </Button>
          )}

          {/* Image */}
          {post.image && (
            <div className="mt-4 sm:mt-6 rounded-lg sm:rounded-xl overflow-hidden shadow-lg bg-gray-100">
              <ImageWithFallback
                src={post.image}
                alt={post.title}
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
          )}

          {/* Pièces jointes */}
          {post.attachments && post.attachments.length > 0 && (
            <div className="mt-4 space-y-2">
              {post.attachments.map((attachment, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <FileText className="w-6 h-6 text-blue-600" />
                  <span className="flex-1 text-base font-medium text-gray-700">
                    {attachment.name}
                  </span>
                  <Button variant="ghost" size="sm">
                    <Download className="w-5 h-5" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Statistiques */}
        <div className="px-4 sm:px-6 py-3 bg-gray-50 border-y">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-base">
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Réactions */}
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {post.reactions.pray > 0 && (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-purple-500 flex items-center justify-center border-2 border-white">
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                  )}
                  {post.reactions.amen > 0 && (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-500 flex items-center justify-center border-2 border-white">
                      <span className="text-white text-sm">🙏</span>
                    </div>
                  )}
                  {post.reactions.love > 0 && (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-red-500 flex items-center justify-center border-2 border-white">
                      <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" />
                    </div>
                  )}
                </div>
                <span className="font-semibold text-gray-700 text-lg">{totalReactions}</span>
              </div>

              {/* Vues */}
              <div className="flex items-center gap-1.5 text-gray-500">
                <Eye className="w-5 h-5" />
                <span className="whitespace-nowrap">{post.views.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 text-gray-500 text-sm sm:text-base">
              <button
                onClick={() => setShowComments(!showComments)}
                className="hover:text-blue-600 transition-colors font-medium whitespace-nowrap"
              >
                {post.comments.length} commentaire{post.comments.length !== 1 ? 's' : ''}
              </button>
              <span className="whitespace-nowrap">{post.shares} partage{post.shares !== 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="px-4 sm:px-6 py-3 bg-white">
          <div className="grid grid-cols-3 gap-1 sm:gap-2">
            {/* Bouton Je prie */}
            <Button
              variant="ghost"
              size="sm"
              className={`gap-1 sm:gap-2 ${reactionConfig.pray.hoverBg} hover:${reactionConfig.pray.color} transition-all text-sm sm:text-base`}
            >
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">Je prie</span>
              {post.reactions.pray > 0 && (
                <span className={`text-sm ${reactionConfig.pray.color} font-semibold`}>
                  {post.reactions.pray}
                </span>
              )}
            </Button>

            {/* Bouton Amen */}
            <Button
              variant="ghost"
              size="sm"
              className={`gap-1 sm:gap-2 ${reactionConfig.amen.hoverBg} hover:${reactionConfig.amen.color} transition-all text-sm sm:text-base`}
            >
              <span className="text-lg sm:text-xl">🙏</span>
              <span className="hidden sm:inline">Amen</span>
              {post.reactions.amen > 0 && (
                <span className={`text-sm ${reactionConfig.amen.color} font-semibold`}>
                  {post.reactions.amen}
                </span>
              )}
            </Button>

            {/* Bouton J'aime */}
            <Button
              variant="ghost"
              size="sm"
              className={`gap-1 sm:gap-2 ${reactionConfig.love.hoverBg} hover:${reactionConfig.love.color} transition-all text-sm sm:text-base`}
            >
              <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">J'aime</span>
              {post.reactions.love > 0 && (
                <span className={`text-sm ${reactionConfig.love.color} font-semibold`}>
                  {post.reactions.love}
                </span>
              )}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-1 sm:gap-2 mt-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-1 sm:gap-2 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-all text-sm sm:text-base"
              onClick={() => setShowComments(!showComments)}
            >
              <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden xs:inline">Commenter</span>
              <span className="xs:hidden">💬</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="gap-1 sm:gap-2 hover:bg-purple-50 hover:text-purple-600 hover:border-purple-300 transition-all text-sm sm:text-base"
            >
              <Share2 className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden xs:inline">Partager</span>
              <span className="xs:hidden">🔗</span>
            </Button>
          </div>
        </div>

        {/* Section commentaires */}
        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t bg-gray-50"
            >
              <div className="p-4 sm:p-6">
                {/* Formulaire de commentaire */}
                <div className="flex gap-2 sm:gap-3 mb-6">
                  <Avatar className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-white shadow flex-shrink-0">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
                      alt="Vous"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <Textarea
                      placeholder="Partagez votre réflexion..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="min-h-[80px] resize-none bg-white text-base sm:text-lg"
                    />
                    <div className="flex justify-end mt-2">
                      <Button size="sm" className="bg-[#2596be] hover:bg-[#1e7a9d] text-sm sm:text-base">
                        Publier
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Liste des commentaires */}
                {post.comments.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-700 mb-3 text-base sm:text-lg">
                      Commentaires ({post.comments.length})
                    </h4>
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-2 sm:gap-3 bg-white p-3 sm:p-4 rounded-lg shadow-sm">
                        <Avatar className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-gray-100 flex-shrink-0">
                          <ImageWithFallback
                            src={comment.author.avatar}
                            alt={comment.author.name}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                              <h5 className="font-semibold text-sm sm:text-base text-gray-900 truncate">
                                {comment.author.name}
                              </h5>
                              {comment.author.isParishioner && (
                                <Badge className="bg-blue-50 text-blue-600 text-sm border-blue-200 flex-shrink-0" variant="outline">
                                  Paroissien
                                </Badge>
                              )}
                            </div>
                            <span className="text-sm text-gray-400 whitespace-nowrap">{comment.timestamp}</span>
                          </div>
                          <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-2">
                            {comment.content}
                          </p>
                          <div className="flex items-center gap-2 sm:gap-3 text-sm">
                            <button className="text-gray-500 hover:text-blue-600 font-medium transition-colors whitespace-nowrap">
                              J'aime {comment.reactions > 0 && `(${comment.reactions})`}
                            </button>
                            <button className="text-gray-500 hover:text-blue-600 font-medium transition-colors">
                              Répondre
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

export default function DiscussionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'reactions'>('recent');
  const [displayedPosts, setDisplayedPosts] = useState(5);

  const filteredPosts = selectedCategory === 'all' 
    ? mockParishPosts 
    : mockParishPosts.filter(post => post.category === selectedCategory);

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'popular') {
      return b.views - a.views;
    } else if (sortBy === 'reactions') {
      const aTotal = a.reactions.pray + a.reactions.amen + a.reactions.love;
      const bTotal = b.reactions.pray + b.reactions.amen + b.reactions.love;
      return bTotal - aTotal;
    }
    return 0; // recent (default order)
  });

  const handleLoadMore = () => {
    setDisplayedPosts(prev => Math.min(prev + 5, sortedPosts.length));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section Premium */}
      <div className="relative bg-gradient-to-br from-[#2596be] via-[#1e7a9d] to-[#175c7a] text-white py-12 sm:py-16 md:py-20 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="text-center"
          >
            <div className="inline-block mb-4 sm:mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto">
                <MessageSquare className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-6 font-bold px-4">
              Actualités Paroissiales
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-4">
              Restez informés des annonces officielles de l'Archidiocèse et de toutes les paroisses de Cotonou
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6" />
                <span>Publications officielles</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                <span>Communauté active</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Filtres et tri */}
        <Card className="p-4 sm:p-6 mb-6 sm:mb-8 shadow-lg">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            {/* Catégories */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Filter className="w-5 h-5 text-gray-500" />
                <span className="text-sm sm:text-base font-semibold text-gray-700">Filtrer par catégorie :</span>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                <Button
                  variant={selectedCategory === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory('all')}
                  className={`text-sm sm:text-base ${selectedCategory === 'all' ? 'bg-[#2596be] hover:bg-[#1e7a9d]' : ''}`}
                >
                  Tout voir
                </Button>
                {Object.entries(categoryConfig).map(([key, config]) => (
                  <Button
                    key={key}
                    variant={selectedCategory === key ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(key)}
                    className={`text-sm sm:text-base ${selectedCategory === key ? `bg-${config.color}-600 hover:bg-${config.color}-700` : ''}`}
                  >
                    <span className="hidden xs:inline">{config.icon} {config.label}</span>
                    <span className="xs:hidden">{config.icon}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Tri */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-gray-500" />
                <span className="text-sm sm:text-base font-semibold text-gray-700">Trier par :</span>
              </div>
              <div className="flex gap-1.5 sm:gap-2">
                <Button
                  variant={sortBy === 'recent' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('recent')}
                  className={`text-sm sm:text-base ${sortBy === 'recent' ? 'bg-[#2596be] hover:bg-[#1e7a9d]' : ''}`}
                >
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-1" />
                  <span className="hidden sm:inline">Récents</span>
                </Button>
                <Button
                  variant={sortBy === 'popular' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('popular')}
                  className={`text-sm sm:text-base ${sortBy === 'popular' ? 'bg-[#2596be] hover:bg-[#1e7a9d]' : ''}`}
                >
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-1" />
                  <span className="hidden sm:inline">Populaires</span>
                </Button>
                <Button
                  variant={sortBy === 'reactions' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('reactions')}
                  className={`text-sm sm:text-base ${sortBy === 'reactions' ? 'bg-[#2596be] hover:bg-[#1e7a9d]' : ''}`}
                >
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-1" />
                  <span className="hidden sm:inline">+ Réactions</span>
                </Button>
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm sm:text-base text-gray-600">
            <span className="font-medium">
              {filteredPosts.length} publication{filteredPosts.length !== 1 ? 's' : ''}
            </span>
            <span className="text-gray-500">
              Mises à jour en temps réel
            </span>
          </div>
        </Card>

        {/* Événements à venir */}
        <div className="mb-8">
          <UpcomingEventsCard events={mockUpcomingEvents} />
        </div>

        {/* Liste des posts */}
        <div>
          {sortedPosts.slice(0, displayedPosts).map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ParishPostCard post={post} />
            </motion.div>
          ))}
        </div>

        {/* Bouton charger plus */}
        {displayedPosts < sortedPosts.length && (
          <div className="text-center mt-8 sm:mt-12">
            <Button 
              variant="outline"
              size="lg"
              className="border-2 border-[#2596be] text-[#2596be] hover:bg-[#2596be] hover:text-white transition-all shadow-lg hover:shadow-xl text-base sm:text-lg px-6 sm:px-8 py-4"
              onClick={handleLoadMore}
            >
              <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
              <span className="hidden sm:inline">Charger plus d'actualités ({sortedPosts.length - displayedPosts} restantes)</span>
              <span className="sm:hidden">Charger plus ({sortedPosts.length - displayedPosts})</span>
            </Button>
          </div>
        )}

        {/* Message de fin */}
        {displayedPosts >= sortedPosts.length && sortedPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-12 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl"
          >
            <Sparkles className="w-14 h-14 text-[#2596be] mx-auto mb-4" />
            <p className="text-xl font-semibold text-gray-700 mb-2">
              Vous êtes à jour ! 📢
            </p>
            <p className="text-base text-gray-500">
              Vous avez consulté toutes les publications récentes.
            </p>
            <p className="text-base text-gray-400 mt-2">
              Revenez bientôt pour découvrir les nouvelles actualités ! 🙏
            </p>
          </motion.div>
        )}

        {/* Message si aucun résultat */}
        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500 mb-2">
              Aucune publication dans cette catégorie
            </p>
            <Button
              variant="link"
              className="text-[#2596be]"
              onClick={() => setSelectedCategory('all')}
            >
              Voir toutes les publications
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
