import { Heart, BookOpen, FileText, Library, Archive, Church } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

const services = [
  {
    icon: Heart,
    title: "Demande de Messe",
    description: "Faites célébrer une messe pour vos intentions personnelles, pour un défunt ou en action de grâce.",
    features: ["Messes quotidiennes", "Messes anniversaires", "Messes d'action de grâce", "Neuvaines"],
    color: "from-red-500 to-rose-600"
  },
  {
    icon: Church,
    title: "Sacrements",
    description: "Demande et préparation aux sacrements : baptême, mariage, confirmation, réconciliation.",
    features: ["Baptême", "Première Communion", "Confirmation", "Mariage", "Onction des malades"],
    color: "from-blue-500 to-indigo-600"
  },
  {
    icon: FileText,
    title: "Certificats",
    description: "Obtenez vos certificats de baptême, mariage et autres documents officiels de l'Église.",
    features: ["Certificat de baptême", "Certificat de mariage", "Extrait d'actes", "Attestations"],
    color: "from-green-500 to-teal-600"
  },
  {
    icon: Library,
    title: "Bibliothèque",
    description: "Accédez à notre collection de livres religieux, revues théologiques et ressources spirituelles.",
    features: ["Ouvrages théologiques", "Revues catholiques", "Livres de prière", "Documentation pastorale"],
    color: "from-purple-500 to-pink-600"
  },
  {
    icon: Archive,
    title: "Archives Diocésaines",
    description: "Consultez les archives historiques et documents patrimoniaux de l'Archidiocèse.",
    features: ["Archives paroissiales", "Documents historiques", "Registres anciens", "Patrimoine diocésain"],
    color: "from-amber-500 to-orange-600"
  },
  {
    icon: BookOpen,
    title: "Formation",
    description: "Participez à nos sessions de formation spirituelle, théologique et catéchétique.",
    features: ["Catéchèse adultes", "Formation biblique", "Parcours Alpha", "Écoles de prière"],
    color: "from-[#2596be] to-[#62b3d1]"
  }
];

export function ServicesPage() {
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
            <Church className="w-20 h-20 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl mb-6">
              Nos Services
            </h1>
            <p className="text-2xl md:text-3xl opacity-90 max-w-3xl mx-auto">
              L'Archidiocèse à votre service pour accompagner votre vie de foi
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full p-8 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                  {/* Background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl text-gray-900 mb-4">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-6">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-gray-700">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Button */}
                    <Button className="w-full bg-[#2596be] hover:bg-[#1e7a9e] text-white">
                      Accéder au service
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-br from-[#e8f4f8] to-white">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl text-[#2596be] mb-6">
              Besoin d'aide ?
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Notre équipe est à votre disposition pour vous accompagner dans vos démarches.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#2596be] hover:bg-[#1e7a9e] text-white">
                Nous contacter
              </Button>
              <Button size="lg" variant="outline" className="border-[#2596be] text-[#2596be] hover:bg-[#2596be] hover:text-white">
                Prendre rendez-vous
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
