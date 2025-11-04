/**
 * Configuration centralisée de la structure du menu
 * 
 * Cette structure est utilisée par :
 * - Le MegaMenu (desktop)
 * - Le menu mobile
 * 
 * BACKEND: Ce fichier pourra être généré automatiquement depuis l'API
 * Pour ajouter une nouvelle page, il suffit de l'ajouter ici et elle apparaîtra
 * automatiquement dans tous les menus du site.
 */

export interface MenuItem {
  label: string;
  href?: string;
  description?: string;
  image?: string;
  categories?: (string | CategoryWithSubItems)[];
}

export interface CategoryWithSubItems {
  label: string;
  href?: string;
  subItems: SubItem[];
}

export interface SubItem {
  label: string;
  href: string;
}

export const menuStructure: MenuItem[] = [
  {
    label: "Archevêque",
    href: "/archeveque",
    description: "Découvrez notre Archevêque",
    image: "https://images.unsplash.com/photo-1544151844-7f8a2468a651?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXNob3AlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjE5OTk2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    categories: [
      "Biographie",
      "Armoiries et Photos",
      {
        label: "Publications",
        subItems: [
          { label: "Lettres pastorales", href: "#" },
          { label: "Homélies et catéchèses", href: "#" }
        ]
      },
      "Discours et Autres",
      "Visites pastorales",
      "Ecrire à l'Archevêque",
      "Archevêques émérites",
      "Anciens Archevêques"
    ]
  },
  {
    label: "Paroisses",
    href: "/paroisses",
    description: "Nos paroisses diocésaines",
    image: "https://images.unsplash.com/photo-1520645737441-7f222f354d8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBidWlsZGluZ3xlbnwxfHx8fDE3NjE5OTk2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    categories: [
      "Paroisse Saint Paul",
      "Paroisse Sainte Marie",
      "Paroisse Saint Joseph",
      "Paroisse du Sacré-Cœur",
      "Paroisse Saint Pierre",
      "Paroisse Saint Jean"
    ]
  },
  {
    label: "Aumônerie",
    description: "Services d'aumônerie",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGdyb3VwJTIwcHJheWVyfGVufDF8fHx8MTcwOTU2NTI1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    categories: [
      "Aumônerie des jeunes",
      "Aumônerie universitaire",
      "Aumônerie hospitalière",
      "Aumônerie militaire",
      "Aumônerie scolaire"
    ]
  },
  {
    label: "Institutions",
    description: "Institutions diocésaines",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjE5OTk2NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    categories: [
      "Écoles catholiques",
      "Centres de santé",
      "Œuvres sociales",
      "Média catholique",
      "Centres de formation"
    ]
  },
  {
    label: "Enseignements",
    description: "Formation et catéchèse",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWJsZSUyMHN0dWR5fGVufDF8fHx8MTcwOTU2NTI1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    categories: [
      "Catéchèse",
      "Formation des adultes",
      "Préparation au mariage",
      "Théologie",
      "Doctrine sociale"
    ]
  },
  {
    label: "Communautés",
    description: "Vie communautaire",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzA5NTY1MjU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    categories: [
      "Communautés religieuses",
      "Mouvements d'action catholique",
      "Groupes de prière",
      "Chorales",
      "Renouveau charismatique",
      "Discussions"
    ]
  },
  {
    label: "Nécrologie",
    description: "Mémoire des défunts",
    image: "https://images.unsplash.com/photo-1518893063132-36e46dbe2428?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5kbGVzJTIwY2h1cmNofGVufDF8fHx8MTcwOTU2NTI1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    categories: [
      "Avis de décès",
      "Messes de requiem",
      "Hommages",
      "Registre des défunts"
    ]
  },
  {
    label: "Nos Services",
    href: "/services",
    description: "Services diocésains",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2aWNlJTIwZGVza3xlbnwxfHx8fDE3NjE5OTk2NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    categories: [
      "Demande de messe",
      "Sacrements",
      "Certificats",
      "Bibliothèque",
      "Archives diocésaines"
    ]
  }
];

/**
 * Fonction utilitaire pour obtenir un menu item par son label
 */
export function getMenuItemByLabel(label: string): MenuItem | undefined {
  return menuStructure.find(item => item.label === label);
}

/**
 * Fonction utilitaire pour obtenir tous les labels de menu
 */
export function getAllMenuLabels(): string[] {
  return menuStructure.map(item => item.label);
}

/**
 * Fonction utilitaire pour obtenir une catégorie avec ses sous-items
 */
export function getCategoryWithSubItems(
  menuLabel: string,
  categoryLabel: string
): CategoryWithSubItems | undefined {
  const menuItem = getMenuItemByLabel(menuLabel);
  if (!menuItem || !menuItem.categories) return undefined;

  const category = menuItem.categories.find(
    cat => typeof cat === 'object' && 'label' in cat && cat.label === categoryLabel
  );

  return category as CategoryWithSubItems | undefined;
}
