import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { MapPin, Phone, Mail, Clock, Church } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

const parishes = [
  {
    name: "Paroisse Cathédrale Notre-Dame",
    address: "Avenue Clozel, Cotonou",
    phone: "+229 21 31 23 45",
    email: "cathedrale@cotonou.bj",
    masses: ["Dimanche: 7h, 9h, 11h, 18h", "Semaine: 6h30, 18h"],
    image: "https://images.unsplash.com/photo-1619937812556-6c697ff9f61c?w=500"
  },
  {
    name: "Paroisse Saint-Paul",
    address: "Akpakpa, Cotonou",
    phone: "+229 21 33 45 67",
    email: "stpaul@cotonou.bj",
    masses: ["Dimanche: 7h, 9h30, 18h", "Semaine: 6h, 18h"],
    image: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=500"
  },
  {
    name: "Paroisse Sainte-Marie",
    address: "Fidjrossè, Cotonou",
    phone: "+229 21 35 67 89",
    email: "stemarie@cotonou.bj",
    masses: ["Dimanche: 7h30, 10h, 17h", "Samedi: 18h"],
    image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=500"
  },
  {
    name: "Paroisse Saint-Joseph",
    address: "Cadjèhoun, Cotonou",
    phone: "+229 21 37 89 01",
    email: "stjoseph@cotonou.bj",
    masses: ["Dimanche: 7h, 9h, 11h", "Semaine: 6h30, 17h30"],
    image: "https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=500"
  },
  {
    name: "Paroisse du Sacré-Cœur",
    address: "Vèdoko, Cotonou",
    phone: "+229 21 39 01 23",
    email: "sacrecoeur@cotonou.bj",
    masses: ["Dimanche: 8h, 10h, 18h", "Semaine: 6h, 18h"],
    image: "https://images.unsplash.com/photo-1605002430589-68e25c0c7b82?w=500"
  },
  {
    name: "Paroisse Saint-Pierre",
    address: "Godomey, Abomey-Calavi",
    phone: "+229 21 41 23 45",
    email: "stpierre@cotonou.bj",
    masses: ["Dimanche: 7h, 9h30, 17h30", "Semaine: 6h30"],
    image: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=500"
  }
];

export function ParishesPage() {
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
              Nos Paroisses
            </h1>
            <p className="text-2xl md:text-3xl opacity-90 max-w-3xl mx-auto">
              Découvrez les communautés paroissiales de l'Archidiocèse de Cotonou
            </p>
          </motion.div>
        </div>
      </section>

      {/* Parishes Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {parishes.map((parish, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={parish.image}
                      alt={parish.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-2xl mb-2">{parish.name}</h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-start gap-3 text-gray-700">
                      <MapPin className="w-5 h-5 text-[#2596be] flex-shrink-0 mt-1" />
                      <p>{parish.address}</p>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700">
                      <Phone className="w-5 h-5 text-[#2596be] flex-shrink-0" />
                      <a href={`tel:${parish.phone}`} className="hover:text-[#2596be]">
                        {parish.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700">
                      <Mail className="w-5 h-5 text-[#2596be] flex-shrink-0" />
                      <a href={`mailto:${parish.email}`} className="hover:text-[#2596be]">
                        {parish.email}
                      </a>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-start gap-3 text-gray-700">
                        <Clock className="w-5 h-5 text-[#2596be] flex-shrink-0 mt-1" />
                        <div className="space-y-1">
                          <p className="text-[#2596be]">Horaires des messes:</p>
                          {parish.masses.map((mass, i) => (
                            <p key={i} className="text-sm">{mass}</p>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button className="w-full bg-[#2596be] hover:bg-[#1e7a9e] text-white mt-4">
                      Plus d'informations
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
