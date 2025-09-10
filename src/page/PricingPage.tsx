import { useState } from 'react';
import { Check, X, Star, Users, Building, Crown, Zap, Shield } from 'lucide-react';
import {Link} from "react-router-dom";

const PricingPage = () => {
    const [isAnnual, setIsAnnual] = useState(false);

    const plans = [
        {
            name: "Starter",
            subtitle: "Pour débuter",
            price: { monthly: 49, annual: 39 },
            description: "Idéal pour les investisseurs débutants avec 1-3 biens",
            icon: <Users className="w-6 h-6" />,
            color: "from-slate-500 to-slate-600",
            borderColor: "border-slate-200",
            popular: false,
            features: [
                "Dashboard projets basique",
                "Simulateur rentabilité (3 scénarios)",
                "Estimation immobilière automatique",
                "Dossier financement (1/mois)",
                "Support email",
                "Jusqu'à 5 biens"
            ],
            limitations: [
                "Multidiffusion limitée (5 portails)",
                "Pas d'IA avancée",
                "Historique 6 mois"
            ]
        },
        {
            name: "Professional",
            subtitle: "Le plus populaire",
            price: { monthly: 149, annual: 119 },
            description: "Pour les investisseurs actifs avec un portefeuille en croissance",
            icon: <Building className="w-6 h-6" />,
            color: "from-emerald-500 to-emerald-600",
            borderColor: "border-emerald-200",
            popular: true,
            features: [
                "Toutes les fonctionnalités Starter",
                "IA prédictive avancée",
                "Multidiffusion complète (15+ portails)",
                "Planning opérations intelligent",
                "Finances & trésorerie avancées",
                "Jusqu'à 25 biens",
                "Support prioritaire",
                "Formations incluses"
            ],
            limitations: [
                "Rapports avancés en supplément"
            ]
        },
        {
            name: "Enterprise",
            subtitle: "Sans limites",
            price: { monthly: 399, annual: 319 },
            description: "Pour les professionnels et gros portefeuilles",
            icon: <Crown className="w-6 h-6" />,
            color: "from-slate-700 to-slate-800",
            borderColor: "border-slate-300",
            popular: false,
            features: [
                "Toutes les fonctionnalités Professional",
                "Biens illimités",
                "API complète",
                "Rapports personnalisés",
                "Manager dédié",
                "Formation équipe",
                "Intégration sur mesure",
                "SLA 99.9%"
            ],
            limitations: []
        }
    ];

    const addOns = [
        {
            name: "Audit patrimonial IA",
            price: 299,
            description: "Analyse complète de votre portefeuille avec recommandations IA personnalisées",
            icon: <Zap className="w-5 h-5" />
        },
        {
            name: "Formation individuelle",
            price: 199,
            description: "Session 1h avec un expert pour optimiser votre utilisation de la plateforme",
            icon: <Star className="w-5 h-5" />
        },
        {
            name: "Accompagnement setup",
            price: 99,
            description: "Configuration initiale de vos biens et paramétrage personnalisé",
            icon: <Shield className="w-5 h-5" />
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {/* Header responsive */}
            <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <nav className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center relative">
                                <div className="w-4 h-4 border-2 border-white rounded transform rotate-45"></div>
                                <div className="absolute top-0.5 right-0.5 w-2 h-2 bg-emerald-400 rounded transform rotate-45"></div>
                            </div>
                            <span className="text-base sm:text-lg font-bold text-slate-800">Twimmo</span>
                        </div>
                        <Link
                            to="/"
                            className="text-slate-600 hover:text-emerald-600 transition-colors font-medium text-xs sm:text-sm"
                        >
                            Retour à l'accueil
                        </Link>
                    </div>
                </nav>
            </header>

            {/* Section titre responsive */}
            <section className="container mx-auto px-4 py-8 md:py-10">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
                        Choisissez votre
                        <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent"> formule</span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 mb-6 md:mb-8">
                        Des tarifs transparents qui s'adaptent à la taille de votre portefeuille immobilier
                    </p>

                    {/* Toggle responsive */}
                    <div className="flex items-center justify-center space-x-3 mb-6 md:mb-8">
                        <span className={`font-medium text-sm ${!isAnnual ? 'text-emerald-600' : 'text-slate-500'}`}>
                            Mensuel
                        </span>
                        <button
                            onClick={() => setIsAnnual(!isAnnual)}
                            className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors ${
                                isAnnual ? 'bg-emerald-600' : 'bg-slate-300'
                            }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                    isAnnual ? 'translate-x-7' : 'translate-x-1'
                                }`}
                            />
                        </button>
                        <div className="flex items-center space-x-2">
                            <span className={`font-medium text-sm ${isAnnual ? 'text-emerald-600' : 'text-slate-500'}`}>
                                Annuel
                            </span>
                            <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-medium">
                                -20%
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Plans responsive */}
            <section className="container mx-auto px-4 pb-8 md:pb-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative bg-white rounded-2xl p-4 sm:p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 ${
                                plan.popular
                                    ? 'border-emerald-200 shadow-emerald-500/20'
                                    : plan.borderColor
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                    <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 sm:px-4 py-1 rounded-full text-xs font-semibold">
                                        Le plus populaire
                                    </div>
                                </div>
                            )}

                            <div className="text-center mb-4 sm:mb-6">
                                <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r ${plan.color} rounded-xl flex items-center justify-center mx-auto mb-3 text-white`}>
                                    {plan.icon}
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-1">{plan.name}</h3>
                                <p className="text-emerald-600 font-medium mb-3 text-sm">{plan.subtitle}</p>
                                <div className="mb-3">
                                    <span className="text-2xl sm:text-3xl font-bold text-slate-800">
                                        {isAnnual ? plan.price.annual : plan.price.monthly}€
                                    </span>
                                    <span className="text-slate-600 text-sm">/mois</span>
                                    {isAnnual && (
                                        <div className="text-xs text-slate-500 mt-1">
                                            Facturé {plan.price.annual * 12}€/an
                                        </div>
                                    )}
                                </div>
                                <p className="text-slate-600 text-sm">{plan.description}</p>
                            </div>

                            {/* Features responsives */}
                            <div className="space-y-2 mb-4 sm:mb-6">
                                {plan.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-start space-x-2">
                                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700 text-xs sm:text-sm">{feature}</span>
                                    </div>
                                ))}
                                {plan.limitations.map((limitation, idx) => (
                                    <div key={idx} className="flex items-start space-x-2">
                                        <X className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-500 text-xs sm:text-sm">{limitation}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 text-sm ${
                                    plan.popular
                                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:shadow-lg hover:shadow-emerald-500/25'
                                        : 'border-2 border-slate-300 text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                Commencer maintenant
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Services complémentaires responsives */}
            <section className="bg-white py-8 md:py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-6 md:mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4">
                            Services
                            <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent"> complémentaires</span>
                        </h2>
                        <p className="text-base sm:text-lg text-slate-600">
                            Accélérez votre réussite avec nos services experts
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {addOns.map((addon, index) => (
                            <div key={index} className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-4 sm:p-5 hover:shadow-lg transition-all duration-300">
                                <div className="text-emerald-600 mb-3">
                                    {addon.icon}
                                </div>
                                <h3 className="font-bold text-slate-800 mb-2 text-sm sm:text-base">{addon.name}</h3>
                                <p className="text-slate-600 text-sm mb-3">{addon.description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-lg sm:text-xl font-bold text-slate-800">{addon.price}€</span>
                                    <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                                        En savoir plus
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ responsive */}
            <section className="bg-gradient-to-br from-slate-800 to-slate-900 py-8 md:py-12 text-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-6 md:mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                            Questions
                            <span className="text-emerald-400"> fréquentes</span>
                        </h2>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {[
                            {
                                q: "Puis-je changer de formule à tout moment ?",
                                a: "Oui, vous pouvez upgrader ou downgrader votre formule à tout moment. Les changements sont effectifs immédiatement."
                            },
                            {
                                q: "Y a-t-il une période d'essai gratuite ?",
                                a: "Nous offrons 14 jours d'essai gratuit sur toutes nos formules, sans engagement et sans carte bancaire requise."
                            },
                            {
                                q: "Que se passe-t-il si je dépasse le nombre de biens autorisé ?",
                                a: "Nous vous proposerons automatiquement de passer à la formule supérieure. Aucune interruption de service."
                            },
                            {
                                q: "Les données sont-elles sécurisées ?",
                                a: "Vos données sont chiffrées et hébergées en Europe. Nous sommes conformes RGPD et certifiés ISO 27001."
                            }
                        ].map((faq, index) => (
                            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                                <h3 className="font-semibold text-base mb-2 text-emerald-300 text-left">{faq.q}</h3>
                                <p className="text-slate-300 text-sm text-left">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA responsive */}
            <section className="bg-gradient-to-br from-emerald-500 to-emerald-600 py-8 md:py-12">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                            Prêt à optimiser vos investissements ?
                        </h2>
                        <p className="text-base sm:text-lg text-emerald-100 mb-6">
                            Commencez votre essai gratuit de 14 jours dès aujourd'hui
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button className="bg-white text-emerald-600 px-6 py-3 rounded-lg hover:bg-emerald-50 transition-all duration-300 font-semibold shadow-lg">
                                Essayer gratuitement
                            </button>
                            <button className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-all duration-300 font-semibold">
                                Parler à un expert
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PricingPage;