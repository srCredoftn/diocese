# Archidiocèse de Cotonou - Site Web Officiel

Site web professionnel et moderne pour l'Archidiocèse de Cotonou, République du Bénin.

## 🎨 Caractéristiques

### Design & Interface
- **Design Modern & Responsive** - Optimisé pour desktop, tablette et mobile
- **Mega Menu Interactif** - Navigation intuitive avec 8 pages principales
- **Ticker d'informations** - Actualités défilantes en temps réel
- **Palette de couleurs cohérente** - Identité visuelle avec #2596be

### Fonctionnalités Religieuses
- **Intégration API AELF** - Paroles du jour automatiques
- **Services religieux** - Demandes de messes et dons en ligne
- **Méditations audio** - Bibliothèque de méditations guidées
- **Saints du jour** - Affichage automatique

### Système d'Événements ⭐ **NOUVEAU**
- **Événements en Direct** - Diffusion messes et célébrations (YouTube, Facebook, TikTok, Zoom)
- **Calendrier des Célébrations** - Événements à venir avec date, heure, lieu
- **Actualités Paroissiales** - Publications officielles avec réactions et commentaires

### Optimisations Mobile 📱
- **Design 100% Responsive** - Interface adaptative sur tous écrans
- **Breakpoint xs** (475px) - Support très petits écrans
- **Touch-friendly** - Boutons et zones tactiles optimisés
- **Performance** - Chargement rapide sur mobile

## 📁 Structure du Projet

```
├── App.tsx                      # Point d'entrée principal
├── config/
│   └── site.ts                  # Configuration du site
├── components/
│   ├── layout/                  # Composants de mise en page
│   │   ├── Header.tsx           # En-tête avec ticker et navigation
│   │   ├── Footer.tsx           # Pied de page
│   │   └── MegaMenu.tsx         # Menu de navigation principal
│   ├── sections/                # Sections de la page d'accueil
│   │   └── HeroSection.tsx      # Carrousel héro
│   ├── shared/                  # Composants réutilisables
│   │   ├── SectionHeader.tsx    # En-tête de section standardisé
│   │   └── Container.tsx        # Conteneur responsive
│   ├── figma/                   # Composants Figma
│   │   └── ImageWithFallback.tsx
│   ├── ui/                      # Composants UI (shadcn)
│   └── [Autres sections]        # Sections spécifiques
└── styles/
    └── globals.css              # Styles globaux et thème
```

## 🎨 Palette de Couleurs

- **Primaire**: `#2596be` - Bleu cyan principal
- **Primaire Foncé**: `#1e7a9e` - Pour les états hover
- **Primaire Clair**: `#62b3d1` - Pour les accents
- **Accent**: `#e8f4f8` - Arrière-plans clairs
- **Fond**: `rgba(249, 250, 253, 1)` - Fond général

## 📱 Pages Principales

1. **Accueil** - Page principale avec toutes les sections
2. **Archevêque** - Biographie, messages, agenda (8 onglets détaillés)
3. **Paroisses** - Liste des paroisses avec cartes interactives
4. **Actualités Paroissiales** ⭐ - Publications officielles avec réactions
5. **Aumônerie** - Services d'aumônerie
6. **Institutions** - Écoles, centres de santé, œuvres
7. **Enseignements** - Catéchèse et formations
8. **Communautés** - Mouvements et groupes
9. **Nécrologie** - Avis de décès et messes
10. **Nos Services** - Demandes de messes, dons, sacrements

## 🔧 Technologies Utilisées

- **React** - Framework JavaScript
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS
- **shadcn/ui** - Composants UI
- **Lucide React** - Icônes
- **API AELF** - Lectures du jour

## 🚀 Fonctionnalités Principales

### Navigation
- Menu desktop avec mega menu au survol
- Menu mobile avec navigation en accordéon
- Recherche intégrée
- Compte utilisateur

### Sections de Contenu
- **Hero Carousel** - Événements et actualités importantes
- **Message de bienvenue** - Mot de l'archevêque
- **Carrousel des évêques** - Histoire du diocèse
- **Parole du jour** - Intégration API AELF
- **Services** - Demandes de messes et dons
- **Saints du jour** - Information quotidienne
- **Méditations audio** - Lecteur audio intégré
- **Prières catholiques** - Recueil de prières
- **Articles récents** - Actualités du diocèse

### Formulaires
- Demande de messe avec options
- Système de dons paramétrable
- Modes de paiement multiples (MTN, Moov, Virement)

## 🎯 Personnalisation

Modifiez le fichier `/config/site.ts` pour personnaliser:
- Informations de contact
- Liens sociaux
- Couleurs du thème
- Menu de navigation
- Messages du ticker

## 📝 Guidelines de Développement

- Utiliser les composants partagés pour la cohérence
- Respecter la palette de couleurs définie
- Maintenir la responsivité sur tous les appareils
- Tester sur mobile, tablette et desktop
- Suivre les conventions de nommage TypeScript

## 📚 Documentation Complète

### Pour les Administrateurs
- **[Guide Administrateur](./guidelines/ADMIN_GUIDE.md)** - Gestion des événements au quotidien ⭐
- **[Guide YouTube](./guidelines/YOUTUBE_INTEGRATION.md)** - Intégration de vidéos YouTube
- **[Index Documentation](./guidelines/INDEX.md)** - Vue d'ensemble de toute la documentation

### Pour les Développeurs Backend
- **[Checklist d'Intégration](./BACKEND_INTEGRATION_CHECKLIST.md)** ⭐ - Guide complet étape par étape
- **[Backend Requirements](./BACKEND_ADMIN_REQUIREMENTS.md)** - Tous les endpoints à implémenter
- **[API Documentation](./lib/api/README.md)** - Documentation API complète
- **[Events System Overview](./EVENTS_SYSTEM_OVERVIEW.md)** - Architecture du système d'événements
- **[Upcoming Events Backend](./guidelines/UPCOMING_EVENTS_BACKEND.md)** - Intégration calendrier

### Documentation Technique
- **[Menu Backend Integration](./config/MENU_BACKEND_INTEGRATION.md)** - Intégration navigation
- **[Types TypeScript](./types/)** - Tous les types définis
- **[Composants](./components/README_UPCOMING_EVENTS.md)** - Documentation composants

### Liens Rapides
| Tâche | Document | Fichier à modifier |
|-------|----------|-------------------|
| **Intégrer le backend** | [BACKEND_INTEGRATION_CHECKLIST.md](./BACKEND_INTEGRATION_CHECKLIST.md) | `/lib/api/*.ts` |
| Ajouter événement YouTube | [ADMIN_GUIDE.md](./guidelines/ADMIN_GUIDE.md) | `/lib/api/events.ts` |
| Créer événement à venir | [UPCOMING_EVENTS_BACKEND.md](./guidelines/UPCOMING_EVENTS_BACKEND.md) | `/lib/api/upcomingEvents.ts` |
| Gérer actualités | [BACKEND_ADMIN_REQUIREMENTS.md](./BACKEND_ADMIN_REQUIREMENTS.md) | `/lib/api/discussions.ts` |
| Modifier le menu | [MENU_BACKEND_INTEGRATION.md](./config/MENU_BACKEND_INTEGRATION.md) | `/config/menuStructure.ts` |

## 🙏 Spiritualité & Mission

Ce site vise à:
- Faciliter l'accès aux services religieux
- Renforcer la communion diocésaine
- Évangéliser à travers les médias numériques
- Servir la communauté catholique du Bénin

---

**Archidiocèse de Cotonou** - Servir Dieu et son peuple depuis 1955
