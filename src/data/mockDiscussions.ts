/**
 * Données mockées pour la page Discussions
 * À remplacer par l'API backend lors de l'intégration
 */

export const mockPosts = [
  {
    id: 1,
    author: {
      name: "Mgr Antoine GANYÉ",
      role: "Archevêque de Cotonou",
      avatar: "https://images.unsplash.com/photo-1544151844-7f8a2468a651?w=150"
    },
    timestamp: "Il y a 2 heures",
    content: "Chers frères et sœurs en Christ,\n\nEn ce temps de l'Avent, je vous invite à méditer sur l'importance de la préparation spirituelle. La venue du Seigneur nous appelle à renouveler notre foi et à ouvrir nos cœurs à sa grâce.\n\nQue cette période soit pour chacun de vous un temps de conversion et de joie profonde. Prions ensemble pour que notre diocèse rayonne de la lumière du Christ.\n\n🙏 Que Dieu vous bénisse tous !\n\n#Avent #Foi #Prière",
    image: "https://images.unsplash.com/photo-1544202781-14e6d4f7d82e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: [
      { type: 'pray', count: 234, userReacted: true },
      { type: 'love', count: 189 },
      { type: 'amen', count: 156 }
    ],
    comments: [
      {
        id: 1,
        author: {
          name: "Marie Koffi",
          role: "Paroissienne - Cathédrale Notre-Dame",
          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
        },
        content: "Merci Monseigneur pour ce message inspirant. Que Dieu vous bénisse et vous garde en bonne santé ! 🙏",
        timestamp: "Il y a 1 heure",
        reactions: [{ type: 'like', count: 12 }]
      },
      {
        id: 2,
        author: {
          name: "Père Jean-Baptiste SOGLO",
          role: "Curé de la Paroisse Saint-Paul",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
        },
        content: "Amen ! Que l'Esprit Saint nous guide dans cette période de préparation. Merci Excellence pour votre guidance pastorale.",
        timestamp: "Il y a 45 minutes",
        reactions: [{ type: 'pray', count: 8 }, { type: 'amen', count: 5 }]
      },
      {
        id: 3,
        author: {
          name: "Sophie AGOSSOU",
          role: "Membre de la chorale diocésaine",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
        },
        content: "Ce message tombe à point nommé. Prions pour que nos cœurs soient vraiment prêts à accueillir le Seigneur. 🕊️",
        timestamp: "Il y a 30 minutes",
        reactions: [{ type: 'love', count: 6 }]
      }
    ],
    shares: 45
  },
  {
    id: 2,
    author: {
      name: "Sœur Thérèse AZONHIHO",
      role: "Communauté des Sœurs de la Charité",
      avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150"
    },
    timestamp: "Il y a 5 heures",
    content: "🙏 INVITATION À LA PRIÈRE DU ROSAIRE 🙏\n\nChers frères et sœurs,\n\nNous vous invitons à nous rejoindre ce vendredi 6 novembre à 18h à la cathédrale Notre-Dame pour la récitation du chapelet.\n\nIntentions de prière :\n✝️ Pour la paix dans le monde\n✝️ Pour l'unité de notre Église\n✝️ Pour les vocations sacerdotales et religieuses\n✝️ Pour les malades et les personnes en détresse\n\nTous sont les bienvenus ! Venez nombreux avec vos chapelets. 🌹\n\n\"Là où deux ou trois sont réunis en mon nom, je suis au milieu d'eux\" - Mt 18:20",
    reactions: [
      { type: 'pray', count: 145 },
      { type: 'love', count: 67 },
      { type: 'amen', count: 43 }
    ],
    comments: [
      {
        id: 4,
        author: {
          name: "Gérard HOUNGBEDJI",
          role: "Paroissien - Saint-Michel Archange",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
        },
        content: "Merci ma Sœur ! Je serai là avec ma famille. Que le Seigneur exauce nos prières 🙏",
        timestamp: "Il y a 3 heures",
        reactions: [{ type: 'like', count: 4 }]
      },
      {
        id: 5,
        author: {
          name: "Père Mathieu DOSSA",
          role: "Vicaire - Paroisse Sacré-Cœur",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
        },
        content: "Belle initiative ! Je mobilise les fidèles de ma paroisse. À vendredi ! 🕊️",
        timestamp: "Il y a 2 heures",
        reactions: [{ type: 'pray', count: 7 }]
      }
    ],
    shares: 23
  },
  {
    id: 3,
    author: {
      name: "Père Augustin AKPLOGAN",
      role: "Aumônier de l'Université",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150"
    },
    timestamp: "Il y a 8 heures",
    content: "📚 RÉFLEXION DU JOUR - La Parabole du Semeur 📚\n\nFrères et sœurs, méditons ensemble sur Matthieu 13:1-23.\n\nLe semeur sort pour semer... Certains grains tombent sur le chemin, d'autres sur les pierres, d'autres parmi les ronces, et d'autres enfin dans la bonne terre.\n\n❓ Questions pour notre réflexion personnelle :\n\n1. Quel type de terrain suis-je pour la Parole de Dieu ?\n2. Qu'est-ce qui empêche la Parole de porter du fruit dans ma vie ?\n3. Comment puis-je préparer mon cœur à être une bonne terre ?\n\nPartagez vos réflexions en commentaire ! Ensemble, grandissons dans la foi. 🌱\n\n#ParoleDeDieu #Méditation #CroissanceSpirituelle",
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: [
      { type: 'pray', count: 98 },
      { type: 'love', count: 76 },
      { type: 'like', count: 54 }
    ],
    comments: [
      {
        id: 6,
        author: {
          name: "Élisabeth TOGNON",
          role: "Catéchiste",
          avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150"
        },
        content: "Merci Père pour cette belle réflexion ! Pour moi, les distractions du monde moderne sont comme les ronces qui étouffent la Parole. Je dois faire plus d'efforts pour créer des moments de silence et de prière. 🙏",
        timestamp: "Il y a 6 heures",
        reactions: [{ type: 'like', count: 15 }, { type: 'pray', count: 8 }]
      },
      {
        id: 7,
        author: {
          name: "David KPONTON",
          role: "Jeune de la Pastorale des Jeunes",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
        },
        content: "Cette parabole me touche profondément. Je veux être cette bonne terre qui porte du fruit au centuple. Prions les uns pour les autres frères et sœurs ! 🌾",
        timestamp: "Il y a 5 heures",
        reactions: [{ type: 'amen', count: 12 }]
      },
      {
        id: 8,
        author: {
          name: "Père Augustin AKPLOGAN",
          role: "Aumônier de l'Université",
          avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150"
        },
        content: "Merci pour vos belles réflexions Élisabeth et David ! C'est exactement cela : reconnaître nos obstacles et avoir soif de porter du fruit. Que Dieu vous bénisse ! 🙏",
        timestamp: "Il y a 4 heures",
        reactions: [{ type: 'love', count: 9 }]
      }
    ],
    shares: 31
  },
  {
    id: 4,
    author: {
      name: "Léonie ADJOVI",
      role: "Responsable de la Légion de Marie",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"
    },
    timestamp: "Il y a 12 heures",
    content: "💙 TÉMOIGNAGE DE FOI 💙\n\nJe veux partager avec vous comment Marie, notre Mère, a transformé ma vie.\n\nIl y a 3 ans, j'étais dans une période très difficile : problèmes de santé, difficultés financières, solitude... Je me sentais abandonnée.\n\nUn jour, une sœur de ma paroisse m'a invitée à rejoindre la Légion de Marie. J'ai hésité, mais quelque chose m'a poussée à y aller.\n\nPetit à petit, à travers le chapelet quotidien, les visites aux malades, et la fraternité avec mes sœurs et frères légionnaires, j'ai retrouvé la paix et la joie.\n\nAujourd'hui, je suis guérie, mes difficultés sont derrière moi, et surtout, j'ai découvert que je n'étais jamais seule : Marie était toujours là.\n\n🌹 Si vous traversez des épreuves, confiez-vous à Notre-Dame. Elle ne nous abandonne jamais.\n\n\"Ne crains pas, Marie, car tu as trouvé grâce auprès de Dieu\" - Luc 1:30\n\n#Témoignage #LégionDeMarie #NotreDame #Foi",
    reactions: [
      { type: 'love', count: 203 },
      { type: 'pray', count: 167 },
      { type: 'amen', count: 89 }
    ],
    comments: [
      {
        id: 9,
        author: {
          name: "Père Vincent HOUNSOU",
          role: "Curé - Paroisse Sainte-Rita",
          avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150"
        },
        content: "Quel beau témoignage Léonie ! Marie est vraiment notre Mère et notre refuge. Merci de partager cela, ça va encourager beaucoup de personnes. 🌹🙏",
        timestamp: "Il y a 10 heures",
        reactions: [{ type: 'love', count: 18 }]
      },
      {
        id: 10,
        author: {
          name: "Martine DEGBOE",
          role: "Paroissienne",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
        },
        content: "Merci pour ce témoignage qui me touche beaucoup. Je traverse moi aussi une période difficile et ton message me donne de l'espoir. Je vais me confier davantage à Marie. Prie pour moi stp 🙏💙",
        timestamp: "Il y a 8 heures",
        reactions: [{ type: 'pray', count: 24 }]
      },
      {
        id: 11,
        author: {
          name: "Léonie ADJOVI",
          role: "Responsable de la Légion de Marie",
          avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"
        },
        content: "Chère Martine, je prie pour toi ma sœur ! N'hésite pas à venir nous rejoindre à la Légion de Marie, nous nous réunissons tous les mercredis à 17h à la paroisse Saint-Michel. Tu es la bienvenue ! 🌹",
        timestamp: "Il y a 7 heures",
        reactions: [{ type: 'love', count: 16 }]
      }
    ],
    shares: 56
  },
  {
    id: 5,
    author: {
      name: "Diacre Pascal GBAGUIDI",
      role: "Diacre permanent - Archidiocèse de Cotonou",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150"
    },
    timestamp: "Il y a 15 heures",
    content: "🎉 ANNONCE JOYEUSE ! 🎉\n\nAprès 6 ans de formation au Grand Séminaire, notre frère Sébastien AZONWADE sera ordonné prêtre le samedi 14 novembre 2025 à 10h à la Cathédrale Notre-Dame de Cotonou.\n\nC'est une grande joie pour notre diocèse d'accueillir un nouveau serviteur du Christ !\n\n📅 Détails de la célébration :\n• Date : Samedi 14 novembre 2025\n• Heure : 10h00\n• Lieu : Cathédrale Notre-Dame de Cotonou\n• Ordination présidée par Mgr Antoine GANYÉ\n\nToute la communauté diocésaine est invitée ! Venons nombreux soutenir notre nouveau prêtre par notre présence et nos prières.\n\n🙏 Prions pour lui et pour toutes les vocations sacerdotales !\n\n\"Vous ne m'avez pas choisi, c'est moi qui vous ai choisis\" - Jean 15:16\n\n#Ordination #Vocation #NouveanPrêtre #Joie",
    image: "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: [
      { type: 'amen', count: 312 },
      { type: 'pray', count: 278 },
      { type: 'love', count: 245 }
    ],
    comments: [
      {
        id: 12,
        author: {
          name: "Sœur Marie-Claire",
          role: "Religieuse - Filles de la Charité",
          avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150"
        },
        content: "Alléluia ! Quelle belle nouvelle ! Prions pour que le Seigneur suscite encore plus de vocations dans notre diocèse. 🙏✨",
        timestamp: "Il y a 13 heures",
        reactions: [{ type: 'amen', count: 28 }]
      },
      {
        id: 13,
        author: {
          name: "Jean ADANDÉ",
          role: "Servant d'autel - Paroisse Saint-Paul",
          avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=150"
        },
        content: "Félicitations frère Sébastien ! Que Dieu te bénisse dans ton ministère. Tu es un exemple pour nous les jeunes ! 🙏",
        timestamp: "Il y a 12 heures",
        reactions: [{ type: 'like', count: 19 }]
      },
      {
        id: 14,
        author: {
          name: "Madeleine KOSSOU",
          role: "Maman chrétienne",
          avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150"
        },
        content: "Que le Seigneur le comble de grâces ! Je serai présente avec ma famille. Prions aussi pour mon fils qui discerne une vocation religieuse. 🙏",
        timestamp: "Il y a 10 heures",
        reactions: [{ type: 'pray', count: 34 }]
      }
    ],
    shares: 89
  },
  {
    id: 6,
    author: {
      name: "Père Grégoire AKOWANOU",
      role: "Responsable de la Pastorale des Jeunes",
      avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=150"
    },
    timestamp: "Il y a 1 jour",
    content: "🎸 FESTIVAL DE LA JEUNESSE CATHOLIQUE 2025 🎸\n\nLes jeunes de l'archidiocèse, on a besoin de VOUS !\n\nThème : \"Jeunes, Levez-vous ! Vous êtes l'Espérance de l'Église\"\n\n📅 Du 18 au 20 décembre 2025\n📍 Centre Jean-Paul II, Cotonou\n\nAu programme :\n✨ Louange et adoration\n🎤 Témoignages inspirants\n📖 Enseignements bibliques\n🏐 Activités sportives\n🎭 Spectacles et talents\n🍕 Moments de convivialité\n⛪ Messe de clôture avec l'Archevêque\n\n💰 Participation : 5 000 FCFA (hébergement et repas inclus)\n\n📝 Inscriptions : lien dans la bio ou contactez votre responsable paroissial\n\n⏰ Date limite : 10 décembre 2025\n\nOn compte sur vous ! Venez vivre une expérience unique avec le Christ ! 🔥\n\n#JeunesseCarholique #Festival #Foi #Espoir",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: [
      { type: 'love', count: 456 },
      { type: 'like', count: 389 },
      { type: 'pray', count: 201 }
    ],
    comments: [
      {
        id: 15,
        author: {
          name: "Éric AGBESSI",
          role: "Jeune - Renouveau Charismatique",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
        },
        content: "Trop hâte Père ! Je m'inscris dès maintenant. L'année dernière c'était incroyable ! 🔥🙏",
        timestamp: "Il y a 20 heures",
        reactions: [{ type: 'like', count: 23 }]
      },
      {
        id: 16,
        author: {
          name: "Rachelle DOSSOU",
          role: "Coordinatrice - Groupe de jeunes Saint-Joseph",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
        },
        content: "Notre groupe sera au complet ! On va mobiliser un maximum de jeunes. Merci Père pour cette belle initiative ! 🎉",
        timestamp: "Il y a 18 heures",
        reactions: [{ type: 'love', count: 31 }]
      },
      {
        id: 17,
        author: {
          name: "Père Grégoire AKOWANOU",
          role: "Responsable de la Pastorale des Jeunes",
          avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=150"
        },
        content: "Super Éric et Rachelle ! Faites passer le message au maximum. Cette année on vise 500 participants ! 🎯🔥",
        timestamp: "Il y a 16 heures",
        reactions: [{ type: 'like', count: 18 }]
      }
    ],
    shares: 124
  },
  {
    id: 7,
    author: {
      name: "Colette ASSOGBA",
      role: "Membre - Action Catholique des Femmes",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
    },
    timestamp: "Il y a 1 jour",
    content: "💝 COLLECTE POUR LES FAMILLES DANS LE BESOIN 💝\n\nChères sœurs et frères,\n\nL'Action Catholique des Femmes organise une grande collecte de vivres et de vêtements pour aider les familles défavorisées de notre diocèse en cette période difficile.\n\nNous acceptons :\n✅ Riz, huile, pâtes, conserves\n✅ Vêtements pour enfants et adultes (propres et en bon état)\n✅ Produits d'hygiène\n✅ Fournitures scolaires\n✅ Dons financiers\n\n📍 Points de collecte :\n• Cathédrale Notre-Dame (secrétariat)\n• Paroisse Saint-Paul\n• Paroisse Sacré-Cœur\n• Paroisse Saint-Michel\n\n📅 Du 5 au 15 novembre 2025\n\n\"Ce que vous avez fait au plus petit d'entre les miens, c'est à moi que vous l'avez fait\" - Matthieu 25:40\n\nMerci pour votre générosité ! 🙏❤️\n\n#Solidarité #Charité #Partage #Amour",
    reactions: [
      { type: 'love', count: 289 },
      { type: 'pray', count: 156 },
      { type: 'like', count: 134 }
    ],
    comments: [
      {
        id: 18,
        author: {
          name: "Brigitte SAGBO",
          role: "Bienfaitrice",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
        },
        content: "Belle initiative ! Je vais préparer des cartons de vivres et de vêtements. Où puis-je les déposer exactement à la Cathédrale ? 💝",
        timestamp: "Il y a 22 heures",
        reactions: [{ type: 'love', count: 12 }]
      },
      {
        id: 19,
        author: {
          name: "Colette ASSOGBA",
          role: "Membre - Action Catholique des Femmes",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
        },
        content: "Merci Brigitte ! Tu peux les déposer au secrétariat de la Cathédrale du lundi au samedi entre 8h et 17h. Que Dieu te bénisse ! 🙏",
        timestamp: "Il y a 20 heures",
        reactions: [{ type: 'like', count: 8 }]
      }
    ],
    shares: 67
  },
  {
    id: 8,
    author: {
      name: "Père Clément HOUNKANRIN",
      role: "Curé - Paroisse Saint-Pierre",
      avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=150"
    },
    timestamp: "Il y a 2 jours",
    content: "🕊️ DEMANDE DE PRIÈRE URGENTE 🕊️\n\nChers frères et sœurs,\n\nJe vous demande de vous unir à moi dans la prière pour notre frère Joseph ALLADAYÈ qui est gravement malade et hospitalisé à l'hôpital CNHU depuis hier.\n\nJoseph est un membre actif de notre paroisse, un homme de foi et de service. Il a besoin de nos prières en ce moment difficile.\n\nPrions particulièrement :\n🙏 Pour sa guérison complète\n🙏 Pour le réconfort de sa famille\n🙏 Pour la sagesse des médecins\n🙏 Pour la paix dans son cœur\n\nJe vous invite à réciter un Je vous salue Marie et à allumer une bougie pour lui.\n\n\"La prière fervente du juste a beaucoup de pouvoir\" - Jacques 5:16\n\nMerci pour votre soutien fraternel. 🕯️\n\n#Prière #Intercession #Guérison #Solidarité",
    reactions: [
      { type: 'pray', count: 567 },
      { type: 'love', count: 234 },
      { type: 'amen', count: 189 }
    ],
    comments: [
      {
        id: 20,
        author: {
          name: "Hortense KOUDANOU",
          role: "Amie de la famille",
          avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150"
        },
        content: "Je prie pour frère Joseph et sa famille. Que le Seigneur le touche de sa main guérisseuse. 🙏🕊️",
        timestamp: "Il y a 1 jour",
        reactions: [{ type: 'pray', count: 45 }]
      },
      {
        id: 21,
        author: {
          name: "Communauté du Sacré-Cœur",
          role: "Groupe de prière",
          avatar: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=150"
        },
        content: "Notre groupe de prière s'unit à vous. Nous prierons pour Joseph lors de notre réunion de demain soir. Force et courage à la famille ! ❤️🙏",
        timestamp: "Il y a 1 jour",
        reactions: [{ type: 'love', count: 38 }]
      },
      {
        id: 22,
        author: {
          name: "Père Clément HOUNKANRIN",
          role: "Curé - Paroisse Saint-Pierre",
          avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=150"
        },
        content: "Merci à tous pour vos prières ! Bonne nouvelle : Joseph va mieux ce matin. Les médecins sont optimistes. Continuons à prier ! 🙏✨",
        timestamp: "Il y a 20 heures",
        reactions: [{ type: 'amen', count: 89 }, { type: 'love', count: 67 }]
      }
    ],
    shares: 98
  },
  {
    id: 9,
    author: {
      name: "Yves AKPAKI",
      role: "Animateur - Groupe Biblique Diocésain",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
    },
    timestamp: "Il y a 2 jours",
    content: "📖 VERSET DU JOUR 📖\n\n\"Car Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse pas, mais qu'il ait la vie éternelle.\"\n\n- Jean 3:16 📕\n\n💭 RÉFLEXION :\n\nCe verset est au cœur de notre foi. L'amour de Dieu pour nous est si grand qu'il a donné ce qu'il avait de plus précieux : son Fils unique, Jésus-Christ.\n\nAujourd'hui, prenons un moment pour méditer sur cet amour infini :\n\n• Dieu nous aime TELS QUE NOUS SOMMES\n• Son amour n'a pas de conditions\n• Il veut notre bonheur éternel\n• Il nous offre la vie éternelle gratuitement\n\nQuestion pour la journée : Comment puis-je répondre à cet amour aujourd'hui ?\n\nBonne méditation à tous ! 🙏✨\n\n#ParoleDeDieu #Méditation #AmourDeDieu #Jean316",
    image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    reactions: [
      { type: 'love', count: 178 },
      { type: 'pray', count: 145 },
      { type: 'amen', count: 92 }
    ],
    comments: [
      {
        id: 23,
        author: {
          name: "Sylvie TOKPANOU",
          role: "Membre du groupe biblique",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
        },
        content: "Merci Yves pour ce rappel quotidien ! Ce verset me touche toujours autant. Je réponds à cet amour en aimant mon prochain aujourd'hui. 💙",
        timestamp: "Il y a 1 jour",
        reactions: [{ type: 'love', count: 14 }]
      },
      {
        id: 24,
        author: {
          name: "Pierre KIKI",
          role: "Paroissien",
          avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150"
        },
        content: "Amen ! Que cet amour nous pousse à vivre en vérité et en charité. Merci pour ces réflexions quotidiennes ! 🙏",
        timestamp: "Il y a 1 jour",
        reactions: [{ type: 'amen', count: 11 }]
      }
    ],
    shares: 43
  },
  {
    id: 10,
    author: {
      name: "Agnès ZINSOU",
      role: "Responsable - Chorale Notre-Dame",
      avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150"
    },
    timestamp: "Il y a 3 jours",
    content: "🎵 RÉPÉTITION DE CHORALE - PRÉPARATION DE L'AVENT 🎵\n\nChers choristes et futurs choristes,\n\nNous aurons une répétition spéciale ce samedi 7 novembre à 15h à la Cathédrale pour préparer les chants de l'Avent et de Noël.\n\nAu programme :\n🎶 \"Viens, Seigneur, ne tarde plus\"\n🎶 \"Ô viens, Emmanuel\"\n🎶 \"Préparez le chemin du Seigneur\"\n🎶 \"Minuit, Chrétiens\"\n🎶 \"Douce nuit, Sainte nuit\"\n\nTout le monde est le bienvenu ! Pas besoin de savoir lire la musique, juste avoir l'amour du chant et de la prière.\n\nApportez :\n✅ Votre bonne humeur\n✅ Une bouteille d'eau\n✅ Votre carnet de chants (si vous en avez)\n\n\"Chantez au Seigneur un chant nouveau !\" - Psaume 96:1\n\nÀ samedi ! 🎼🙏\n\n#Chorale #Avent #Noël #Musique #Louange",
    reactions: [
      { type: 'love', count: 123 },
      { type: 'like', count: 98 },
      { type: 'pray', count: 45 }
    ],
    comments: [
      {
        id: 25,
        author: {
          name: "Fernand GLÈLÈ",
          role: "Choriste",
          avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=150"
        },
        content: "Je serai là Agnès ! J'ai trop hâte de chanter \"Minuit Chrétiens\", c'est mon préféré ! 🎵😊",
        timestamp: "Il y a 2 jours",
        reactions: [{ type: 'like', count: 7 }]
      },
      {
        id: 26,
        author: {
          name: "Thérèse HOUNGAN",
          role: "Nouvelle venue",
          avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"
        },
        content: "Je voudrais bien rejoindre la chorale mais je suis timide et je chante mal 😅 Est-ce que c'est grave ?",
        timestamp: "Il y a 2 jours",
        reactions: [{ type: 'like', count: 5 }]
      },
      {
        id: 27,
        author: {
          name: "Agnès ZINSOU",
          role: "Responsable - Chorale Notre-Dame",
          avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150"
        },
        content: "Pas du tout Thérèse ! Viens samedi, tu verras qu'on forme une belle famille. Le plus important c'est ton cœur qui chante pour Dieu, pas la perfection ! 💙🎵",
        timestamp: "Il y a 2 jours",
        reactions: [{ type: 'love', count: 18 }]
      }
    ],
    shares: 29
  }
];
