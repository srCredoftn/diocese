import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { motion } from 'motion/react';
import { menuStructure } from '../../config/menuStructure';

interface SubMenuItem {
  label: string;
  link: string;
}

interface CategoryItem {
  label: string;
  link?: string;
  subItems?: SubMenuItem[];
  highlight?: boolean;
  image?: string;
}

interface MenuItem {
  label: string;
  categories: CategoryItem[];
  image: string;
  link: string;
  color: string;
}

// Conversion de la structure centralisée vers le format du MegaMenu avec couleurs
const colorMapping: { [key: string]: string } = {
  "Archevêque": "#2596be",
  "Paroisses": "#62b3d1",
  "Aumônerie": "#4CAF50",
  "Institutions": "#FF9800",
  "Enseignements": "#9C27B0",
  "Communautés": "#E91E63",
  "Nécrologie": "#607D8B",
  "Nos Services": "#00BCD4"
};

// Mapping des liens pour les catégories spécifiques
const categoryLinksMapping: { [key: string]: string } = {
  "Discussions": "/communautes/discussions",
  "Biographie": "/archeveque#biographie",
  "Armoiries et Photos": "/archeveque#armoiries",
  "Discours et Autres": "/archeveque#discours",
  "Visites pastorales": "/archeveque#visites",
  "Ecrire à l'Archevêque": "/archeveque#contact",
  "Archevêques émérites": "/archeveque#emerites",
  "Anciens Archevêques": "/archeveque#anciens",
  "Paroisse Saint Paul": "/paroisses#saint-paul",
  "Paroisse Sainte Marie": "/paroisses#sainte-marie",
  "Paroisse Saint Joseph": "/paroisses#saint-joseph",
  "Paroisse du Sacré-Cœur": "/paroisses#sacre-coeur",
  "Paroisse Saint Pierre": "/paroisses#saint-pierre",
  "Paroisse Saint Jean": "/paroisses#saint-jean",
  "Demande de messe": "/services#messe",
  "Sacrements": "/services#sacrements",
  "Certificats": "/services#certificats",
  "Bibliothèque": "/services#bibliotheque",
  "Archives diocésaines": "/services#archives"
};

const menuItems: MenuItem[] = menuStructure.map(item => ({
  label: item.label,
  link: item.href || '/#',
  image: item.image || '',
  color: colorMapping[item.label] || '#2596be',
  categories: (item.categories || []).map(cat => {
    if (typeof cat === 'string') {
      return { 
        label: cat, 
        link: categoryLinksMapping[cat] || '/#' 
      };
    } else {
      return {
        label: cat.label,
        highlight: true,
        subItems: cat.subItems.map(sub => ({
          label: sub.label,
          link: sub.href
        }))
      };
    }
  })
}));

// Ancienne structure pour référence - À SUPPRIMER après migration backend
const oldMenuItems: MenuItem[] = [
  {
    label: "Archevêque",
    color: "#2596be",
    categories: [
      { label: "Biographie", link: "/archeveque#biographie" },
      { label: "Armoiries et Photos", link: "/archeveque#armoiries" },
      { 
        label: "Publications", 
        highlight: true,
        subItems: [
          { label: "Lettres pastorales", link: "/archeveque#lettres-pastorales" },
          { label: "Homélies et catéchèses", link: "/archeveque#homelies" }
        ]
      },
      { label: "Discours et Autres", link: "/archeveque#discours" },
      { label: "Visites pastorales", link: "/archeveque#visites" },
      { label: "Ecrire à l'Archevêque", link: "/archeveque#contact" },
      { label: "Archevêques émérites", link: "/archeveque#emerites" },
      { label: "Anciens Archevêques", link: "/archeveque#anciens" },
    ],
    image: "https://images.unsplash.com/photo-1616784690832-48113ad0355f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRoZWRyYWwlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzYyMTkxMjE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "/archeveque"
  },
  {
    label: "Paroisses",
    color: "#62b3d1",
    categories: [
      { 
        label: "Paroisse Saint Paul", 
        link: "/paroisses#saint-paul",
        image: "https://images.unsplash.com/photo-1725396708255-d51d9c441a94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMHBhdWwlMjBjaHVyY2h8ZW58MXx8fHwxNzYyMjg0MTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        label: "Paroisse Sainte Marie", 
        link: "/paroisses#sainte-marie",
        image: "https://images.unsplash.com/photo-1637693586559-037a987fe0b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMG1hcnklMjBjYXRoZWRyYWx8ZW58MXx8fHwxNzYyMjg0MTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        label: "Paroisse Saint Joseph", 
        link: "/paroisses#saint-joseph",
        image: "https://images.unsplash.com/photo-1663771784776-9674dfc3c451?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMGpvc2VwaCUyMGNodXJjaHxlbnwxfHx8fDE3NjIyODQxMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        label: "Paroisse du Sacré-Cœur", 
        link: "/paroisses#sacre-coeur",
        image: "https://images.unsplash.com/photo-1550927900-90de49ecfd51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWNyZWQlMjBoZWFydCUyMGJhc2lsaWNhfGVufDF8fHx8MTc2MjI4NDEyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        label: "Paroisse Saint Pierre", 
        link: "/paroisses#saint-pierre",
        image: "https://images.unsplash.com/photo-1556641110-c88cc905291c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMHBldGVyJTIwY2h1cmNofGVufDF8fHx8MTc2MjI4NDEyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        label: "Paroisse Saint Jean", 
        link: "/paroisses#saint-jean",
        image: "https://images.unsplash.com/photo-1632108499840-f0c2e981a03a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMGpvaG4lMjBjYXRoZWRyYWx8ZW58MXx8fHwxNzYyMjg0MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      }
    ],
    image: "https://images.unsplash.com/photo-1551327420-4b280d52cc68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBwYXJpc2glMjBjb21tdW5pdHl8ZW58MXx8fHwxNzYyMjgyNjgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "/paroisses"
  },
  {
    label: "Aumônerie",
    color: "#4CAF50",
    categories: [
      { label: "Aumônerie des jeunes", link: "/#" },
      { label: "Aumônerie universitaire", link: "/#" },
      { label: "Aumônerie hospitalière", link: "/#" },
      { label: "Aumônerie militaire", link: "/#" },
      { label: "Aumônerie scolaire", link: "/#" }
    ],
    image: "https://images.unsplash.com/photo-1560609783-9fd302a8ed57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGNoYXBsYWluJTIwcHJheWVyfGVufDF8fHx8MTc2MjI4MjY4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "/"
  },
  {
    label: "Institutions",
    color: "#FF9800",
    categories: [
      { label: "Écoles catholiques", link: "/#" },
      { label: "Centres de santé", link: "/#" },
      { label: "Œuvres sociales", link: "/#" },
      { label: "Média catholique", link: "/#" },
      { label: "Centres de formation", link: "/#" }
    ],
    image: "https://images.unsplash.com/photo-1577416826604-e41cff7d5daf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRob2xpYyUyMHNjaG9vbCUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjIyODI2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "/"
  },
  {
    label: "Enseignements",
    color: "#9C27B0",
    categories: [
      { label: "Catéchèse", link: "/#" },
      { label: "Formation des adultes", link: "/#" },
      { label: "Préparation au mariage", link: "/#" },
      { label: "Théologie", link: "/#" },
      { label: "Doctrine sociale", link: "/#" }
    ],
    image: "https://images.unsplash.com/photo-1653608187002-9a257213f4ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWJsZSUyMHRlYWNoaW5nJTIwc3R1ZHl8ZW58MXx8fHwxNzYyMjgyNjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "/"
  },
  {
    label: "Communautés",
    color: "#E91E63",
    categories: [
      { label: "Communautés religieuses", link: "/#" },
      { label: "Mouvements d'action catholique", link: "/#" },
      { label: "Groupes de prière", link: "/#" },
      { label: "Chorales", link: "/#" },
      { label: "Renouveau charismatique", link: "/#" }
    ],
    image: "https://images.unsplash.com/photo-1671275558351-ea067b3e5853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWxpZ2lvdXMlMjBjb21tdW5pdHklMjB3b3JzaGlwfGVufDF8fHx8MTc2MjI4MjY4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "/"
  },
  {
    label: "Nécrologie",
    color: "#607D8B",
    categories: [
      { label: "Avis de décès", link: "/#" },
      { label: "Messes de requiem", link: "/#" },
      { label: "Hommages", link: "/#" },
      { label: "Registre des défunts", link: "/#" }
    ],
    image: "https://images.unsplash.com/photo-1726779590132-5e698cf3d98c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZW1ldGVyeSUyMG1lbW9yaWFsJTIwY3Jvc3N8ZW58MXx8fHwxNzYyMjgyODg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "/"
  },
  {
    label: "Nos Services",
    color: "#00BCD4",
    categories: [
      { label: "Demande de messe", link: "/services#messe" },
      { label: "Sacrements", link: "/services#sacrements" },
      { label: "Certificats", link: "/services#certificats" },
      { label: "Bibliothèque", link: "/services#bibliotheque" },
      { label: "Archives diocésaines", link: "/services#archives" }
    ],
    image: "https://images.unsplash.com/photo-1638866413606-e070e7defe21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBzZXJ2aWNlJTIwaGVscHxlbnwxfHx8fDE3NjIyODI2ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "/services"
  }
];

export function MegaMenu() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMouseEnter = (label: string) => {
    setActiveMenu(label);
    setIsMenuOpen(true);
    setHoveredCategory(null);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
    setIsMenuOpen(false);
    setHoveredCategory(null);
  };

  const activeMenuItem = menuItems.find(item => item.label === activeMenu);

  return (
    <nav className="relative">
      <div className="flex items-center justify-center">
        {menuItems.map((item) => (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => handleMouseEnter(item.label)}
          >
            <Link
              to={item.link}
              className={`px-6 py-4 transition-all duration-200 inline-block relative ${
                activeMenu === item.label
                  ? 'text-[#2596be] bg-[#e8f4f8]'
                  : 'text-gray-700 hover:text-[#2596be] hover:bg-gray-50'
              }`}
            >
              {item.label}
              {/* Barre de couleur en bas au hover */}
              {activeMenu === item.label && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{ backgroundColor: item.color }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          </div>
        ))}
      </div>

      {/* Mega Menu Dropdown - Style 3 colonnes */}
      {isMenuOpen && activeMenuItem && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="absolute left-0 right-0 top-full bg-white shadow-2xl border-t border-gray-200 z-50"
          onMouseEnter={() => setIsMenuOpen(true)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="container mx-auto">
            <div className="flex">
              {/* Colonne 1: Catégories principales avec indicateurs de couleur - 35% */}
              <div className="w-[35%] border-r border-gray-200 py-6 bg-gray-50 relative">
                <div className="space-y-1">
                  {activeMenuItem.categories.map((category) => (
                    <div
                      key={category.label}
                      onMouseEnter={() => setHoveredCategory(category.label)}
                      className="relative"
                    >
                      {/* Barre de couleur indicatrice - positionné au bord droit */}
                      <div 
                        className={`absolute right-0 top-0 bottom-0 w-1 transition-all duration-300 z-10 ${
                          hoveredCategory === category.label ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{ backgroundColor: activeMenuItem.color }}
                      />
                      
                      {category.link ? (
                        <Link
                          to={category.link}
                          className={`block py-3 px-6 transition-all duration-200 ${
                            category.highlight
                              ? 'text-[#c41e3a] hover:bg-red-50'
                              : hoveredCategory === category.label
                              ? 'text-gray-900 bg-white'
                              : 'text-gray-700 hover:bg-white'
                          }`}
                        >
                          {category.label}
                        </Link>
                      ) : (
                        <div
                          className={`block py-3 px-6 transition-all duration-200 cursor-pointer ${
                            category.highlight
                              ? 'text-[#c41e3a] hover:bg-red-50'
                              : hoveredCategory === category.label
                              ? 'text-gray-900 bg-white'
                              : 'text-gray-700 hover:bg-white'
                          }`}
                        >
                          {category.label}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Colonne 2: Sous-catégories - 40% */}
              <div className="w-[40%] border-r border-gray-200 py-6 px-6 bg-white">
                {hoveredCategory ? (
                  <div className="space-y-2">
                    <h3 
                      className="mb-4 pb-2 border-b"
                      style={{ 
                        color: activeMenuItem.categories.find(c => c.label === hoveredCategory)?.highlight 
                          ? '#c41e3a' 
                          : activeMenuItem.color 
                      }}
                    >
                      {hoveredCategory}
                    </h3>
                    
                    {activeMenuItem.categories
                      .find(c => c.label === hoveredCategory)
                      ?.subItems?.map((subItem) => (
                        <Link
                          key={subItem.label}
                          to={subItem.link}
                          className="block py-2 px-4 text-gray-700 hover:text-[#2596be] hover:bg-gray-50 rounded-md transition-all duration-200"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    
                    {!activeMenuItem.categories.find(c => c.label === hoveredCategory)?.subItems && (
                      <p className="text-gray-500 italic py-2">
                        Survolez une catégorie pour voir les détails
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 italic">
                    Survolez une catégorie
                  </div>
                )}
              </div>

              {/* Colonne 3: Image contextuelle - 25% */}
              <div className="w-[25%] relative overflow-hidden bg-gray-100">
                <motion.div
                  key={hoveredCategory || activeMenuItem.label}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="h-full relative"
                >
                  {/* Conteneur avec taille fixe pour l'image */}
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
                      <ImageWithFallback
                        src={
                          hoveredCategory 
                            ? activeMenuItem.categories.find(c => c.label === hoveredCategory)?.image || activeMenuItem.image
                            : activeMenuItem.image
                        }
                        alt={hoveredCategory || activeMenuItem.label}
                        className="w-full h-full object-cover"
                      />
                      {/* Gradient overlay avec couleur bleue */}
                      <div 
                        className="absolute inset-0 bg-gradient-to-t from-[#2596be]/90 via-[#2596be]/30 to-transparent"
                      />
                      
                      {/* Texte et barre de couleur */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 
                          className="text-white text-lg mb-2"
                          style={{ textShadow: '0 2px 10px rgba(37,150,190,0.8)' }}
                        >
                          {hoveredCategory || activeMenuItem.label}
                        </h3>
                        <motion.div 
                          className="h-1 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: '3rem' }}
                          transition={{ duration: 0.4, delay: 0.2 }}
                          style={{ backgroundColor: activeMenuItem.color }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
