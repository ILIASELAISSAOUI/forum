import {Post} from "../types/forum"

export const MOCK_POSTS: Post[] = [
    {
        id: 1,
        title: "Ma première acquisition LMNP : bilan après 1 an",
        content: "Salut la communauté ! Je partage avec vous mon retour d'expérience sur ma première acquisition en LMNP à Lyon. T2 de 45m², acheté 285k€, travaux 15k€, loué 950€/mois. Rentabilité nette : 8.2% la première année ! Les erreurs évitées grâce à vos conseils...",
        author: {
            name: "Marie Dubois",
            avatar: "👩‍💼",
            role: "Investisseuse",
            reputation: 245,
            followers: 89
        },
        category: "experiences",
        tags: ["LMNP", "Lyon", "Premier achat", "Bilan"],
        likes: 42,
        comments: 18,
        shares: 5,
        views: 234,
        timeAgo: "2h",
        isLiked: false,
        isBookmarked: false,
        hasMedia: true
    },
    {
        id: 2,
        title: "🔥 Opportunité rare : Immeuble de rapport 9% net à Bordeaux",
        content: "J'ai déniché cette pépite mais je ne peux pas me positionner. Immeuble 4 logements, 450k€, rentabilité 9% net après travaux estimés. Secteur en pleine gentrification. Qui est intéressé ? MP pour plus de détails...",
        author: {
            name: "Pierre Expert",
            avatar: "👨‍💻",
            role: "Expert certifié",
            reputation: 3240,
            followers: 567
        },
        category: "deals",
        tags: ["Bordeaux", "Immeuble", "9%", "Opportunité"],
        likes: 128,
        comments: 45,
        shares: 23,
        views: 1267,
        timeAgo: "4h",
        isLiked: true,
        isBookmarked: true,
        hasMedia: false
    },
    {
        id: 3,
        title: "Question : Négociation bancaire, vos techniques qui marchent ?",
        content: "Hello ! Je suis en pleine négociation avec 3 banques pour un financement à 85%. J'ai des offres entre 3.2% et 3.8%. Quelles sont vos meilleures techniques pour grappiller quelques points de base ? Apport 20%, revenus stables, premier investissement.",
        author: {
            name: "Sophie Laurent",
            avatar: "👩‍🎨",
            role: "Membre",
            reputation: 89,
            followers: 23
        },
        category: "questions",
        tags: ["Financement", "Négociation", "Banque", "Taux"],
        likes: 15,
        comments: 12,
        shares: 2,
        views: 189,
        timeAgo: "6h",
        isLiked: false,
        isBookmarked: false,
        hasMedia: false
    },
    {
        id: 4,
        title: "De 0 à 10 appartements en 3 ans : mon parcours",
        content: "Story time ! Il y a 3 ans j'étais locataire avec 0 bien immobilier. Aujourd'hui j'ai 10 appartements qui me rapportent 4500€/mois nets. Je partage ma stratégie, mes erreurs et surtout comment j'ai surmonté la peur du premier achat...",
        author: {
            name: "Thomas Success",
            avatar: "🏆",
            role: "Investisseur",
            reputation: 1856,
            followers: 234
        },
        category: "reussites",
        tags: ["Success Story", "Stratégie", "Motivation"],
        likes: 89,
        comments: 34,
        shares: 18,
        views: 567,
        timeAgo: "8h",
        isLiked: false,
        isBookmarked: true,
        hasMedia: true
    },
    {
        id: 5,
        title: "Débat : L'immobilier parisien est-il encore rentable en 2024 ?",
        content: "Avec les prix actuels (10k€/m² en moyenne), les taux qui remontent et la fiscalité qui se durcit, est-ce que l'investissement locatif parisien fait encore sens ? Je lance le débat ! Pour ma part je pense qu'il faut désormais regarder ailleurs...",
        author: {
            name: "Alexandre Débat",
            avatar: "🤔",
            role: "Analyste",
            reputation: 567,
            followers: 156
        },
        category: "debats",
        tags: ["Paris", "Rentabilité", "2024", "Débat"],
        likes: 67,
        comments: 78,
        shares: 12,
        views: 890,
        timeAgo: "1j",
        isLiked: false,
        isBookmarked: false,
        hasMedia: false
    },
    {
        id: 6,
        title: "Astuce : Comment j'ai réduit mes charges de copro de 30%",
        content: "Petite astuce qui peut vous faire économiser gros ! En devenant bénévole au conseil syndical et en renégociant 3 contrats (ascenseur, ménage, chauffage), j'ai fait baisser les charges de 180€ à 125€/mois. Méthode détaillée dans le post...",
        author: {
            name: "Julie Malin",
            avatar: "💡",
            role: "Gestionnaire",
            reputation: 445,
            followers: 78
        },
        category: "conseils",
        tags: ["Charges", "Copropriété", "Économies", "Astuce"],
        likes: 156,
        comments: 29,
        shares: 45,
        views: 445,
        timeAgo: "1j",
        isLiked: true,
        isBookmarked: true,
        hasMedia: false
    },
    {
        id: 7,
        title: "Help ! Locataire qui ne paie plus depuis 3 mois",
        content: "Situation compliquée... Mon locataire ne paie plus depuis octobre. J'ai envoyé commandement de payer, il promet mais rien ne vient. GLI qui traîne des pieds. Quelqu'un a déjà vécu ça ? Combien de temps ça peut durer ? Je stress un peu là...",
        author: {
            name: "Stress Proprio",
            avatar: "😰",
            role: "Propriétaire",
            reputation: 67,
            followers: 12
        },
        category: "questions",
        tags: ["Impayés", "Procédure", "GLI", "Aide"],
        likes: 8,
        comments: 24,
        shares: 1,
        views: 156,
        timeAgo: "2j",
        isLiked: false,
        isBookmarked: false,
        hasMedia: false
    },
    {
        id: 8,
        title: "Rénovation complète en 6 semaines : planning et budget détaillé",
        content: "Retour d'expérience sur ma dernière réno. T3 70m² entièrement refait : sol, cuisine, SdB, peinture, électricité. Budget final : 28k€ au lieu des 35k€ prévus ! Je partage mon planning détaillé et mes bons plans artisans...",
        author: {
            name: "Réno Master",
            avatar: "🔨",
            role: "Rénovateur",
            reputation: 892,
            followers: 167
        },
        category: "experiences",
        tags: ["Rénovation", "Budget", "Planning", "Travaux"],
        likes: 234,
        comments: 67,
        shares: 34,
        views: 1023,
        timeAgo: "3j",
        isLiked: false,
        isBookmarked: true,
        hasMedia: true
    }
];