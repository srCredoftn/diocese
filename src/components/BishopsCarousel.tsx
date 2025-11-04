import { useState, useRef, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

interface Bishop {
  id: number;
  name: string;
  period: string;
  years: string;
  bio: string;
  image: string;
}

const bishops: Bishop[] = [
  {
    id: 1,
    name: "Mgr. Louis PARISOT",
    period: "1955-1971",
    years: "16 ans",
    bio: "Premier évêque de Cotonou, Mgr. Louis PARISOT a posé les fondations de notre diocèse. Son dévouement et sa vision ont permis l'établissement de nombreuses paroisses et institutions catholiques.",
    image: "https://images.unsplash.com/photo-1646128441162-6434e10485ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoYmlzaG9wJTIwYmlzaG9wfGVufDF8fHx8MTc2MTU3NDIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    name: "Mgr. Christophe ADIMOU",
    period: "1971-1995",
    years: "24 ans",
    bio: "Sous son épiscopat, l'Archidiocèse a connu une expansion remarquable avec la création de nouvelles structures pastorales et le renforcement de l'engagement social de l'Église.",
    image: "https://images.unsplash.com/photo-1646128441162-6434e10485ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoYmlzaG9wJTIwYmlzaG9wfGVufDF8fHx8MTc2MTU3NDIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    name: "Mgr. Nestor ASSOGBA",
    period: "1995-2010",
    years: "15 ans",
    bio: "Promoteur de l'évangélisation et de la formation des laïcs, Mgr. ASSOGBA a encouragé la participation active des fidèles dans la vie de l'Église.",
    image: "https://images.unsplash.com/photo-1646128441162-6434e10485ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoYmlzaG9wJTIwYmlzaG9wfGVufDF8fHx8MTc2MTU3NDIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    name: "Mgr. Roger HOUNGBÉDJI",
    period: "2016-Présent",
    years: "9 ans",
    bio: "Archevêque actuel, Mgr. HOUNGBÉDJI continue l'œuvre de ses prédécesseurs en mettant l'accent sur la nouvelle évangélisation et l'engagement social de l'Église.",
    image: "https://images.unsplash.com/photo-1646128441162-6434e10485ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoYmlzaG9wJTIwYmlzaG9wfGVufDF8fHx8MTc2MTU3NDIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 5,
    name: "Mgr. Bernard AGBÉRÉ",
    period: "1945-1955",
    years: "10 ans",
    bio: "Évêque auxiliaire puis titulaire, il a œuvré pour l'établissement de l'Église catholique au Bénin pendant une période cruciale de l'histoire.",
    image: "https://images.unsplash.com/photo-1646128441162-6434e10485ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoYmlzaG9wJTIwYmlzaG9wfGVufDF8fHx8MTc2MTU3NDIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function BishopsCarousel() {
  const [selectedBishop, setSelectedBishop] = useState<Bishop | null>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollTimeout = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false);
      }, 1000);
    };

    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
      return () => scrollElement.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <section className="pt-8 pb-12 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-[#e8f4f8] text-[#2596be] rounded-full text-sm mb-4">
            Notre Histoire
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#2596be] mb-4">
            Nos Évêques à travers l'histoire
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les pasteurs qui ont guidé notre archidiocèse au fil des années
          </p>
        </div>

        {/* Scrolling Carousel */}
        <div 
          ref={scrollRef}
          className="relative overflow-x-auto scrollbar-hide py-8 cursor-grab active:cursor-grabbing"
        >
          <div className={`flex gap-8 ${!isScrolling ? 'animate-scroll-faster hover:pause-animation' : ''}`}>
            {[...bishops, ...bishops].map((bishop, index) => (
              <div
                key={`${bishop.id}-${index}`}
                onClick={() => setSelectedBishop(bishop)}
                className="flex-shrink-0 cursor-pointer group w-48"
              >
                <div className="relative flex flex-col items-center">
                  {/* Image Container */}
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:border-[#2596be] mx-auto">
                    <ImageWithFallback
                      src={bishop.image}
                      alt={bishop.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  
                  {/* Info */}
                  <div className="mt-4 text-center w-full">
                    <h3 className="text-gray-900 mb-1 group-hover:text-[#2596be] transition-colors">
                      {bishop.name}
                    </h3>
                    <p className="text-sm text-gray-600">{bishop.period}</p>
                    <p className="text-xs text-[#2596be] mt-1">{bishop.years}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Cliquez sur un évêque pour en savoir plus
        </p>
      </div>

      {/* Bishop Details Dialog */}
      <Dialog open={!!selectedBishop} onOpenChange={() => setSelectedBishop(null)}>
        <DialogContent className="max-w-2xl">
          {selectedBishop && (
            <div className="space-y-6">
              <DialogHeader>
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#2596be] flex-shrink-0">
                    <ImageWithFallback
                      src={selectedBishop.image}
                      alt={selectedBishop.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <DialogTitle className="text-2xl text-[#2596be] mb-2">{selectedBishop.name}</DialogTitle>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>📅 {selectedBishop.period}</span>
                      <span>⏳ {selectedBishop.years}</span>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              
              <DialogDescription asChild>
                <div className="prose max-w-none">
                  <p className="text-gray-700">{selectedBishop.bio}</p>
                </div>
              </DialogDescription>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedBishop(null)}
                  className="px-6 py-2 bg-[#2596be] text-white rounded-md hover:bg-[#1e7a9e] transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <style>{`
        @keyframes scroll-faster {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50%));
          }
        }
        
        .animate-scroll-faster {
          animation: scroll-faster 15s linear infinite;
        }
        
        .pause-animation {
          animation-play-state: paused;
        }
        
        .hover\\:pause-animation:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
