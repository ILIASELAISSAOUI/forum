import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Calendar, CheckCircle, ChevronRight } from 'lucide-react';
import {Link} from "react-router-dom";

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        phone: '',
        subject: 'info',
        message: '',
        portfolio: '',
        timeline: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    const contactMethods = [
        {
            icon: <Phone className="w-5 h-5" />,
            title: "Téléphone",
            info: "+33 1 23 45 67 89",
            subtitle: "Lun-Ven 9h-18h",
            color: "from-emerald-500 to-emerald-600",
            action: "Appeler"
        },
        {
            icon: <Mail className="w-5 h-5" />,
            title: "Email",
            info: "contact@twimmo.fr",
            subtitle: "Réponse sous 24h",
            color: "from-slate-500 to-slate-600",
            action: "Email"
        },
        {
            icon: <Calendar className="w-5 h-5" />,
            title: "Rendez-vous",
            info: "Démo personnalisée",
            subtitle: "30 minutes",
            color: "from-purple-500 to-purple-600",
            action: "Réserver"
        }
    ];

    const offices = [
        {
            city: "Paris",
            address: "15 Rue de la Paix, 75001 Paris",
            phone: "+33 1 23 45 67 89",
            isMain: true
        },
        {
            city: "Casablanca",
            address: "Casa nearshore, Shore 2A Etage 3",
            phone: "+212 5 78 12 34 56",
            isMain: false
        },
        {
            city: "Marseille",
            address: "30 La Canebière, 13001 Marseille",
            phone: "+33 4 91 23 45 67",
            isMain: false
        }
    ];

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl max-w-sm mx-auto text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-3">Message envoyé !</h2>
                    <p className="text-slate-600 mb-4 text-sm">
                        Merci pour votre message. Notre équipe vous répondra rapidement.
                    </p>
                    <button
                        onClick={() => setIsSubmitted(false)}
                        className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-medium text-sm"
                    >
                        Retour au formulaire
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <nav className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center relative">
                                <div className="w-4 h-4 border-2 border-white rounded transform rotate-45"></div>
                                <div className="absolute top-0.5 right-0.5 w-2 h-2 bg-emerald-400 rounded transform rotate-45"></div>
                            </div>
                            <span className="text-lg sm:text-xl font-bold text-slate-800">Twimmo</span>
                        </div>
                        <Link
                            to="/"
                            className="text-slate-600 hover:text-emerald-600 transition-colors font-medium text-sm"
                        >
                            Retour à l'accueil
                        </Link>
                    </div>
                </nav>
            </header>

            <section className="container mx-auto px-4 py-8 sm:py-12">
                <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
                    <p className="text-base sm:text-lg text-slate-600 mb-6">
                        Notre équipe d'experts est là pour vous accompagner
                    </p>

                    {/* Méthodes de contact rapide */}
                    <div className="grid sm:grid-cols-3 gap-4 mb-8">
                        {contactMethods.map((method, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                            >
                                <div className={`w-10 h-10 bg-gradient-to-r ${method.color} rounded-lg flex items-center justify-center mx-auto mb-3 text-white group-hover:scale-110 transition-transform`}>
                                    {method.icon}
                                </div>
                                <h3 className="font-bold text-slate-800 mb-1 text-sm">{method.title}</h3>
                                <p className="text-slate-600 text-xs mb-1">{method.info}</p>
                                <p className="text-slate-500 text-xs mb-2">{method.subtitle}</p>
                                <div className="text-emerald-600 font-medium text-xs group-hover:text-emerald-700">
                                    {method.action}
                                    <ChevronRight className="inline-block ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Formulaire de contact principal */}
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                    {/* Formulaire */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                        <h2 className="text-2xl font-bold text-slate-800 mb-4">
                            Démarrons ensemble
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1 text-sm">
                                        Nom complet *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-sm"
                                        placeholder="Votre nom"
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1 text-sm">
                                        Email professionnel *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-sm"
                                        placeholder="votre@email.com"
                                    />
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1 text-sm">
                                        Société
                                    </label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-sm"
                                        placeholder="Nom de votre société"
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1 text-sm">
                                        Téléphone
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-sm"
                                        placeholder="+33 1 23 45 67 89"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-slate-700 font-medium mb-1 text-sm">
                                    Sujet de votre demande *
                                </label>
                                <select
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-sm"
                                >
                                    <option value="info">Demande d'information</option>
                                    <option value="demo">Demande de démo</option>
                                    <option value="pricing">Question sur les tarifs</option>
                                    <option value="technical">Support technique</option>
                                    <option value="partnership">Partenariat</option>
                                    <option value="other">Autre</option>
                                </select>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1 text-sm">
                                        Taille de votre portefeuille
                                    </label>
                                    <select
                                        name="portfolio"
                                        value={formData.portfolio}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-sm"
                                    >
                                        <option value="">Sélectionnez</option>
                                        <option value="1-5">1-5 biens</option>
                                        <option value="6-15">6-15 biens</option>
                                        <option value="16-50">16-50 biens</option>
                                        <option value="50+">Plus de 50 biens</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1 text-sm">
                                        Timeline projet
                                    </label>
                                    <select
                                        name="timeline"
                                        value={formData.timeline}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-sm"
                                    >
                                        <option value="">Sélectionnez</option>
                                        <option value="immediate">Immédiatement</option>
                                        <option value="1month">Dans le mois</option>
                                        <option value="3months">Dans 3 mois</option>
                                        <option value="later">Plus tard</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-slate-700 font-medium mb-1 text-sm">
                                    Votre message *
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors resize-none text-sm"
                                    placeholder="Décrivez-nous votre projet, vos besoins..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 font-semibold group text-sm"
                            >
                                Envoyer ma demande
                                <Send className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </div>

                    {/* Info complémentaires */}
                    <div className="space-y-6">
                        {/* Horaires */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 text-white">
                            <div className="flex items-center space-x-2 mb-3">
                                <Clock className="w-5 h-5 text-emerald-400" />
                                <h3 className="text-lg font-bold">Nos horaires</h3>
                            </div>
                            <div className="space-y-1 text-slate-300 text-sm">
                                <div className="flex justify-between">
                                    <span>Lundi - Vendredi</span>
                                    <span>9h00 - 18h00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Samedi</span>
                                    <span>10h00 - 16h00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Dimanche</span>
                                    <span className="text-slate-500">Fermé</span>
                                </div>
                            </div>
                            <div className="mt-3 p-2 bg-emerald-500/20 rounded-lg">
                                <p className="text-emerald-300 text-xs">
                                    Support d'urgence 24h/7j pour nos clients Enterprise
                                </p>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-4 text-white">
                            <h3 className="text-lg font-bold mb-3">Pourquoi nous faire confiance</h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="text-center">
                                    <div className="text-2xl font-bold">98%</div>
                                    <div className="text-emerald-100 text-xs">Satisfaction client</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold">2,500+</div>
                                    <div className="text-emerald-100 text-xs">Investisseurs</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold">24h</div>
                                    <div className="text-emerald-100 text-xs">Temps de réponse</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold">5★</div>
                                    <div className="text-emerald-100 text-xs">Note moyenne</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-8 sm:py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3">
                            Nos
                            <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent"> bureaux</span>
                        </h2>
                        <p className="text-base text-slate-600">
                            Une présence nationale pour vous accompagner
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                        {offices.map((office, index) => (
                            <div
                                key={index}
                                className={`relative bg-gradient-to-br from-slate-50 to-white border-2 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 ${
                                    office.isMain
                                        ? 'border-emerald-200 shadow-md shadow-emerald-500/10'
                                        : 'border-slate-200 hover:shadow-md'
                                }`}
                            >
                                {office.isMain && (
                                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                                        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                                            Siège social
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-start space-x-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                                        <MapPin className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-bold text-slate-800 mb-1 text-sm text-left">{office.city}</h3>
                                        <p className="text-slate-600 mb-2 text-xs leading-relaxed text-left">{office.address}</p>
                                        <div className="flex items-center space-x-1 text-emerald-600 text-left">
                                            <Phone className="w-3 h-3 flex-shrink-0" />
                                            <span className="font-medium text-xs">{office.phone}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-gradient-to-br from-slate-800 to-slate-900 py-8 sm:py-12 text-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                            Questions
                            <span className="text-emerald-400"> fréquentes</span>
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
                        {[
                            {
                                q: "Combien de temps dure une démo ?",
                                a: "Nos démonstrations durent environ 30 minutes et sont entièrement personnalisées."
                            },
                            {
                                q: "Proposez-vous une formation ?",
                                a: "Oui, nous incluons une formation complète avec chaque abonnement, plus des webinaires mensuels."
                            },
                            {
                                q: "Puis-je importer mes données existantes ?",
                                a: "Absolument ! Nous vous aidons à migrer toutes vos données depuis Excel ou autres logiciels."
                            },
                            {
                                q: "Quel est votre délai de mise en route ?",
                                a: "Généralement 24-48h après votre inscription. Nous nous occupons du paramétrage initial."
                            }
                        ].map((faq, index) => (
                            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                                <h3 className="font-semibold mb-2 text-emerald-300 text-sm">{faq.q}</h3>
                                <p className="text-slate-300 text-xs">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-gradient-to-br from-emerald-500 to-emerald-600 py-8 sm:py-12">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                            Une question ? Un projet ?
                        </h2>
                        <p className="text-emerald-100 mb-6 text-sm sm:text-base">
                            Notre équipe d'experts vous répond rapidement et vous accompagne dans votre réussite
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button className="bg-white text-emerald-600 px-6 py-3 rounded-lg hover:bg-emerald-50 transition-all duration-300 font-semibold shadow-lg text-sm">
                                Programmer un appel
                            </button>
                            <button className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-all duration-300 font-semibold text-sm">
                                Voir nos tarifs
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-4 pt-6 text-emerald-100">
                            <div className="flex items-center space-x-1">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-xs">Réponse sous 24h</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-xs">Démo gratuite</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-xs">Sans engagement</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default ContactPage;