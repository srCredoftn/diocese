import { Users, Church, Heart, BookOpen } from 'lucide-react';
import { Container } from '../shared/Container';

const stats = [
  {
    icon: Church,
    value: "45+",
    label: "Paroisses",
    description: "Réparties dans tout le diocèse"
  },
  {
    icon: Users,
    value: "500K+",
    label: "Fidèles",
    description: "Membres de notre communauté"
  },
  {
    icon: Heart,
    value: "25+",
    label: "Œuvres Caritatives",
    description: "Au service des plus démunis"
  },
  {
    icon: BookOpen,
    value: "70+",
    label: "Ans d'Histoire",
    description: "De service et de foi"
  }
];

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#2596be] to-[#1e7a9e] text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <Container className="relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl text-white mb-4">
            Notre Archidiocèse en Chiffres
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto">
            Une communauté vivante et dynamique au service de Dieu et de son peuple
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center group"
              >
                <div className="relative inline-block mb-4">
                  <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                
                <div className="text-5xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                
                <div className="text-xl text-white mb-2">
                  {stat.label}
                </div>
                
                <p className="text-sm text-white/80">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
