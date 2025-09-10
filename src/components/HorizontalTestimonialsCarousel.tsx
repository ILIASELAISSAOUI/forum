import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const HorizontalTestimonialsCarousel: React.FC = () => {
    const [startIndex, setStartIndex] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(4);

    const testimonials = [
        {
            name: "CERCLE MDB",
            role: "Marchand de biens",
            avatar: "C",
            rating: 5,
            activity: "2 mois actif",
            text: "Nous collaborons avec MaBrik Immo depuis plus d'un an et nous ne pouvons...",
            fullText: "Nous collaborons avec MaBrik Immo depuis plus d'un an et nous ne pouvons que recommander cette solution innovante pour les professionnels de l'immobilier."
        },
        {
            name: "Stéphane JOUANNE",
            role: "Agent immobilier",
            avatar: "profile1.jpg",
            rating: 5,
            activity: "5 mois actif",
            text: "En tant que marchand de biens depuis peu, je reconnais que mabrik imm...",
            fullText: "En tant que marchand de biens depuis peu, je reconnais que MaBrik Immo m'a considérablement aidé dans la gestion de mes projets."
        },
        {
            name: "Adrien Riu",
            role: "Promoteur immobilier",
            avatar: "profile2.jpg",
            rating: 5,
            activity: "7 mois actif",
            text: "L'outil indispensable des mdb et lotisseurs. Très intuitif, rapide à prendre en...",
            fullText: "L'outil indispensable des marchands de biens et lotisseurs. Très intuitif, rapide à prendre en main avec un support client exceptionnel."
        },
        {
            name: "Celine Ratinaud",
            role: "Investisseuse",
            avatar: "C",
            rating: 5,
            activity: "8 mois actif",
            text: "Outil performant et indispensable pour les Marchands de biens....",
            fullText: "Outil performant et indispensable pour les marchands de biens. Interface claire et fonctionnalités complètes."
        },
        {
            name: "Pierre Martin",
            role: "Consultant immobilier",
            avatar: "P",
            rating: 5,
            activity: "3 mois actif",
            text: "Une solution complète qui a transformé ma façon de travailler...",
            fullText: "Une solution complète qui a transformé ma façon de travailler. Les analyses de rentabilité sont d'une précision remarquable."
        },
        {
            name: "Sophie Durand",
            role: "Agent commercial",
            avatar: "S",
            rating: 5,
            activity: "6 mois actif",
            text: "Interface intuitive et outils puissants. Mes clients sont impressionnés...",
            fullText: "Interface intuitive et outils puissants. Mes clients sont impressionnés par la qualité des rapports que je peux maintenant leur fournir."
        },
        {
            name: "Thomas Rey",
            role: "Marchand de biens",
            avatar: "T",
            rating: 5,
            activity: "4 mois actif",
            text: "Les prédictions IA sont d'une justesse surprenante...",
            fullText: "Les prédictions IA sont d'une justesse surprenante. Un vrai avantage concurrentiel dans mes négociations."
        }
    ];

    // Gérer le nombre de cartes visibles selon la taille d'écran
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setCardsPerView(1); // Mobile: 1 carte
            } else if (window.innerWidth < 1024) {
                setCardsPerView(2); // Tablet: 2 cartes
            } else if (window.innerWidth < 1280) {
                setCardsPerView(3); // Desktop small: 3 cartes
            } else {
                setCardsPerView(4); // Desktop large: 4 cartes
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setStartIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [testimonials.length]);

    const nextTestimonial = () => {
        setStartIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const cardWidth = 100 / cardsPerView;

    return (
        <section id="testimonials" className="py-8 md:py-12">
            <div className="container mx-auto px-4">
                <div className="text-center mb-8 md:mb-10">
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4">Ce que disent nos utilisateurs</h2>
                    <div className="flex items-center justify-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                        ))}
                    </div>
                </div>

                <div className="relative max-w-6xl mx-auto">
                    {/* Boutons navigation - cachés sur mobile */}
                    <button
                        onClick={prevTestimonial}
                        className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-slate-200 items-center justify-center hover:bg-slate-50 hover:shadow-lg transition-all duration-300 group"
                    >
                        <ChevronLeft className="w-5 h-5 text-slate-600 group-hover:text-emerald-600" />
                    </button>

                    <button
                        onClick={nextTestimonial}
                        className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-slate-200 items-center justify-center hover:bg-slate-50 hover:shadow-lg transition-all duration-300 group"
                    >
                        <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-emerald-600" />
                    </button>

                    <div className="overflow-hidden px-2 sm:px-3">
                        <div
                            className="flex transition-transform duration-500 ease-in-out gap-3 sm:gap-4"
                            style={{
                                transform: `translateX(-${(startIndex * cardWidth)}%)`
                            }}
                        >
                            {[...testimonials, ...testimonials].map((testimonial, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-lg p-3 sm:p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100 flex-shrink-0"
                                    style={{
                                        width: `calc(${cardWidth}% - ${cardsPerView > 1 ? '0.75rem' : '0rem'})`,
                                        minWidth: `calc(${cardWidth}% - ${cardsPerView > 1 ? '0.75rem' : '0rem'})`
                                    }}
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center space-x-2">
                                            <div className="flex-shrink-0">
                                                {testimonial.avatar.includes('.jpg') ? (
                                                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
                                                        <span className="text-white font-bold text-xs">
                                                          {testimonial.name.charAt(0)}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                                                        {testimonial.avatar}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <h3 className="font-semibold text-slate-800 text-xs truncate text-left">
                                                    {testimonial.name}
                                                </h3>
                                                <p className="text-xs text-slate-500 flex items-center">
                                                    <span className="hidden sm:inline">il y a {testimonial.activity}</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-center items-center space-x-1 mb-2">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                                        ))}
                                    </div>

                                    <p className="text-slate-700 text-xs leading-relaxed mb-3">
                                        {testimonial.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Indicateurs avec navigation tactile sur mobile */}
                    <div className="flex justify-center space-x-1 mt-4 sm:mt-6">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setStartIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 touch-manipulation ${
                                    index === startIndex
                                        ? 'bg-slate-800 w-4'
                                        : 'bg-slate-300 hover:bg-slate-400'
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes slideInFromRight {
                    from {
                        opacity: 0;
                        transform: translateX(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
            `}</style>
        </section>
    );
};

export default HorizontalTestimonialsCarousel;