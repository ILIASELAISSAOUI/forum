import { useState } from 'react';
import {
    ArrowLeft,
    Send
} from 'lucide-react';

import { Category } from '../types/forum';


interface FormErrors {
    title?: string;
    content?: string;
    category?: string;
    tags?: string;
    submit?: string;
}

interface CreatePostViewProps {
    onBack: () => void;
    categories: Category[];
}

const CreatePostView:React.FC<CreatePostViewProps> = ({ onBack, categories }) => {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        category: '',
        tags: '',
        attachments: []
    });

    const [errors, setErrors] = useState<FormErrors>({});

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        const newErrors : FormErrors= {};
        if (!formData.title.trim()) newErrors.title = 'Le titre est requis';
        if (!formData.content.trim()) newErrors.content = 'Le contenu est requis';
        if (!formData.category) newErrors.category = 'Sélectionnez un espace';

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            console.log('Post créé:', formData);
            onBack();
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
            {/* Header */}
            <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={onBack}
                            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Retour au forum</span>
                        </button>

                        <h1 className="text-xl font-semibold text-slate-900">Créer un post</h1>
                        <div></div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-6">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Partager avec la communauté</h2>
                            <p className="text-slate-600">
                                Partagez vos expériences, posez vos questions ou lancez une discussion avec les autres investisseurs.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Titre personnalisé */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Titre de votre post *
                                </label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                                    placeholder="Ex: Ma stratégie LMNP qui marche, Question sur les taux actuels, Retour d'expérience Lyon..."
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 transition-colors ${
                                        errors.title ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-emerald-500'
                                    }`}
                                />
                                {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
                                <p className="text-sm text-slate-500 mt-1">
                                    Choisissez un titre accrocheur qui décrit votre post
                                </p>
                            </div>


                            {/* Contenu */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Votre message *
                                </label>
                                <textarea
                                    value={formData.content}
                                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                                    rows={8}
                                    placeholder="Partagez votre expérience, posez votre question ou lancez un débat...

Quelques idées :
• Racontez votre parcours d'investisseur
• Partagez une bonne affaire ou une opportunité
• Posez une question précise à la communauté
• Donnez votre avis sur une tendance du marché
• Demandez des conseils sur une situation"
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 transition-colors resize-none ${
                                        errors.content ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-emerald-500'
                                    }`}
                                />
                                {errors.content && <p className="text-red-600 text-sm mt-1">{errors.content}</p>}
                                <p className="text-sm text-slate-500 mt-1">
                                    Soyez authentique et détaillé pour susciter l'engagement
                                </p>
                            </div>

                            {/* Tags */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Tags (optionnel)
                                </label>
                                <input
                                    type="text"
                                    value={formData.tags}
                                    onChange={(e) => setFormData({...formData, tags: e.target.value})}
                                    placeholder="LMNP, Lyon, Premier achat, Conseils (séparés par des virgules)"
                                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                                />
                                <p className="text-sm text-slate-500 mt-1">
                                    Ajoutez des mots-clés pour aider les autres à trouver votre post
                                </p>
                            </div>

                            {/* Zone de drop pour fichiers */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Photos et documents (optionnel)
                                </label>
                                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-emerald-400 transition-colors">
                                    <div className="space-y-2">
                                        <div className="text-4xl">📎</div>
                                        <div className="text-sm text-slate-600">
                      <span className="text-emerald-600 font-medium cursor-pointer hover:underline">
                        Cliquez pour ajouter
                      </span> ou glissez vos fichiers ici
                                        </div>
                                        <div className="text-xs text-slate-500">
                                            Images, PDF, documents (max 10MB par fichier)
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Aperçu du post */}
                            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                                <h4 className="font-medium text-slate-900 mb-2">Aperçu de votre post :</h4>
                                <div className="bg-white rounded-lg p-4 border border-slate-200">
                                    <div className="flex items-center space-x-3 mb-3">
                                        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                                            👤
                                        </div>
                                        <div>
                                            <div className="font-medium text-slate-900">Votre nom</div>
                                            <div className="text-sm text-slate-500">Maintenant • {formData.category || 'Sélectionnez un espace'}</div>
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-slate-900 mb-2">
                                        {formData.title || 'Votre titre apparaîtra ici...'}
                                    </h3>
                                    <p className="text-slate-600 text-sm">
                                        {formData.content || 'Votre contenu apparaîtra ici...'}
                                    </p>
                                </div>
                            </div>

                            {/* Boutons */}
                            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-200">
                                <button
                                    type="button"
                                    onClick={onBack}
                                    className="px-6 py-3 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold flex items-center justify-center space-x-2"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>Publier le post</span>
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Conseils */}
                    <div className="mt-6 bg-emerald-50 rounded-xl p-6 border border-emerald-200">
                        <h3 className="font-semibold text-emerald-900 mb-3">💡 Conseils pour un post réussi</h3>
                        <ul className="space-y-1 text-sm text-emerald-800">
                            <li>• Soyez authentique et partagez votre vraie expérience</li>
                            <li>• Utilisez un titre clair et engageant</li>
                            <li>• Structurez votre contenu avec des paragraphes</li>
                            <li>• Ajoutez des détails concrets (chiffres, lieux, etc.)</li>
                            <li>• Encouragez les discussions avec des questions ouvertes</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreatePostView;