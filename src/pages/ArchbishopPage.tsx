import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Calendar, Heart, Award, BookOpen, Church, Shield, FileText, Users, Mail, Crown, History } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';

export function ArchbishopPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#f8fbfd] to-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#2596be] to-[#1e7a9e] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl mb-6">
              Son Excellence Mgr. Roger HOUNGBÉDJI
            </h1>
            <p className="text-2xl md:text-3xl opacity-90">
              Archevêque de Cotonou
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="biographie" className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-12">
              <TabsTrigger value="biographie">Biographie</TabsTrigger>
              <TabsTrigger value="armoiries">Armoiries</TabsTrigger>
              <TabsTrigger value="lettres">Lettres</TabsTrigger>
              <TabsTrigger value="homelies">Homélies</TabsTrigger>
              <TabsTrigger value="discours">Discours</TabsTrigger>
              <TabsTrigger value="visites">Visites</TabsTrigger>
              <TabsTrigger value="emerites">Émérites</TabsTrigger>
              <TabsTrigger value="anciens">Anciens</TabsTrigger>
            </TabsList>

            {/* Biographie Tab */}
            <TabsContent value="biographie">
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1646128441162-6434e10485ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoYmlzaG9wJTIwYmlzaG9wfGVufDF8fHx8MTc2MTU3NDIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Archevêque de Cotonou"
                      className="w-full h-[600px] object-cover"
                    />
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  <Card className="p-8">
                    <h2 className="text-3xl text-[#2596be] mb-6 flex items-center gap-3">
                      <Church className="w-8 h-8" />
                      Parcours Sacerdotal
                    </h2>
                    
                    <div className="space-y-6 text-gray-700 text-lg">
                      <div className="flex items-start gap-4">
                        <Award className="w-6 h-6 text-[#2596be] flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-[#2596be] mb-1">Ordination Sacerdotale</p>
                          <p>29 juin 1985 - Cathédrale Notre-Dame de Cotonou</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <Award className="w-6 h-6 text-[#2596be] flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-[#2596be] mb-1">Ordination Épiscopale</p>
                          <p>15 août 2008 - Nommé Évêque Auxiliaire</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <Award className="w-6 h-6 text-[#2596be] flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-[#2596be] mb-1">Archevêque de Cotonou</p>
                          <p>12 mars 2020 - Installation solennelle</p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8 bg-gradient-to-br from-[#e8f4f8] to-white">
                    <h3 className="text-2xl text-[#2596be] mb-4 flex items-center gap-3">
                      <BookOpen className="w-7 h-7" />
                      Formation
                    </h3>
                    <div className="space-y-3 text-gray-700">
                      <p>• Séminaire Saint-Gall de Ouidah (Bénin)</p>
                      <p>• Université Pontificale Grégorienne (Rome)</p>
                      <p>• Doctorat en Théologie Dogmatique</p>
                      <p>• Spécialisation en Ecclésiologie</p>
                    </div>
                  </Card>

                  <Card className="p-8 border-l-4 border-l-[#2596be]">
                    <h3 className="text-2xl text-[#2596be] mb-4 flex items-center gap-3">
                      <Heart className="w-7 h-7" />
                      Devise Épiscopale
                    </h3>
                    <p className="text-xl text-gray-700 italic">
                      "Caritas Christi urget nos" - L'amour du Christ nous presse
                    </p>
                    <p className="text-gray-600 mt-4">
                      Une devise qui reflète l'engagement pastoral de Monseigneur l'Archevêque au service du peuple de Dieu.
                    </p>
                  </Card>
                </motion.div>
              </div>
            </TabsContent>

            {/* Armoiries et Photos Tab */}
            <TabsContent value="armoiries">
              <Card className="p-8">
                <h2 className="text-3xl text-[#2596be] mb-8 flex items-center gap-3">
                  <Shield className="w-8 h-8" />
                  Armoiries et Photos
                </h2>

                <div className="grid lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-[#e8f4f8] to-white p-8 rounded-lg">
                      <h3 className="text-2xl text-[#2596be] mb-4">Armoiries Épiscopales</h3>
                      <div className="bg-white p-6 rounded-lg shadow-inner">
                        <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                          <Shield className="w-32 h-32 text-[#2596be]" />
                        </div>
                      </div>
                      <p className="text-gray-600 mt-4">
                        Les armoiries épiscopales de Son Excellence Mgr. Roger HOUNGBÉDJI symbolisent son ministère pastoral.
                      </p>
                    </div>

                    <Card className="p-6">
                      <h3 className="text-xl text-[#2596be] mb-4">Signification des symboles</h3>
                      <div className="space-y-3 text-gray-700">
                        <p>• La croix : le Christ au centre de tout</p>
                        <p>• Le livre : la Parole de Dieu</p>
                        <p>• Les couleurs : l'espérance et la charité</p>
                      </div>
                    </Card>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-2xl text-[#2596be] mb-4">Galerie Photos</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map((i) => (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.05 }}
                          className="cursor-pointer"
                        >
                          <Card className="overflow-hidden">
                            <ImageWithFallback
                              src={`https://images.unsplash.com/photo-${1646128441162 + i}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400`}
                              alt={`Photo ${i}`}
                              className="w-full h-48 object-cover"
                            />
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Lettres Pastorales Tab */}
            <TabsContent value="lettres">
              <Card className="p-8">
                <h2 className="text-3xl text-[#2596be] mb-8 flex items-center gap-3">
                  <FileText className="w-8 h-8" />
                  Lettres Pastorales
                </h2>

                <div className="space-y-6">
                  {[
                    { year: "2025", title: "Lettre pour l'année de la Charité", date: "1er janvier 2025" },
                    { year: "2024", title: "Lettre de Noël 2024", date: "25 décembre 2024" },
                    { year: "2024", title: "Lettre pour le Carême 2024", date: "14 février 2024" },
                    { year: "2023", title: "Lettre pastorale sur la famille", date: "15 août 2023" }
                  ].map((letter, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="border-l-4 border-[#2596be] pl-6 py-4 hover:bg-gray-50 transition-colors rounded-r-lg"
                    >
                      <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                        <Calendar className="w-4 h-4" />
                        <span>{letter.date}</span>
                      </div>
                      <h3 className="text-xl text-gray-900 mb-2">{letter.title}</h3>
                      <p className="text-gray-600 mb-4">
                        Dans cette lettre pastorale, Monseigneur l'Archevêque nous invite à approfondir notre foi...
                      </p>
                      <Button variant="outline" className="text-[#2596be] border-[#2596be]">
                        Télécharger (PDF)
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Homélies et Catéchèses Tab */}
            <TabsContent value="homelies">
              <Card className="p-8">
                <h2 className="text-3xl text-[#2596be] mb-8 flex items-center gap-3">
                  <BookOpen className="w-8 h-8" />
                  Homélies et Catéchèses
                </h2>

                <div className="grid lg:grid-cols-2 gap-8">
                  {[
                    { title: "Homélie de la Toussaint 2025", type: "Homélie", date: "1er novembre 2025" },
                    { title: "Catéchèse sur l'Eucharistie", type: "Catéchèse", date: "15 octobre 2025" },
                    { title: "Homélie de la Pentecôte", type: "Homélie", date: "19 mai 2025" },
                    { title: "Catéchèse sur la prière", type: "Catéchèse", date: "10 avril 2025" }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Card className="p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-3 py-1 bg-[#e8f4f8] text-[#2596be] rounded-full text-sm">
                            {item.type}
                          </span>
                          <span className="text-sm text-gray-500">{item.date}</span>
                        </div>
                        <h3 className="text-xl text-gray-900 mb-3">{item.title}</h3>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-[#2596be] border-[#2596be]">
                            Lire
                          </Button>
                          <Button size="sm" variant="outline" className="text-[#2596be] border-[#2596be]">
                            Audio
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Discours et Autres Tab */}
            <TabsContent value="discours">
              <Card className="p-8">
                <h2 className="text-3xl text-[#2596be] mb-8 flex items-center gap-3">
                  <Users className="w-8 h-8" />
                  Discours et Autres
                </h2>

                <div className="space-y-6">
                  {[
                    { title: "Discours au Synode diocésain", occasion: "Synode 2025", date: "20 octobre 2025" },
                    { title: "Message de vœux aux prêtres", occasion: "Nouvel An", date: "1er janvier 2025" },
                    { title: "Allocution aux communautés religieuses", occasion: "Journée de la vie consacrée", date: "2 février 2025" }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-6 bg-gray-50 rounded-lg hover:bg-[#e8f4f8] transition-colors"
                    >
                      <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                        <Calendar className="w-4 h-4" />
                        <span>{item.date}</span>
                        <Separator orientation="vertical" className="h-4" />
                        <span>{item.occasion}</span>
                      </div>
                      <h3 className="text-xl text-gray-900 mb-3">{item.title}</h3>
                      <Button variant="outline" className="text-[#2596be] border-[#2596be]">
                        Lire la suite
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Visites Pastorales Tab */}
            <TabsContent value="visites">
              <Card className="p-8">
                <h2 className="text-3xl text-[#2596be] mb-8 flex items-center gap-3">
                  <Church className="w-8 h-8" />
                  Visites Pastorales
                </h2>

                <div className="space-y-8">
                  <div className="bg-gradient-to-r from-[#e8f4f8] to-transparent p-6 rounded-lg">
                    <h3 className="text-xl text-[#2596be] mb-2">Prochaines Visites</h3>
                    <p className="text-gray-600">Calendrier des visites pastorales programmées</p>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-6">
                    {[
                      { paroisse: "Paroisse Saint-Paul", date: "15 novembre 2025", activites: "Confirmation, Visite des malades" },
                      { paroisse: "Paroisse Sainte-Marie", date: "22 novembre 2025", activites: "Messe solennelle, Rencontre avec les jeunes" },
                      { paroisse: "Paroisse Saint-Joseph", date: "6 décembre 2025", activites: "Bénédiction, Visite des familles" },
                      { paroisse: "Paroisse du Sacré-Cœur", date: "13 décembre 2025", activites: "Ordination diaconale, Catéchèse" }
                    ].map((visite, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Card className="p-6 hover:shadow-lg transition-shadow">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="bg-[#2596be] text-white p-3 rounded-lg">
                              <Calendar className="w-6 h-6" />
                            </div>
                            <div>
                              <h3 className="text-lg text-gray-900">{visite.paroisse}</h3>
                              <p className="text-sm text-gray-500">{visite.date}</p>
                            </div>
                          </div>
                          <p className="text-gray-600">{visite.activites}</p>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Archevêques Émérites Tab */}
            <TabsContent value="emerites">
              <Card className="p-8">
                <h2 className="text-3xl text-[#2596be] mb-8 flex items-center gap-3">
                  <Crown className="w-8 h-8" />
                  Archevêques Émérites
                </h2>

                <div className="space-y-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid lg:grid-cols-3 gap-8 items-start"
                  >
                    <div className="lg:col-span-1">
                      <Card className="overflow-hidden">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1646128441162-6434e10485ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
                          alt="Archevêque émérite"
                          className="w-full h-80 object-cover"
                        />
                      </Card>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                      <h3 className="text-2xl text-[#2596be]">Mgr. Antoine GANYÉ</h3>
                      <p className="text-gray-600">Archevêque émérite de Cotonou</p>
                      
                      <div className="space-y-3 text-gray-700">
                        <div className="flex items-start gap-3">
                          <Award className="w-5 h-5 text-[#2596be] flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-[#2596be]">Ordination épiscopale</p>
                            <p>12 juin 1995</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Award className="w-5 h-5 text-[#2596be] flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-[#2596be]">Archevêque de Cotonou</p>
                            <p>2000 - 2020</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Heart className="w-5 h-5 text-[#2596be] flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-[#2596be]">Retraite</p>
                            <p>12 mars 2020</p>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-600 mt-4">
                        Après 20 ans de service dévoué comme Archevêque de Cotonou, Mgr. Antoine GANYÉ continue de servir l'Église 
                        par la prière et le conseil spirituel.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </Card>
            </TabsContent>

            {/* Anciens Archevêques Tab */}
            <TabsContent value="anciens">
              <Card className="p-8">
                <h2 className="text-3xl text-[#2596be] mb-8 flex items-center gap-3">
                  <History className="w-8 h-8" />
                  Anciens Archevêques
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      nom: "Mgr. Christophe ADIMOU",
                      periode: "1975 - 2000",
                      note: "Premier archevêque béninois de Cotonou"
                    },
                    {
                      nom: "Mgr. Louis PARISOT",
                      periode: "1955 - 1975",
                      note: "Période de croissance de l'archidiocèse"
                    },
                    {
                      nom: "Mgr. Émile STEINMETZ",
                      periode: "1945 - 1955",
                      note: "Fondateur de nombreuses paroisses"
                    }
                  ].map((archeveque, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="border-l-4 border-[#2596be] pl-6 py-4"
                    >
                      <h3 className="text-2xl text-gray-900 mb-2">{archeveque.nom}</h3>
                      <p className="text-[#2596be] mb-2">{archeveque.periode}</p>
                      <p className="text-gray-600">{archeveque.note}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 p-6 bg-gradient-to-r from-[#e8f4f8] to-transparent rounded-lg">
                  <h3 className="text-xl text-[#2596be] mb-3">Histoire de l'Archidiocèse</h3>
                  <p className="text-gray-700">
                    L'Archidiocèse de Cotonou a été érigé en 1955. Depuis lors, plusieurs archevêques ont guidé le peuple de Dieu 
                    avec dévouement et sagesse, contribuant au développement spirituel et matériel de l'Église au Bénin.
                  </p>
                </div>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-16"
            id="contact"
          >
            <Card className="p-8 bg-gradient-to-br from-[#2596be] to-[#1e7a9e] text-white">
              <div className="text-center max-w-2xl mx-auto">
                <Mail className="w-16 h-16 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl mb-4">Écrire à l'Archevêque</h2>
                <p className="text-lg opacity-90 mb-8">
                  Vous pouvez adresser vos messages, questions ou demandes de prière à Monseigneur l'Archevêque
                </p>
                <Button size="lg" className="bg-white text-[#2596be] hover:bg-gray-100">
                  Envoyer un message
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
