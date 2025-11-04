/**
 * Données mockées pour la page Discussions - Version Paroissiale
 * Posts uniquement par l'Archidiocèse et les Paroisses officielles
 */

export interface ParishAuthor {
  name: string;
  type: 'archdiocese' | 'parish';
  logo: string;
  location?: string;
  verified: boolean;
}

export interface ParishPost {
  id: number;
  author: ParishAuthor;
  category: 'announcement' | 'event' | 'prayer' | 'teaching' | 'news' | 'urgent';
  timestamp: string;
  title: string;
  content: string;
  image?: string;
  attachments?: Array<{
    type: 'pdf' | 'image' | 'video';
    url: string;
    name: string;
  }>;
  reactions: {
    pray: number;
    amen: number;
    love: number;
  };
  comments: Array<{
    id: number;
    author: {
      name: string;
      avatar: string;
      isParishioner: boolean;
    };
    content: string;
    timestamp: string;
    reactions: number;
  }>;
  shares: number;
  views: number;
  pinned?: boolean;
  featured?: boolean;
}

export const mockParishPosts: ParishPost[] = [
  {
    id: 1,
    author: {
      name: "Archidiocèse de Cotonou",
      type: "archdiocese",
      logo: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=200",
      verified: true
    },
    category: "announcement",
    timestamp: "Il y a 1 heure",
    title: "Message de Mgr Antoine GANYÉ pour le Temps de l'Avent",
    content: "Chers frères et sœurs en Christ,\n\nEn ce premier dimanche de l'Avent, je vous invite à entrer dans ce temps de grâce et de préparation. L'Avent est un temps privilégié pour renouveler notre foi, purifier nos cœurs et ouvrir nos vies à la venue du Seigneur.\n\nDurant ces quatre semaines, je vous encourage à :\n\n🕯️ Participer à la messe dominicale et aux célébrations spéciales\n📖 Méditer quotidiennement la Parole de Dieu\n🙏 Intensifier votre prière personnelle et familiale\n❤️ Pratiquer la charité envers les plus démunis\n✨ Recevoir le sacrement de réconciliation\n\nQue ce temps de l'Avent soit pour chacun une occasion de conversion profonde et de renouveau spirituel. Que Marie, Mère de l'Église, nous accompagne dans cette marche vers Noël.\n\nQue Dieu vous bénisse abondamment !\n\n+ Antoine GANYÉ\nArchevêque de Cotonou",
    image: "https://images.unsplash.com/photo-1482692656643-9e5c8497cfc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: {
      pray: 456,
      amen: 389,
      love: 312
    },
    comments: [
      {
        id: 1,
        author: {
          name: "Marie-Claire KOFFI",
          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
          isParishioner: true
        },
        content: "Merci Monseigneur pour ce message qui nous guide. Notre famille est prête à vivre pleinement ce temps de l'Avent ! 🙏",
        timestamp: "Il y a 45 min",
        reactions: 23
      },
      {
        id: 2,
        author: {
          name: "Jean-Baptiste SOGLO",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
          isParishioner: true
        },
        content: "Que le Seigneur vous bénisse Excellence ! Nous prions pour vous et pour tout le diocèse. Amen ! ✨",
        timestamp: "Il y a 30 min",
        reactions: 18
      }
    ],
    shares: 127,
    views: 2845,
    pinned: true,
    featured: true
  },
  {
    id: 2,
    author: {
      name: "Paroisse Cathédrale Notre-Dame",
      type: "parish",
      logo: "https://images.unsplash.com/photo-1519817650390-64a93db51149?w=200",
      location: "Boulevard de la Marina, Cotonou",
      verified: true
    },
    category: "event",
    timestamp: "Il y a 3 heures",
    title: "Grand Concert de l'Avent - 10 Décembre 2025",
    content: "🎵 CONCERT DE L'AVENT À LA CATHÉDRALE 🎵\n\nLa Paroisse Cathédrale Notre-Dame a l'honneur de vous inviter à un magnifique concert de l'Avent qui aura lieu le :\n\n📅 Dimanche 10 décembre 2025\n⏰ 18h00 précises\n📍 Cathédrale Notre-Dame de Cotonou\n\n🎼 AU PROGRAMME :\n\n• Chœur Diocésain de Cotonou (80 choristes)\n• Ensemble instrumental \"Magnificat\"\n• Solistes professionnels\n\nRépertoire :\n- \"Viens, Seigneur, ne tarde plus\"\n- \"Ô viens, Emmanuel\"\n- \"Préparez le chemin du Seigneur\"\n- \"Ave Maria\" de Schubert\n- \"Magnificat\" de J.S. Bach\n- Et bien d'autres chants sacrés...\n\n🎟️ ENTRÉE LIBRE - COLLECTE À LA SORTIE\nLa collecte sera destinée aux œuvres caritatives de la paroisse.\n\n👨‍👩‍👧‍👦 Toute la famille est la bienvenue !\n\nVenez nombreux vivre un moment de grâce et de beauté pour préparer vos cœurs à la venue du Seigneur !\n\nPour plus d'informations : 📞 +229 21 31 25 47\n\n#Avent #Concert #CathédraleNotreDame #Cotonou",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    attachments: [
      {
        type: "pdf",
        url: "#",
        name: "Programme_Concert_Avent_2025.pdf"
      }
    ],
    reactions: {
      pray: 234,
      amen: 167,
      love: 289
    },
    comments: [
      {
        id: 3,
        author: {
          name: "Sophie AGBESSI",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
          isParishioner: true
        },
        content: "Magnifique initiative ! Je serai présente avec ma chorale. Hâte de vivre ce moment ! 🎵🙏",
        timestamp: "Il y a 2 heures",
        reactions: 12
      },
      {
        id: 4,
        author: {
          name: "Gérard HOUNGBEDJI",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
          isParishioner: true
        },
        content: "Est-ce qu'il faut réserver des places ou c'est premier arrivé premier servi ?",
        timestamp: "Il y a 1 heure",
        reactions: 8
      },
      {
        id: 5,
        author: {
          name: "Paroisse Cathédrale Notre-Dame",
          avatar: "https://images.unsplash.com/photo-1519817650390-64a93db51149?w=200",
          isParishioner: false
        },
        content: "Bonjour Gérard, pas de réservation nécessaire mais nous vous conseillons d'arriver 30 minutes avant pour avoir une bonne place. À bientôt ! 🙏",
        timestamp: "Il y a 45 min",
        reactions: 15
      }
    ],
    shares: 89,
    views: 1567,
    featured: true
  },
  {
    id: 3,
    author: {
      name: "Paroisse Saint-Michel Archange",
      type: "parish",
      logo: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=200",
      location: "Akpakpa, Cotonou",
      verified: true
    },
    category: "prayer",
    timestamp: "Il y a 6 heures",
    title: "Neuvaine à Saint Michel Archange - Du 21 au 29 Novembre",
    content: "⚔️ NEUVAINE À SAINT MICHEL ARCHANGE ⚔️\n\nLa Paroisse Saint-Michel Archange vous invite à participer à une neuvaine de prière et de combat spirituel :\n\n📅 Du 21 au 29 novembre 2025\n⏰ Chaque soir à 18h30\n📍 Église Saint-Michel Archange, Akpakpa\n\n🛡️ THÈME : \"Saint Michel, défendez-nous dans le combat\"\n\n🙏 INTENTIONS DE PRIÈRE :\n\n1️⃣ Protection contre les forces du mal\n2️⃣ Paix dans nos familles\n3️⃣ Conversion des pécheurs\n4️⃣ Guérison des malades\n5️⃣ Sécurité dans notre pays\n6️⃣ Force pour résister aux tentations\n7️⃣ Vocations sacerdotales et religieuses\n8️⃣ Unité de l'Église\n9️⃣ Action de grâce pour les bienfaits reçus\n\n📖 DÉROULEMENT QUOTIDIEN :\n\n• Chapelet\n• Prière à Saint Michel Archange\n• Enseignement biblique (15 min)\n• Temps d'adoration\n• Bénédiction finale\n\n✨ Apportez vos chapelets et vos intentions personnelles !\n\n\"Saint Michel Archange, défendez-nous dans le combat ; soyez notre secours contre la malice et les embûches du démon.\"\n\nTous sont les bienvenus ! Venez en famille !\n\nContact : Père Mathieu DOSSA - 📞 +229 97 45 32 18\n\n#Neuvaine #SaintMichel #Prière #CombatSpirituel",
    image: "https://images.unsplash.com/photo-1488998427799-e3362cec87c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: {
      pray: 567,
      amen: 423,
      love: 189
    },
    comments: [
      {
        id: 6,
        author: {
          name: "Élisabeth TOGNON",
          avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150",
          isParishioner: true
        },
        content: "Merci mon Père ! Notre groupe de prière sera présent chaque soir. Saint Michel, priez pour nous ! ⚔️🙏",
        timestamp: "Il y a 4 heures",
        reactions: 34
      }
    ],
    shares: 156,
    views: 2234
  },
  {
    id: 4,
    author: {
      name: "Paroisse Sacré-Cœur de Jésus",
      type: "parish",
      logo: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=200",
      location: "Cadjèhoun, Cotonou",
      verified: true
    },
    category: "teaching",
    timestamp: "Il y a 12 heures",
    title: "Catéchèse pour Adultes - Cycle de l'Avent",
    content: "📚 CATÉCHÈSE POUR ADULTES - TEMPS DE L'AVENT 📚\n\nLa Paroisse Sacré-Cœur lance un cycle de formation biblique et théologique pour approfondir notre foi durant l'Avent :\n\n📅 Tous les mercredis de novembre et décembre\n⏰ 19h00 - 20h30\n📍 Salle paroissiale Sacré-Cœur, Cadjèhoun\n\n📖 PROGRAMME DES ENSEIGNEMENTS :\n\n🗓️ Mercredi 6 novembre : \"Les prophéties messianiques\"\nIntervenant : Père Jean-Claude HOUNNOU\n\n🗓️ Mercredi 13 novembre : \"Marie dans le mystère de l'Avent\"\nIntervenante : Sœur Thérèse AZONHIHO\n\n🗓️ Mercredi 20 novembre : \"Jean-Baptiste, précurseur du Christ\"\nIntervenant : Diacre Pascal GBAGUIDI\n\n🗓️ Mercredi 27 novembre : \"Le sens liturgique de l'Avent\"\nIntervenant : Père Vincent HOUNSOU\n\n🗓️ Mercredi 4 décembre : \"Se préparer à accueillir le Sauveur\"\nIntervenant : Père Augustin AKPLOGAN\n\n🗓️ Mercredi 11 décembre : \"La crèche, école de contemplation\"\nIntervenante : Agnès ZINSOU (théologienne)\n\n🗓️ Mercredi 18 décembre : \"Vivre Noël en famille chrétienne\"\nIntervenant : Couple KPONTON (conseillers conjugaux)\n\n💡 MÉTHODE :\n• Enseignement (45 min)\n• Échange et questions (30 min)\n• Prière commune (15 min)\n\n📋 INSCRIPTION GRATUITE mais recommandée\nPour préparer le matériel pédagogique\n\n📞 Contact : Secrétariat paroissial - +229 21 33 18 92\n📧 Email : sacrecoeur.cotonou@gmail.com\n\n📖 Documents et supports seront fournis\n☕ Café d'accueil à partir de 18h45\n\n\"Que votre foi grandisse dans la connaissance !\" - Col 1:10\n\n#Catéchèse #Formation #Avent #Foi #Enseignement",
    reactions: {
      pray: 178,
      amen: 234,
      love: 145
    },
    comments: [
      {
        id: 7,
        author: {
          name: "David KPONTON",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
          isParishioner: true
        },
        content: "Excellente initiative ! J'ai vraiment besoin d'approfondir ma foi. Je m'inscris dès aujourd'hui ! 📖🙏",
        timestamp: "Il y a 10 heures",
        reactions: 19
      },
      {
        id: 8,
        author: {
          name: "Martine DEGBOE",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
          isParishioner: true
        },
        content: "Est-ce que les séances seront enregistrées pour ceux qui ne peuvent pas se déplacer tous les mercredis ?",
        timestamp: "Il y a 8 heures",
        reactions: 7
      }
    ],
    shares: 67,
    views: 1345
  },
  {
    id: 5,
    author: {
      name: "Paroisse Saint-Paul Apôtre",
      type: "parish",
      logo: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200",
      location: "Gbégamey, Cotonou",
      verified: true
    },
    category: "urgent",
    timestamp: "Il y a 2 heures",
    title: "🔴 URGENCE - Collecte pour famille sinistrée",
    content: "🆘 APPEL URGENT À LA SOLIDARITÉ 🆘\n\nChers frères et sœurs,\n\nLa famille ALLADAYÈ, membres actifs de notre paroisse, a été victime d'un incendie cette nuit qui a entièrement détruit leur maison à Gbégamey. Par la grâce de Dieu, aucune perte humaine n'est à déplorer, mais ils ont tout perdu : vêtements, meubles, documents, vivres...\n\n👨‍👩‍👧‍👦 FAMILLE CONCERNÉE :\n• Père : Joseph ALLADAYÈ (catéchiste)\n• Mère : Hortense ALLADAYÈ (membre ACF)\n• 5 enfants (âgés de 3 à 14 ans)\n\n🙏 BESOINS URGENTS :\n\n✅ Vêtements (tous âges et tailles)\n✅ Chaussures\n✅ Literie (matelas, draps, couvertures)\n✅ Ustensiles de cuisine\n✅ Vivres (riz, huile, pâtes...)\n✅ Produits d'hygiène\n✅ Fournitures scolaires\n✅ Dons financiers pour relogement\n\n📍 POINTS DE COLLECTE (dès maintenant) :\n\n🏛️ Presbytère Saint-Paul (24h/24)\n📍 Secrétariat paroissial (8h-18h)\n📍 Domicile Père Jean-Baptiste SOGLO\n\n💰 DONS FINANCIERS :\n\nCompte MTN : +229 97 XX XX XX\nCompte Moov : +229 96 XX XX XX\nCCP : XXXX-XXXX-XXXX\n\nLibellé : \"Solidarité Famille ALLADAYÈ\"\n\n⏰ URGENCE : Les dons sont nécessaires DÈS AUJOURD'HUI\n\nLa famille est actuellement hébergée provisoirement par des paroissiens mais ils ont besoin de notre aide immédiate.\n\n\"Ce que vous avez fait au plus petit d'entre les miens, c'est à moi que vous l'avez fait.\" - Mt 25:40\n\n🙏 Prions aussi pour eux et faisons preuve de charité fraternelle.\n\nMerci pour votre générosité !\n\nPère Jean-Baptiste SOGLO\nCuré de la Paroisse Saint-Paul\n📞 +229 97 23 45 67\n\n#Urgence #Solidarité #Charité #Entraide",
    reactions: {
      pray: 789,
      amen: 456,
      love: 623
    },
    comments: [
      {
        id: 9,
        author: {
          name: "Brigitte SAGBO",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
          isParishioner: true
        },
        content: "Mon Dieu quelle tragédie ! Je prépare des cartons dès ce soir. Courage à la famille ALLADAYÈ ! On est avec vous ! ❤️🙏",
        timestamp: "Il y a 1 heure",
        reactions: 45
      },
      {
        id: 10,
        author: {
          name: "Léonie ADJOVI",
          avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
          isParishioner: true
        },
        content: "La Légion de Marie organise une collecte spéciale dimanche après la messe. Nous mobilisons toutes nos sœurs ! 💙",
        timestamp: "Il y a 45 min",
        reactions: 38
      }
    ],
    shares: 234,
    views: 4567,
    pinned: true
  },
  {
    id: 6,
    author: {
      name: "Archidiocèse de Cotonou",
      type: "archdiocese",
      logo: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=200",
      verified: true
    },
    category: "news",
    timestamp: "Hier à 14h30",
    title: "Communiqué : Ordination Sacerdotale du 14 Novembre",
    content: "📢 COMMUNIQUÉ OFFICIEL DE L'ARCHIDIOCÈSE 📢\n\n✝️ ORDINATION SACERDOTALE ✝️\n\nSon Excellence Mgr Antoine GANYÉ, Archevêque de Cotonou, a la joie d'annoncer l'ordination sacerdotale de :\n\n🙏 Frère Sébastien AZONWADE\nDiacre de l'Archidiocèse de Cotonou\n\n📅 DATE : Samedi 14 novembre 2025\n⏰ HEURE : 10h00 précises\n📍 LIEU : Cathédrale Notre-Dame de Miséricorde, Cotonou\n\n📋 PROGRAMME DE LA CÉLÉBRATION :\n\n09h00 - Accueil et installation\n10h00 - Début de la célébration eucharistique\n10h30 - Rite d'ordination\n12h00 - Fin de la messe\n12h30 - Photo de famille (parvis de la cathédrale)\n\n👨‍👩‍👧‍👦 INVITATION :\n\nToute la communauté diocésaine est cordialement invitée à participer à cette célébration et à soutenir par sa présence et sa prière notre nouveau prêtre.\n\nLes paroisses sont invitées à organiser le transport pour leurs fidèles.\n\n🎉 PREMIÈRE MESSE DU NOUVEAU PRÊTRE :\n\nLe Père Sébastien AZONWADE célébrera sa première messe le dimanche 15 novembre à 9h00 dans sa paroisse d'origine, Saint-Michel Archange (Akpakpa).\n\nUne réception suivra dans la salle paroissiale.\n\n🙏 PRIONS POUR LES VOCATIONS :\n\nProfitons de cette ordination pour intensifier nos prières pour les vocations sacerdotales et religieuses dans notre archidiocèse.\n\n\"Vous ne m'avez pas choisi, c'est moi qui vous ai choisis et établis afin que vous alliez, que vous portiez du fruit, et que votre fruit demeure.\" - Jean 15:16\n\nPour plus d'informations :\n☎️ Chancellerie : +229 21 31 25 00\n📧 chancellerie@archidiocese-cotonou.org\n\n+ Antoine GANYÉ\nArchevêque de Cotonou\n\n#Ordination #Vocation #NouveuPrêtre #Joie",
    reactions: {
      pray: 612,
      amen: 789,
      love: 534
    },
    comments: [
      {
        id: 11,
        author: {
          name: "Sœur Marie-Claire",
          avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150",
          isParishioner: true
        },
        content: "Alléluia ! Rendons grâce au Seigneur pour ce don ! Prions pour que d'autres jeunes répondent à l'appel ! 🙏✨",
        timestamp: "Hier à 15h00",
        reactions: 56
      }
    ],
    shares: 178,
    views: 3456
  },
  {
    id: 7,
    author: {
      name: "Paroisse Sainte-Rita",
      type: "parish",
      logo: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=200",
      location: "Godomey, Cotonou",
      verified: true
    },
    category: "event",
    timestamp: "Hier à 10h00",
    title: "Pèlerinage Marial - Sanctuaire d'Arigbo",
    content: "🌹 PÈLERINAGE MARIAL À ARIGBO 🌹\n\nLa Paroisse Sainte-Rita organise un pèlerinage au Sanctuaire Marial d'Arigbo :\n\n📅 Samedi 23 novembre 2025\n🚌 Départ : 6h00 précises (parking de la paroisse)\n🏛️ Retour : 18h00 environ\n\n🙏 PROGRAMME DE LA JOURNÉE :\n\n06h00 - Départ en car (prière du chapelet en route)\n08h30 - Arrivée au Sanctuaire\n09h00 - Chemin de croix\n10h30 - Messe solennelle\n12h00 - Repas partagé\n14h00 - Chapelet et prières mariales\n15h30 - Adoration du Saint-Sacrement\n16h30 - Départ du sanctuaire\n\n💰 PARTICIPATION : 3 000 FCFA / personne\n(Transport + offrande au sanctuaire)\n\n📋 À PRÉVOIR :\n• Chapelet\n• Casquette / Parapluie\n• Eau\n• Repas de midi (nous partagerons)\n• Tenue décente\n\n👥 PLACES LIMITÉES : 50 pèlerins\nInscription avant le 18 novembre\n\n✍️ INSCRIPTION :\nSecrétariat paroissial (lundi-samedi 8h-17h)\nOu auprès de Sœur Agnès : +229 96 78 45 23\n\n🌹 \"Je suis l'Immaculée Conception\"\n\nVenez confier vos intentions à Notre-Dame d'Arigbo !\n\n#Pèlerinage #Marie #Arigbo #SainteRita #Prière",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: {
      pray: 345,
      amen: 234,
      love: 456
    },
    comments: [],
    shares: 89,
    views: 1678
  },
  {
    id: 8,
    author: {
      name: "Paroisse Saint-Joseph Artisan",
      type: "parish",
      logo: "https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?w=200",
      location: "Fidjrossè, Cotonou",
      verified: true
    },
    category: "announcement",
    timestamp: "Il y a 2 jours",
    title: "Lancement de la Pastorale des Jeunes - Nouvelle Saison",
    content: "🔥 PASTORALE DES JEUNES - NOUVELLE SAISON 2025 🔥\n\nLa Paroisse Saint-Joseph Artisan relance sa Pastorale des Jeunes avec un nouveau dynamisme !\n\n🎯 THÈME DE L'ANNÉE : \"Jeunes, levez-vous ! Vous êtes l'espérance de l'Église\"\n\n📅 RÉUNION DE LANCEMENT :\nDimanche 10 novembre 2025\n15h00 - 18h00\nSalle paroissiale Saint-Joseph\n\n🎤 PROGRAMME DU LANCEMENT :\n\n15h00 - Accueil et louange\n15h30 - Mot du Curé\n15h45 - Présentation de la vision\n16h15 - Témoignages de jeunes\n16h45 - Ateliers thématiques\n17h30 - Prière et engagement\n18h00 - Pot de l'amitié\n\n🎯 ACTIVITÉS PRÉVUES (2025-2026) :\n\n📖 Tous les dimanches 15h-17h :\n• Formation biblique\n• Groupes de partage\n• Louange et adoration\n\n🎉 Activités mensuelles :\n• Sorties fraternelles\n• Actions caritatives\n• Soirées de prière\n• Tournois sportifs\n• Veillées de louange\n\n⛰️ Grands événements :\n• Retraite spirituelle (janvier)\n• Camp de jeunes (août)\n• Participation au Festival diocésain\n• Pèlerinage des jeunes\n\n👥 QUI PEUT REJOINDRE ?\nTous les jeunes de 16 à 35 ans\nCélibataires, fiancés, jeunes couples\n\n🎁 INSCRIPTION GRATUITE\n\nContacts :\nPère Grégoire AKOWANOU (Aumônier) : +229 97 XX XX XX\nÉric AGBESSI (Coordinateur) : +229 96 XX XX XX\n\n\"Ne laisse personne mépriser ta jeunesse, mais sois un exemple pour les croyants.\" - 1 Tim 4:12\n\nON COMPTE SUR VOUS ! 🔥🙏\n\n#JeunesseCatholique #PastoraleDesJeunes #Foi #Espoir #Église",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: {
      pray: 289,
      amen: 345,
      love: 412
    },
    comments: [
      {
        id: 12,
        author: {
          name: "Rachelle DOSSOU",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
          isParishioner: true
        },
        content: "Enfin ! On attendait ça depuis longtemps ! Je vais mobiliser tous mes amis. On sera là dimanche ! 🔥🙏",
        timestamp: "Il y a 1 jour",
        reactions: 23
      }
    ],
    shares: 134,
    views: 2345
  }
];

export const categoryConfig = {
  announcement: {
    label: "Annonce",
    color: "blue",
    icon: "📢"
  },
  event: {
    label: "Événement",
    color: "purple",
    icon: "📅"
  },
  prayer: {
    label: "Prière",
    color: "pink",
    icon: "🙏"
  },
  teaching: {
    label: "Enseignement",
    color: "green",
    icon: "📖"
  },
  news: {
    label: "Actualité",
    color: "amber",
    icon: "📰"
  },
  urgent: {
    label: "Urgent",
    color: "red",
    icon: "🆘"
  }
};
