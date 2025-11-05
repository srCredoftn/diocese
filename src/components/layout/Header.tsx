import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Menu, X, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '../ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Input } from '../ui/input';
import { MegaMenu } from './MegaMenu';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import Autoplay from 'embla-carousel-autoplay';
const logo = "https://cdn.builder.io/api/v1/image/assets%2F14a91e519c52424ebea6a898e895a7e7%2F76c3549255ec435ab085ad7b6ca8f6bf?format=webp&width=800";
import { menuStructure } from '../../config/menuStructure';

const tickerItems = [
  "Messe de la Toussaint - 1er Novembre 2025 à la Cathédrale Notre-Dame",
  "Inscriptions ouvertes pour la préparation au mariage - Session de Décembre",
  "Pèlerinage diocésain - 15 Décembre 2025 au Sanctuaire Notre-Dame",
  "Collecte pour les œuvres caritatives - Chaque premier dimanche du mois"
];

export function Header() {
  const [currentTickerIndex, setCurrentTickerIndex] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [showLogo, setShowLogo] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const megaMenuRef = useRef<HTMLDivElement | null>(null);
  const [menuWrapped, setMenuWrapped] = useState(false);

  const useMobile = isTablet || menuWrapped;

  useEffect(() => {
    const checkTablet = () => {
      setIsTablet(window.innerWidth < 992);
    };
    
    checkTablet();
    window.addEventListener('resize', checkTablet);
    return () => window.removeEventListener('resize', checkTablet);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTickerIndex((prev) => (prev + 1) % tickerItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Si on scroll vers le bas et qu'on a dépassé 100px
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowLogo(false);
      } 
      // Si on scroll vers le haut
      else if (currentScrollY < lastScrollY) {
        setShowLogo(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  useEffect(() => {
    const el = megaMenuRef.current;
    if (!el) return;

    const checkWrap = () => {
      if (!el) return;
      const wrapped = el.scrollWidth > el.clientWidth;
      setMenuWrapped(wrapped);
    };

    // Initial check
    checkWrap();

    const ro = new ResizeObserver(checkWrap);
    ro.observe(el);
    window.addEventListener('resize', checkWrap);

    // Also re-check after fonts/images load
    const loadHandler = () => checkWrap();
    window.addEventListener('load', loadHandler);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', checkWrap);
      window.removeEventListener('load', loadHandler);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Ticker */}
      <div 
        className={`bg-[#2596be] text-white px-4 overflow-hidden shadow-sm transition-all duration-300 ${
          showLogo ? 'py-2.5 max-h-20' : 'py-0 max-h-0'
        }`}
      >
        <div className={`relative h-6 flex items-center transition-opacity duration-300 ${
          showLogo ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="animate-scroll-ticker whitespace-nowrap">
            {[...tickerItems, ...tickerItems, ...tickerItems].map((item, index) => (
              <span key={index} className="inline-block mx-8 text-sm">
                📢 {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto">
          {!useMobile ? (
            /* Desktop Header */
            <div className="flex items-center justify-between py-4 px-4">
              {/* Logo */}
              <Link 
                to="/"
                className={`flex items-center gap-3 flex-shrink-0 transition-all duration-300 ${
                  showLogo ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0 overflow-hidden'
                }`}
              >
                <img 
                  src={logo} 
                  alt="Archidiocèse de Cotonou" 
                  className="h-20 w-auto object-contain hover:opacity-80 transition-opacity"
                />
              </Link>

              {/* Search Bar */}
              <div className="flex-1 max-w-md mx-8">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 text-gray-400" />
                  <Input 
                    placeholder="Rechercher..." 
                    className="pl-12 bg-gray-50 border-gray-200 focus:bg-white text-lg"
                  />
                </div>
              </div>

              {/* Account & Menu */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setAccountOpen(true)}
                  className="rounded-full hover:bg-[#e8f4f8] h-12 w-12"
                >
                  <User className="w-7 h-7 text-[#2596be]" />
                </Button>
                
                {useMobile && (
                  <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full hover:bg-[#e8f4f8] h-12 w-12">
                        <Menu className="w-7 h-7 text-[#2596be]" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-full sm:w-[540px] p-0 sm:max-w-[50vw]">
                      <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
                      <SheetDescription className="sr-only">Navigation principale du site de l'Archidiocèse de Cotonou</SheetDescription>
                      <MobileMenu onClose={() => setMobileMenuOpen(false)} />
                    </SheetContent>
                  </Sheet>
                )}
              </div>
            </div>
          ) : (
            /* Mobile Header */
            <div className={`transition-all duration-300 px-4 ${
              showLogo ? 'py-3' : 'py-0'
            }`}>
              {/* First Row: Logo */}
              <div
                className={`flex items-center justify-center transition-all duration-300 ${
                  showLogo ? 'opacity-100 max-h-20 mb-3' : 'opacity-0 max-h-0 overflow-hidden mb-0'
                }`}
              >
                <Link to="/" className="flex items-center">
                  <img
                    src={logo}
                    alt="Archidiocèse de Cotonou"
                    className="h-16 w-auto object-contain cursor-pointer"
                  />
                </Link>
              </div>

              {/* Second Row: Icons */}
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  showLogo ? 'opacity-100 h-12 pointer-events-auto' : 'opacity-0 h-0 pointer-events-none'
                }`}
              >
                <div className="flex items-center justify-between gap-2 h-12">
                  {/* Menu à gauche */}
                  <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                    <SheetTrigger asChild>
                      <Button variant="ghost" className="bg-[#e8f4f8] hover:bg-[#d4ebf4] px-4 py-2 h-12">
                        <span className="text-[#2596be] text-xl">MENU</span>
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-full sm:w-[540px] p-0 sm:max-w-[50vw]">
                      <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
                      <SheetDescription className="sr-only">Navigation principale du site de l'Archidiocèse de Cotonou</SheetDescription>
                      <MobileMenu onClose={() => setMobileMenuOpen(false)} />
                    </SheetContent>
                  </Sheet>

                  {/* Icônes à droite */}
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => setSearchOpen(true)}
                      className="rounded-full hover:bg-[#e8f4f8] h-12 w-12"
                    >
                      <Search className="w-6 h-6 text-[#2596be]" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => setAccountOpen(true)}
                      className="rounded-full hover:bg-[#e8f4f8] h-12 w-12"
                    >
                      <User className="w-6 h-6 text-[#2596be]" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Desktop Navigation */}
      {!useMobile && (
        <div className="bg-white border-b border-gray-200">
          <div ref={megaMenuRef} className="container mx-auto">
            <MegaMenu />
          </div>
        </div>
      )}

      {/* Mobile Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="top-[20%]">
          <DialogHeader>
            <DialogTitle>Recherche</DialogTitle>
            <DialogDescription>Recherchez du contenu sur le site de l'Archidiocèse</DialogDescription>
          </DialogHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input 
              placeholder="Rechercher..." 
              className="pl-10"
              autoFocus
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Account Dialog */}
      <Dialog open={accountOpen} onOpenChange={setAccountOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#2596be]">Mon Compte</DialogTitle>
            <DialogDescription>Connectez-vous ou créez un compte pour accéder à votre espace personnel</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Button className="w-full bg-[#2596be] hover:bg-[#1e7a9e]">Se connecter</Button>
            <Button variant="outline" className="w-full border-[#2596be] text-[#2596be] hover:bg-[#e8f4f8]">Créer un compte</Button>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}

interface NavigationLevel {
  label: string;
  parent?: string;
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [navigationStack, setNavigationStack] = useState<NavigationLevel[]>([{ label: 'Accueil' }]);
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [api, setApi] = useState<any>();

  // Utilisation de la structure centralisée du menu
  const menuItems = menuStructure;

  const carouselImages = [
    {
      src: "https://images.unsplash.com/photo-1560600707-eb15092eb7d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRob2xpYyUyMGNodXJjaCUyMGludGVyaW9yfGVufDF8fHx8MTc2MTkxODU3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Intérieur de l'église"
    },
    {
      src: "https://images.unsplash.com/photo-1661784115280-8b7a00658d9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRoZWRyYWwlMjBzdGFpbmVkJTIwZ2xhc3N8ZW58MXx8fHwxNzYxOTk5NjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Vitraux de la cathédrale"
    },
    {
      src: "https://images.unsplash.com/photo-1669945541989-fcaf771cc6b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBhbHRhciUyMGNhbmRsZXN8ZW58MXx8fHwxNzYxOTk5NjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Autel et bougies"
    },
    {
      src: "https://images.unsplash.com/photo-1704798144415-e0b1a6e92cf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWxpZ2lvdXMlMjBjcm9zcyUyMHN1bnNldHxlbnwxfHx8fDE3NjE5OTk2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Croix au coucher du soleil"
    }
  ];

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrentSlide(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrentSlide(api.selectedScrollSnap());
    });
  }, [api]);

  const handleNavigate = (label: string) => {
    setNavigationStack([...navigationStack, { label, parent: currentLevel.label }]);
  };

  const handleBack = () => {
    if (navigationStack.length > 1) {
      setNavigationStack(navigationStack.slice(0, -1));
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollY(e.currentTarget.scrollTop);
  };

  const currentLevel = navigationStack[navigationStack.length - 1];
  const isMainLevel = navigationStack.length === 1;
  
  // Trouver le menu item actuel
  const currentMenuItem = menuItems.find(item => item.label === currentLevel.label);
  
  // Trouver la catégorie avec sous-items si on est au 3e niveau
  const parentMenuItem = menuItems.find(item => item.label === currentLevel.parent);
  const currentCategory = parentMenuItem?.categories.find(
    cat => typeof cat === 'object' && 'label' in cat && cat.label === currentLevel.label
  ) as { label: string; subItems: string[] } | undefined;

  return (
    <div className="h-full bg-white flex flex-col relative overflow-hidden">
      {/* Header fixe */}
      <div className="flex-shrink-0 relative z-20">
        <div className="p-4 border-b flex items-center justify-between bg-[#2596be]">
          <h2 className="text-white text-2xl">Menu</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-12 w-12">
            <X className="w-8 h-8 text-white" />
          </Button>
        </div>
        
        {/* Breadcrumb */}
        {navigationStack.length > 1 && (
          <div className="px-4 py-3 bg-gray-50 border-b">
            <div className="flex items-center gap-2 text-sm overflow-x-auto">
              {navigationStack.map((level, index) => (
                <div key={index} className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => setNavigationStack(navigationStack.slice(0, index + 1))}
                    className={`transition-colors ${
                      index === navigationStack.length - 1
                        ? 'text-[#2596be]'
                        : 'text-gray-600 hover:text-[#2596be]'
                    }`}
                  >
                    {level.label}
                  </button>
                  {index < navigationStack.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Carousel avec effet parallax */}
      <div 
        className="flex-shrink-0 bg-white px-6 py-6 relative z-10"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <Carousel
          setApi={setApi}
          opts={{
            align: "center",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {carouselImages.map((image, index) => (
              <CarouselItem key={index}>
                <div className="relative h-40 rounded-xl overflow-hidden shadow-2xl flex items-center justify-center bg-gray-100">
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2596be]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-xl">{image.alt}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        
        {/* Indicateurs de pagination */}
        <div className="flex justify-center gap-2 mt-4">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 bg-[#2596be]' 
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Aller à la diapositive ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Menu scrollable */}
      <div 
        className="overflow-y-auto flex-1 relative z-20 bg-white"
        onScroll={handleScroll}
      >
        {/* Bouton Retour (si pas au niveau principal) */}
        {!isMainLevel && (
          <button
            onClick={handleBack}
            className="w-full px-6 py-5 flex items-center gap-2 bg-gray-50 border-b hover:bg-gray-100 transition-colors sticky top-0 z-10"
          >
            <ChevronRight className="w-6 h-6 text-[#2596be] rotate-180" />
            <span className="text-[#2596be] text-xl">Retour</span>
          </button>
        )}

        <div className="py-2">
          {/* Niveau principal - Liste des catégories principales */}
          {isMainLevel && menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavigate(item.label)}
              className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 border-b transition-colors group"
            >
              <span className="text-gray-900 group-hover:text-[#2596be] transition-colors text-xl">{item.label}</span>
              <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-[#2596be] group-hover:translate-x-1 transition-all" />
            </button>
          ))}

          {/* Deuxième niveau - Liste des sous-catégories */}
          {!isMainLevel && currentMenuItem && currentMenuItem.categories?.map((category, index) => {
            // Si c'est une catégorie avec sous-items
            if (typeof category === 'object' && 'subItems' in category) {
              return (
                <button
                  key={`cat-${index}-${category.label}`}
                  onClick={() => handleNavigate(category.label)}
                  className="w-full px-6 py-5 text-gray-700 hover:bg-gray-50 hover:text-[#2596be] border-b transition-colors text-lg flex items-center justify-between text-left group"
                >
                  <span className="text-[#c41e3a] group-hover:text-[#2596be]">{category.label}</span>
                  <ChevronRight className="w-5 h-5 text-[#c41e3a] group-hover:text-[#2596be] group-hover:translate-x-1 transition-all" />
                </button>
              );
            }
            
            // Catégorie simple sans sous-items
            const categoryLabel = typeof category === 'string' ? category : '';
            // Mapping des liens spécifiques pour certaines catégories
            const categoryLinks: { [key: string]: string } = {
              "Discussions": "/communautes/discussions",
              "Biographie": "/archeveque#biographie",
              "Armoiries et Photos": "/archeveque#armoiries",
              "Discours et Autres": "/archeveque#discours",
              "Visites pastorales": "/archeveque#visites",
              "Ecrire à l'Archevêque": "/archeveque#contact",
              "Archevêques émérites": "/archeveque#emerites",
              "Anciens Archevêques": "/archeveque#anciens"
            };
            
            return (
              <a
                key={`cat-${index}-${category}`}
                href={categoryLinks[categoryLabel] || "#"}
                className="block px-6 py-5 text-gray-700 hover:bg-gray-50 hover:text-[#2596be] border-b transition-colors text-lg"
              >
                {categoryLabel}
              </a>
            );
          })}

          {/* Troisième niveau - Liste des sous-items */}
          {!isMainLevel && currentCategory && currentCategory.subItems.map((subItem, idx) => (
            <a
              key={`${subItem.label}-${idx}`}
              href={subItem.href}
              className="block px-6 py-5 text-gray-600 hover:bg-gray-50 hover:text-[#2596be] border-b transition-colors text-lg"
            >
              {subItem.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
