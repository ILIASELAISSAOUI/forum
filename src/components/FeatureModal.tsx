import {CheckCircle, Eye, MessageSquare, X} from "lucide-react";
import React, {useState} from "react";
import {FeatureModalProps} from "../types/feature.ts";

export const FeatureModal = ({ feature, isOpen, onClose }:FeatureModalProps) => {
    const [activeTab, setActiveTab] = useState('overview');

    if (!isOpen || !feature) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full h-[500px] shadow-2xl animate-in fade-in-0 zoom-in-95 duration-300 flex flex-col">
                {/* Header compact */}
                <div className="relative bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-t-xl p-4 flex-shrink-0">
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all duration-200"
                    >
                        <X className="w-3 h-3 text-white" />
                    </button>

                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-white backdrop-blur-sm">
                            {React.cloneElement(feature.icon)}
                        </div>
                        <div className="flex-1">
                            <h2 className="text-lg font-bold mb-1 text-left">{feature.title}</h2>
                            <p className="text-emerald-100 text-sm text-left">{feature.description}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation tabs compactes */}
                <div className="flex border-b border-slate-200 bg-slate-50 flex-shrink-0">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`px-4 py-2 font-medium transition-colors flex items-center space-x-2 text-sm ${
                            activeTab === 'overview'
                                ? 'border-b-2 border-emerald-500 text-emerald-600 bg-white'
                                : 'text-slate-600 hover:text-emerald-600'
                        }`}
                    >
                        <Eye className="w-3 h-3" />
                        <span>Vue d'ensemble</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('benefits')}
                        className={`px-4 py-2 font-medium transition-colors flex items-center space-x-2 text-sm ${
                            activeTab === 'benefits'
                                ? 'border-b-2 border-emerald-500 text-emerald-600 bg-white'
                                : 'text-slate-600 hover:text-emerald-600'
                        }`}
                    >
                        <CheckCircle className="w-3 h-3" />
                        <span>Avantages</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('example')}
                        className={`px-4 py-2 font-medium transition-colors flex items-center space-x-2 text-sm ${
                            activeTab === 'example'
                                ? 'border-b-2 border-emerald-500 text-emerald-600 bg-white'
                                : 'text-slate-600 hover:text-emerald-600'
                        }`}
                    >
                        <MessageSquare className="w-3 h-3" />
                        <span>Exemple</span>
                    </button>
                </div>

                {/* Contenu compact */}
                <div className="flex-1 p-4 overflow-hidden">
                    {activeTab === 'overview' && (
                        <div className="space-y-4 h-full flex flex-col">
                            <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-lg p-4 border-l-4 border-emerald-400">
                                <h3 className="text-base font-bold text-slate-800 mb-2 flex items-center">
                                    <div className="w-5 h-5 bg-emerald-500 rounded-lg flex items-center justify-center mr-2">
                                        <CheckCircle className="w-3 h-3 text-white" />
                                    </div>
                                    Comment ça fonctionne
                                </h3>
                                <p className="text-slate-700 leading-relaxed text-left text-sm">{feature.details}</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'benefits' && (
                        <div className="space-y-3 h-full overflow-y-auto">
                            <h3 className="text-base font-bold text-slate-800 sticky top-0 bg-white pb-2">
                                Principaux avantages
                            </h3>
                            <div className="space-y-2">
                                {feature.benefits?.map((benefit, index) => (
                                    <div key={index} className="flex items-start space-x-2 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                                        <div className="w-4 h-4 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <CheckCircle className="w-2 h-2 text-emerald-600" />
                                        </div>
                                        <span className="text-slate-700 text-xs leading-relaxed">{benefit}</span>
                                    </div>
                                )) || (
                                    <div className="text-slate-500 text-center py-6 text-sm">
                                        Aucun avantage spécifique défini pour cette fonctionnalité.
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'example' && (
                        <div className="space-y-4 h-full">
                            <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-purple-400 h-full flex flex-col">
                                <div className="flex items-center mb-3">
                                    <div className="w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center mr-2">
                                        <MessageSquare className="w-4 h-4 text-white" />
                                    </div>
                                    <h3 className="text-base font-bold text-slate-800">Cas d'usage concret</h3>
                                </div>
                                <div className="flex-1 overflow-y-auto">
                                    <p className="text-slate-700 leading-relaxed text-left text-sm">
                                        {feature.useCase || `Cette fonctionnalité est particulièrement utile pour optimiser votre workflow quotidien et améliorer l'efficacité de vos opérations immobilières. Elle s'intègre parfaitement dans votre processus existant.`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* CTA compact */}
                <div className="border-t border-slate-200 p-4 bg-slate-50 rounded-b-xl flex-shrink-0">
                    <div className="flex flex-col sm:flex-row gap-2">
                        <button className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 font-semibold text-sm">
                            Essai gratuit 14 jours
                        </button>
                        <button className="flex-1 border-2 border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-white transition-all duration-300 font-semibold text-sm">
                            Demander une démo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};