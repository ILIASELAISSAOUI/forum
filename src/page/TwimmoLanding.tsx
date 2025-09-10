import React, { useState } from 'react';
import {
    ChevronRight,
    CheckCircle,
    TrendingUp,
    Calendar,
    DollarSign,
    FileText,
    BarChart3,
    Users,
    MapPin,
    Bell,
    Eye,
    Home,
    Wallet,
    MessageSquare,
    Menu,
    X,
    GraduationCap,
    Bot,
    Users2,
    Newspaper,
    Video
} from 'lucide-react';
import { Link } from "react-router-dom";
import HorizontalTestimonialsCarousel from "../components/HorizontalTestimonialsCarousel.tsx";
import {FeatureModal} from "../components/FeatureModal.tsx";
import {Feature} from "../types/feature.ts";

const TwimmoLanding: React.FC = () => {
    const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const features:Feature[] = [
        {
            icon: <BarChart3 className="w-6 h-6" />,
            title: "Dashboard Projects",
            description: "Vue progression, marges, alertes. Intègre scoring et prévisions.",
            details: "Tableau de bord centralisé qui offre une vue synthétique et en temps réel de tous vos projets immobiliers. Suivez l'évolution des marges, recevez des alertes automatiques et bénéficiez de scoring prédictif basé sur l'IA pour optimiser vos décisions d'investissement.",
            benefits: [
                "Visualisation en temps réel de la progression de tous vos projets",
                "Calcul automatique des marges et rentabilités actualisées",
                "Système d'alertes personnalisables sur les déviations budgétaires",
                "Scoring prédictif IA pour évaluer le potentiel de chaque projet",
                "Tableaux de bord configurables selon vos KPI prioritaires",
                "Historique complet des performances par projet"
            ],
            useCase: "Un investisseur avec 15 projets en cours peut voir immédiatement que 3 projets dépassent le budget prévu, que 2 sont en avance sur les délais, et recevoir une recommandation IA suggérant de prioriser la vente du projet X car le marché local est actuellement favorable."
        },
        {
            icon: <TrendingUp className="w-6 h-6" />,
            title: "Simulateur Rentabilité",
            description: "Scénarios multi-hypothèses : coûts, travaux, financement.",
            details: "Outil de simulation avancé permettant de tester différents scénarios d'investissement avant engagement. Intègre les coûts d'acquisition, de rénovation, de financement et les projections de revente pour une analyse complète de rentabilité.",
            benefits: [
                "Simulation simultanée de multiples scénarios économiques",
                "Prise en compte automatique des coûts cachés (notaire, taxes, etc.)",
                "Analyse de sensibilité aux variations des taux d'intérêt",
                "Modélisation des différentes stratégies de financement",
                "Calcul automatique des seuils de rentabilité",
                "Comparaison visuelle des différentes options d'investissement"
            ],
            useCase: "Avant d'acheter un appartement à 300k€, vous pouvez simuler 5 scénarios : rénovation légère vs lourde, financement à 80% vs 90%, revente à 2 ans vs location, et identifier que le scénario 'rénovation lourde + location' génère 12% de rentabilité annuelle contre 8% pour les autres options."
        },
        {
            icon: <Home className="w-6 h-6" />,
            title: "Estimation Immobilière",
            description: "Prix de marché + délai revente prédictif + confiance.",
            details: "Système d'estimation automatisée utilisant l'intelligence artificielle pour évaluer la valeur marchande des biens, prédire les délais de revente et fournir un indice de confiance basé sur l'analyse de milliers de transactions comparables.",
            benefits: [
                "Estimations basées sur l'analyse de plus de 500,000 transactions",
                "Prédiction des délais de revente par quartier et type de bien",
                "Indice de confiance statistique pour chaque estimation",
                "Mise à jour automatique selon l'évolution du marché local",
                "Analyse comparative avec les biens similaires vendus récemment",
                "Alertes sur les opportunités de marché (sous-évaluation détectée)"
            ],
            useCase: "Pour un T3 à Lyon 6ème, le système indique une valeur de 420k€ (confiance 94%), un délai de revente estimé à 45 jours, et signale que c'est 8% sous le marché car des T3 comparables se sont vendus 455k€ récemment dans un rayon de 300m."
        },
        {
            icon: <FileText className="w-6 h-6" />,
            title: "Dossier Financement",
            description: "Génération PDF + synthèse scoring + annexes.",
            details: "Générateur automatique de dossiers de financement professionnels, intégrant tous les éléments nécessaires : analyses financières, projections, annexes techniques et présentation standardisée pour optimiser vos chances d'obtention de prêts.",
            benefits: [
                "Génération automatique de dossiers complets en moins de 10 minutes",
                "Templates adaptés aux exigences des différentes banques",
                "Calculs financiers automatisés et vérifiés par des experts",
                "Intégration automatique des pièces justificatives numérisées",
                "Export multi-formats (PDF sécurisé, Word modifiable, Excel détaillé)",
                "Suivi du statut de traitement par établissement financier"
            ],
            useCase: "Pour un financement de 800k€ sur 3 biens, le système génère automatiquement un dossier de 47 pages incluant : business plan détaillé, projections sur 10 ans, analyses de risques, comparables de marché, et l'adapte selon que vous le présentez à une banque traditionnelle ou un courtier spécialisé."
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Multidiffusion",
            description: "Publication multi-portails + optimisation texte + relances.",
            details: "Plateforme de diffusion automatisée qui publie vos annonces simultanément sur tous les portails immobiliers majeurs, optimise le contenu pour chaque plateforme et gère les relances prospects de manière intelligente.",
            benefits: [
                "Publication simultanée sur 15+ portails (SeLoger, LeBonCoin, PAP, etc.)",
                "Optimisation SEO automatique des titres et descriptions par portail",
                "Gestion centralisée de toutes les demandes de visites",
                "Relances automatisées et personnalisées des prospects",
                "Suivi des performances et taux de conversion par canal",
                "Synchronisation des disponibilités et prix en temps réel"
            ],
            useCase: "Votre T2 rénové est automatiquement publié sur 15 sites avec des titres optimisés ('T2 lumineux balcon' sur SeLoger, 'Appartement cosy centre-ville' sur LeBonCoin). Vous recevez 23 demandes de visite en 48h, le système priorise 8 prospects sérieux et programme automatiquement 5 visites selon vos disponibilités."
        },
        {
            icon: <Calendar className="w-6 h-6" />,
            title: "Planning Opérations",
            description: "Calendrier + sync agendas + suggestions.",
            details: "Assistant intelligent de planification qui organise automatiquement vos visites, rendez-vous et jalons projet en optimisant vos déplacements et en synchronisant avec vos calendriers existants (Google, Outlook, Apple).",
            benefits: [
                "Synchronisation bidirectionnelle avec tous vos calendriers",
                "Planification automatique optimisée géographiquement",
                "Rappels et notifications push intelligentes",
                "Suggestions de créneaux selon la disponibilité des parties",
                "Intégration GPS pour l'estimation des temps de trajet",
                "Gestion des reports et annulations en cascade"
            ],
            useCase: "Vous avez 7 visites à programmer cette semaine dans 3 arrondissements différents. Le système analyse vos disponibilités, celles des propriétaires, optimise le parcours géographique et vous propose : Lundi 14h-16h30 (3 visites 17ème), Mercredi 10h-12h (2 visites 8ème), Vendredi 15h-17h (2 visites 15ème), en minimisant vos déplacements."
        },
        {
            icon: <Wallet className="w-6 h-6" />,
            title: "Finances & Trésorerie",
            description: "Flux, allocation coûts, indicateurs financiers.",
            details: "Module de gestion financière avancé offrant une visibilité complète sur vos flux de trésorerie, l'allocation automatique des coûts par projet et des indicateurs de performance financière en temps réel pour optimiser votre stratégie d'investissement.",
            benefits: [
                "Suivi en temps réel des entrées et sorties de trésorerie",
                "Allocation automatique des coûts par projet et catégorie",
                "Calcul automatique des indicateurs clés (ROI, TRI, cash-flow)",
                "Prévisions de trésorerie sur 12 mois glissants",
                "Alertes de seuils de liquidité personnalisables",
                "Rapports financiers automatisés pour experts-comptables"
            ],
            useCase: "Votre dashboard affiche : cash-flow mensuel +12,340€, ROI moyen portefeuille 11.2%, trésorerie prévisionnelle dans 6 mois : 45,000€. Une alerte vous signale qu'il faut provisionner 8,500€ en décembre pour les travaux du projet Lyon-Saxe, et suggère de reporter l'achat prévu en janvier."
        },
        {
            icon: <Eye className="w-6 h-6" />,
            title: "Gestion des Stocks",
            description: "Portefeuille biens + recherche avancée + logs.",
            details: "Système de gestion centralisée de votre patrimoine immobilier avec recherche avancée multi-critères, traçabilité complète des actions et alertes automatiques sur les biens nécessitant une attention particulière.",
            benefits: [
                "Vue d'ensemble consolidée de tout votre portefeuille immobilier",
                "Recherche avancée par localisation, rentabilité, statut, etc.",
                "Historique complet et horodaté de chaque action sur chaque bien",
                "Alertes automatiques (fin de bail, travaux à prévoir, etc.)",
                "Classification automatique par performance et potentiel",
                "Rapports de performance comparatifs entre biens"
            ],
            useCase: "Dans votre portefeuille de 28 biens, vous cherchez tous les appartements 'T3 + T4' + 'Lyon' + 'rentabilité > 9%' + 'acquis avant 2020'. Résultat : 4 biens correspondants, avec pour chacun l'historique complet (achat, travaux, mises en location, incidents) et l'alerte que 2 d'entre eux auront besoin d'une révision de loyer dans 3 mois."
        },
        {
            icon: <MessageSquare className="w-6 h-6" />,
            title: "Lettres d'Offre",
            description: "Modèles dynamiques + optimisation IA.",
            details: "Générateur intelligent de lettres d'offre utilisant l'IA pour personnaliser automatiquement le contenu selon le type de bien, le profil du vendeur et le contexte de marché, maximisant vos chances d'acceptation.",
            benefits: [
                "Modèles adaptatifs selon le type de bien et situation du vendeur",
                "Optimisation du contenu par IA pour maximiser l'impact émotionnel",
                "Personnalisation automatique basée sur les données du bien",
                "Suggestions de prix et conditions selon l'analyse de marché",
                "Suivi des taux d'acceptation et apprentissage continu",
                "Intégration des clauses légales automatiquement mises à jour"
            ],
            useCase: "Pour un bien familial vendu par des héritiers, l'IA génère une lettre empathique mentionnant 'comprendre l'émotion de cette transmission' et propose 485k€ (vs estimation 500k€) en argumentation avec les travaux à prévoir, tout en soulignant votre sérieux financier. Taux d'acceptation de ce type d'offre : 73%."
        },
        {
            icon: <DollarSign className="w-6 h-6" />,
            title: "Avis de Valeur",
            description: "Comparables + tendances zone.",
            details: "Service d'expertise automatisée fournissant des avis de valeur professionnels basés sur l'analyse comparative de marché, les tendances locales et les spécificités du bien pour une valorisation objective et argumentée.",
            benefits: [
                "Analyse comparative automatisée avec plus de 50 critères",
                "Intégration des tendances micro-locales (rue par rue)",
                "Rapports d'expertise conformes aux standards professionnels",
                "Mise à jour continue des valorisations selon l'évolution du marché",
                "Certification des méthodes par experts immobiliers agréés",
                "Historique des évolutions de valeur sur 10 ans"
            ],
            useCase: "Pour votre T4 Bordeaux Chartrons acheté 380k€ en 2019, l'avis de valeur 2024 indique 445k€ (+17%) basé sur 12 ventes comparables dans un rayon de 400m, avec certification que cette progression suit la courbe du quartier (+16.2% sur 5 ans) et recommandation de vendre maintenant car le pic local semble atteint."
        },
        {
            icon: <MapPin className="w-6 h-6" />,
            title: "Carte Opérations",
            description: "Vue géo + densité + scoring + délais.",
            details: "Interface cartographique avancée permettant de visualiser géographiquement toutes vos opérations, analyser la densité des opportunités par zone et obtenir un scoring automatique des secteurs les plus prometteurs pour vos futurs investissements.",
            benefits: [
                "Visualisation géographique interactive de tous vos biens et projets",
                "Analyse de densité des opportunités d'achat par secteur",
                "Scoring automatique des zones par potentiel d'investissement",
                "Estimation des délais de revente moyens par quartier",
                "Superposition des données de marché (prix, évolution, demande)",
                "Identification des zones émergentes avant la concurrence"
            ],
            useCase: "Votre carte montre vos 15 biens parisiens et révèle que vous êtes sous-exposé dans le 12ème (scoring 8.7/10, délai revente moyen 32 jours). Elle identifie 3 zones à fort potentiel : Nation-Picpus (+15% en 2 ans), Daumesnil (+12%) et signale 4 biens actuellement sur le marché dans ces secteurs avec un potentiel de 20%+ sur 3 ans."
        },
        {
            icon: <Bell className="w-6 h-6" />,
            title: "Système Alertes",
            description: "Échéances, dérives rentabilité, qualité données.",
            details: "Système intelligent de notifications proactives surveillant tous vos indicateurs critiques : échéances importantes, dérives de rentabilité, qualité des données et opportunités de marché pour une gestion préventive optimale.",
            benefits: [
                "Alertes personnalisables selon vos critères et seuils",
                "Notifications multi-canaux (email, SMS, push mobile)",
                "Escalade automatique des alertes critiques non traitées",
                "Tableau de bord centralisé des risques et opportunités",
                "Apprentissage de vos préférences pour réduire le bruit",
                "Intégration avec votre calendrier pour plannifier les actions"
            ],
            useCase: "Cette semaine vous recevez : alerte 'Fin de bail T2 Lille dans 2 mois' (action : relance locataire), 'Rentabilité projet Marseille -2.3%' (enquête : surcoûts travaux), 'Opportunité détectée Nantes Centre' (bien sous-évalué 12%), et 'Révision loyer possible T3 Lyon +8%' selon indices INSEE. Toutes classées par priorité et deadline."
        },
        // Nouvelles fonctionnalités ajoutées
        {
            icon: <GraduationCap className="w-6 h-6" />,
            title: "Formations",
            description: "Modules e-learning + certifications + parcours personnalisés.",
            details: "Plateforme de formation complète proposant des parcours d'apprentissage personnalisés selon votre niveau et vos objectifs. Des modules interactifs couvrant tous les aspects de l'investissement immobilier avec certifications reconnues.",
            benefits: [
                "Plus de 150 modules de formation interactifs",
                "Parcours personnalisés selon votre profil d'investisseur",
                "Certifications reconnues par les professionnels du secteur",
                "Mises à jour continues selon l'évolution réglementaire",
                "Suivi de progression et badges de réussite",
                "Accès experts pour répondre à vos questions"
            ],
            useCase: "En tant qu'investisseur débutant, vous suivez le parcours 'Premiers pas' : 12 modules sur les fondamentaux (financement, fiscalité, choix des biens), puis spécialisation 'Rénovation rentable' avec cas pratiques. Après 6 semaines, vous obtenez la certification 'Investisseur Immobilier Niveau 1' et démarrez votre premier projet avec confiance."
        },
        {
            icon: <Bot className="w-6 h-6" />,
            title: "ChatBot",
            description: "Assistant IA 24/7 + réponses expertes + aide contextuelle.",
            details: "Assistant virtuel intelligent disponible 24h/24, formé sur une base de connaissances immobilières exhaustive. Il vous guide dans vos décisions, répond à vos questions techniques et vous oriente selon votre situation spécifique.",
            benefits: [
                "Disponibilité 24h/24 et 7j/7 pour toutes vos questions",
                "Base de connaissances mise à jour en temps réel",
                "Réponses contextuelles selon votre portefeuille actuel",
                "Escalade automatique vers un expert si nécessaire",
                "Historique des conversations et suivi des recommandations",
                "Intégration complète avec toutes les fonctionnalités Twimmo"
            ],
            useCase: "Il est 23h, vous découvrez un bien intéressant et vous demandez au ChatBot : 'Ce T3 à 420k€ dans le 11ème est-il rentable ?' Il analyse instantanément : prix vs marché local, potentiel locatif, vos critères d'investissement, et répond : 'Rentabilité estimée 8.2%, légèrement sous vos critères de 9%. Cependant, fort potentiel de plus-value (+15% sur 5 ans). Programmez une visite ?'"
        },
        {
            icon: <Users2 className="w-6 h-6" />,
            title: "Forum",
            description: "Communauté active + échanges d'expériences + networking.",
            details: "Espace communautaire exclusif réunissant investisseurs, experts et professionnels pour partager expériences, bonnes pratiques et opportunités. Forums thématiques modérés par des experts reconnus du secteur.",
            benefits: [
                "Communauté active de plus de 10,000 investisseurs",
                "Forums spécialisés par type d'investissement et région",
                "Modération par des experts immobiliers reconnus",
                "Système de réputation et de badges d'expertise",
                "Événements networking et rencontres régionales",
                "Partage d'opportunités exclusives entre membres"
            ],
            useCase: "Vous postez : 'Première acquisition LMNP à Lyon, conseils ?' et recevez 15 réponses d'experts : un comptable explique l'optimisation fiscale, un investisseur local partage ses quartiers préférés, un architecte conseille sur les travaux rentables. En 48h, vous avez un plan d'action complet et 3 contacts locaux pour vous accompagner."
        },
        {
            icon: <Newspaper className="w-6 h-6" />,
            title: "News",
            description: "Actualités immobilières + analyses marchés + veille réglementaire.",
            details: "Fil d'actualités personnalisé proposant les dernières informations du secteur immobilier, analyses de marché approfondies et veille réglementaire pour anticiper les changements impactant vos investissements.",
            benefits: [
                "Flux d'actualités personnalisé selon vos marchés et intérêts",
                "Analyses exclusives de nos experts sur les tendances de marché",
                "Veille réglementaire automatisée avec impact sur vos projets",
                "Alertes sur les opportunités détectées par notre IA",
                "Synthèses hebdomadaires des informations essentielles",
                "Historique des actualités pour comprendre les évolutions"
            ],
            useCase: "Votre feed affiche : 'Nouveau dispositif fiscal 2025 : impact +12% sur rentabilité LMNP' (alerte sur 3 de vos biens), 'Marché Lyon : +3% ce trimestre' (vos 5 biens lyonnais prennent de la valeur), 'Taux d'intérêt : baisse prévue Q2 2025' (bon moment pour refinancer votre crédit Marseille), et '4 nouvelles opportunités détectées dans vos secteurs de prédilection'."
        },
        {
            icon: <Video className="w-6 h-6" />,
            title: "Visio/Podcast",
            description: "Webinaires experts + podcasts spécialisés + replay intégral.",
            details: "Plateforme de contenus vidéo et audio proposant webinaires animés par des experts, podcasts spécialisés et masterclass pour approfondir vos connaissances immobilières. Tous les contenus sont disponibles en replay.",
            benefits: [
                "Webinaires hebdomadaires avec les meilleurs experts du secteur",
                "Podcasts quotidiens sur l'actualité et les stratégies d'investissement",
                "Masterclass approfondies sur des thématiques spécifiques",
                "Replay intégral de tous les contenus avec recherche avancée",
                "Interaction en direct : questions/réponses avec les experts",
                "Transcriptions automatiques et notes de synthèse"
            ],
            useCase: "Chaque mardi, vous suivez le webinaire 'Opportunités de la semaine' où l'expert analyse 5 secteurs prometteurs. Jeudi matin, vous écoutez le podcast 'Immobilier Express' pendant vos trajets (15min de synthèse actualité). Ce mois, vous avez suivi la masterclass '4h pour maîtriser la défiscalisation immobilière' et découvert 3 nouvelles stratégies applicables à votre situation."
        }
    ];

    const handleFeatureClick = (feature:Feature) => {
        setSelectedFeature(feature);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedFeature(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {/* Header responsive */}
            <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <nav className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        {/* Logo et navigation desktop */}
                        <div className="flex items-center space-x-6">
                            <div className="flex items-center space-x-2">
                                <div className="flex items-center justify-center relative">
                                    <img src="/images/twimmo.png" alt="logo" className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"/>
                                </div>
                            </div>

                            {/* Navigation desktop */}
                            <div className="hidden lg:flex items-center space-x-4 ml-2">
                                <a href="#features" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium text-sm">
                                    Fonctionnalités
                                </a>
                                <a href="#testimonials" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium text-sm">
                                    Témoignages
                                </a>
                                <Link
                                    to="/pricing"
                                    className="text-slate-600 hover:text-emerald-600 transition-colors font-medium text-sm"
                                >
                                    Tarifs
                                </Link>
                                <Link
                                    to="/add-property"
                                    className="flex items-center space-x-1 text-slate-600 hover:text-emerald-600 transition-colors font-medium text-sm border border-slate-300 hover:border-emerald-500 px-3 py-2 rounded-lg group"
                                >
                                    <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                    </svg>
                                    <span>Ajoute ton bien</span>
                                </Link>
                            </div>
                        </div>

                        {/* Boutons desktop */}
                        <div className="hidden lg:flex items-center space-x-3">
                            <button className="text-slate-600 hover:text-emerald-600 transition-colors font-medium text-sm">
                                Se connecter
                            </button>
                            <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 font-semibold text-sm">
                                S'inscrire
                            </button>
                        </div>

                        {/* Menu mobile */}
                        <div className="lg:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="text-slate-600 hover:text-emerald-600 transition-colors p-2"
                            >
                                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>

                    {/* Menu mobile déroulant */}
                    {isMobileMenuOpen && (
                        <div className="lg:hidden mt-4 pb-4 border-t border-slate-200">
                            <div className="space-y-4 pt-4">
                                <Link
                                    to="/add-property"
                                    className="block text-slate-600 hover:text-emerald-600 transition-colors font-medium text-base"
                                >
                                    Ajouter un bien
                                </Link>
                                <a href="#features" className="block text-slate-600 hover:text-emerald-600 transition-colors font-medium text-base">
                                    Fonctionnalités
                                </a>
                                <a href="#testimonials" className="block text-slate-600 hover:text-emerald-600 transition-colors font-medium text-base">
                                    Témoignages
                                </a>
                                <Link
                                    to="/pricing"
                                    className="block text-slate-600 hover:text-emerald-600 transition-colors font-medium text-base"
                                >
                                    Tarifs
                                </Link>
                                <div className="flex flex-col space-y-2 pt-4 border-t border-slate-200">
                                    <button className="text-slate-600 hover:text-emerald-600 transition-colors font-medium text-base text-left">
                                        Se connecter
                                    </button>
                                    <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-3 rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 font-semibold text-base">
                                        S'inscrire
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </nav>
            </header>

            {/* Hero Section responsive */}
            <section className="container mx-auto px-4 py-8 md:py-12">
                <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Contenu texte */}
                    <div className="space-y-6 text-center lg:text-left lg:order-1 ml-6">
                        <div className="space-y-4">
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 leading-tight">
                                <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent"> L’unique </span>
                                 application complète indispensable aux véritables Marchands De Biens.
                            </h1>
                            <p className="text-sm sm:text-sm text-slate-600 leading-relaxed mx-auto lg:mx-0">
                                Avec Twimmo, optimisez vos investissements immobiliers grâce à l'IA.
                                Analysez, gérez et développez votre portefeuille avec une précision inégalée.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                            <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:shadow-xl hover:shadow-emerald-500/25 transition-all duration-300 font-semibold group">
                                Demander une démo
                                <ChevronRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="border-2 border-slate-300 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-50 transition-all duration-300 font-semibold">
                                Essayer gratuitement
                            </button>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-2 sm:space-y-0 sm:space-x-4 pt-2">
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                                <span className="text-slate-600 text-sm">Essai gratuit 14 jours</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                                <span className="text-slate-600 text-sm">Support client réactif</span>
                            </div>
                        </div>
                    </div>

                    {/* Image responsive avec effets attractifs */}
                    <div className="relative lg:order-2 w-full flex justify-center">
                        <div className="relative group">
                            <img
                                src="/images/immobilier.png"
                                alt="Gestion immobilière moderne"
                                className="w-full h-auto object-cover aspect-[4/3] rounded-xl
                                         group-hover:scale-105 transition-transform duration-700 ease-out"
                            />

                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid responsive */}
            <section id="features" className="bg-white py-8 md:py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8 md:mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4">
                            Fonctionnalités qui révolutionnent
                            <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent"> l'immobilier</span>
                        </h2>
                        <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
                            Découvrez notre suite complète d'outils conçus pour maximiser vos performances immobilières
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-4 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 cursor-pointer hover:-translate-y-1"
                                onClick={() => handleFeatureClick(feature)}
                            >
                                <div className="text-emerald-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="font-bold text-slate-800 mb-2 text-sm sm:text-base">{feature.title}</h3>
                                <p className="text-slate-600 text-xs leading-relaxed mb-3">{feature.description}</p>
                                <div className="text-xs text-emerald-600 font-medium border-t border-slate-100 pt-2">
                                    Cliquez pour en savoir plus
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Value Proposition responsive */}
            <section className="bg-gradient-to-br from-slate-800 to-slate-900 py-8 md:py-12 text-white">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="space-y-6 text-center lg:text-left">
                            <h2 className="text-2xl sm:text-3xl font-bold">
                                Pourquoi choisir
                                <span className="text-emerald-400"> Twimmo</span> ?
                            </h2>
                            <div className="space-y-4">
                                <div className="flex flex-col lg:flex-row items-start space-y-2 lg:space-y-0 lg:space-x-3">
                                    <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mx-auto lg:mx-0 lg:mt-1" />
                                    <div className="text-center lg:text-left">
                                        <h3 className="font-semibold text-base mb-1">Support Expert</h3>
                                        <p className="text-slate-300 text-sm">Notre équipe d'experts immobiliers vous accompagne dans votre transformation digitale.</p>
                                    </div>
                                </div>
                                <div className="flex flex-col lg:flex-row items-start space-y-2 lg:space-y-0 lg:space-x-3">
                                    <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mx-auto lg:mx-0 lg:mt-1" />
                                    <div className="text-center lg:text-left">
                                        <h3 className="font-semibold text-base mb-1">IA Avancée</h3>
                                        <p className="text-slate-300 text-sm">Algorithmes prédictifs de dernière génération pour des analyses ultra-précises du marché.</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="relative order-1 lg:order-2">
                            <div className="bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-xl p-4 sm:p-6 backdrop-blur-sm border border-white/10">
                                <div className="space-y-4">
                                    <div className="text-center">
                                        <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-1">+247%</div>
                                        <div className="text-slate-300 text-xs sm:text-sm">Amélioration moyenne de la rentabilité</div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-center">
                                        <div>
                                            <div className="text-lg sm:text-xl font-bold text-white mb-1">89h</div>
                                            <div className="text-slate-400 text-xs">Temps économisé par mois</div>
                                        </div>
                                        <div>
                                            <div className="text-lg sm:text-xl font-bold text-white mb-1">98%</div>
                                            <div className="text-slate-400 text-xs">Précision des estimations</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Testimonials */}
            <HorizontalTestimonialsCarousel/>

            {/* CTA Section responsive */}
            <section className="bg-gradient-to-br from-emerald-500 to-emerald-600 py-8 md:py-12">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-2xl mx-auto space-y-6">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                            Prêt à révolutionner vos investissements immobiliers ?
                        </h2>
                        <p className="text-base sm:text-lg text-emerald-100 leading-relaxed">
                            Rejoignez des milliers d'investisseurs qui ont déjà transformé leur approche de l'immobilier avec Twimmo.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button className="bg-white text-emerald-600 px-6 py-3 rounded-lg hover:bg-emerald-50 transition-all duration-300 font-semibold shadow-lg">
                                Essayer gratuitement
                            </button>
                            <button className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-all duration-300 font-semibold">
                                Demander une démo
                            </button>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 pt-3 text-emerald-100">
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-sm">14 jours gratuits</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-sm">Sans engagement</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-sm">Support inclus</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer responsive */}
            <footer className="bg-slate-900 text-white py-8 md:py-10">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6 md:mb-8">
                        <div className="col-span-2 md:col-span-1 space-y-3">
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center relative">
                                    <div className="w-4 h-4 border-2 border-white rounded transform rotate-45"></div>
                                </div>
                                <span className="text-lg font-bold">Twimmo</span>
                            </div>
                            <p className="text-slate-400 leading-relaxed text-sm text-left">
                                L’unique application complète indispensable aux véritables Marchands De Biens.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3 text-emerald-400 text-sm">Produit</h3>
                            <div className="space-y-1">
                                <a href="#" className="block text-slate-400 hover:text-white transition-colors text-sm">Fonctionnalités</a>
                                <a href="#" className="block text-slate-400 hover:text-white transition-colors text-sm">Tarifs</a>
                                <a href="#" className="block text-slate-400 hover:text-white transition-colors text-sm">Sécurité</a>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3 text-emerald-400 text-sm">Support</h3>
                            <div className="space-y-1">
                                <a href="#" className="block text-slate-400 hover:text-white transition-colors text-sm">Centre d'aide</a>
                                <Link
                                    to="/contact"
                                    className="text-slate-600 hover:text-emerald-600 transition-colors font-medium text-sm"
                                >
                                    Contact
                                </Link>
                                <a href="#" className="block text-slate-400 hover:text-white transition-colors text-sm">Formation</a>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3 text-emerald-400 text-sm">Légal</h3>
                            <div className="space-y-1">
                                <a href="#" className="block text-slate-400 hover:text-white transition-colors text-sm">Confidentialité</a>
                                <a href="#" className="block text-slate-400 hover:text-white transition-colors text-sm">CGU</a>
                                <a href="#" className="block text-slate-400 hover:text-white transition-colors text-sm">Mentions légales</a>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-slate-800 pt-4 md:pt-6 text-center text-slate-400">
                        <p className="text-sm">&copy; 2025 Twimmo. Tous droits réservés.</p>
                    </div>
                </div>
            </footer>
            <FeatureModal
                feature={selectedFeature}
                isOpen={isModalOpen}
                onClose={closeModal}
            />
        </div>
    );
};

export default TwimmoLanding;