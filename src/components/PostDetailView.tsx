import { useState } from 'react';
import {
    Heart,
    Share2,
    MessageSquare,
    ArrowLeft,
    Flag,
    Send,
    Paperclip
} from 'lucide-react';
import CommentCard from '../components/CommentCard';

interface PostDetailViewProps {
    onBack: () => void;
}

const PostDetailView = ({ onBack }:PostDetailViewProps) => {
    const [newComment, setNewComment] = useState('');
    const [isLiked, setIsLiked] = useState(true);
    const [likesCount, setLikesCount] = useState(128);

    const comments = [
        {
            id: 1,
            author: { name: "Expert Conseil", avatar: "👨‍🏫", role: "Expert" },
            content: "Excellent partage ! J'ajouterais qu'il faut bien vérifier la clause de révision de loyer dans le bail. Souvent négligée mais cruciale pour la rentabilité.",
            timeAgo: "1h",
            likes: 12,
            replies: 2
        },
        {
            id: 2,
            author: { name: "Sophie Investisseuse", avatar: "👩‍💼", role: "Membre" },
            content: "Merci pour ce retour ! J'ai exactement le même projet à Lyon. Est-ce que tu peux partager le quartier en privé ?",
            timeAgo: "2h",
            likes: 5,
            replies: 0
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
            {/* Header */}
            <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <div className="container mx-auto px-3 py-2">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={onBack}
                            className="flex items-center space-x-1.5 text-slate-600 hover:text-slate-900 transition-colors text-sm"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Retour au forum</span>
                        </button>

                        <div className="flex items-center space-x-1.5">
                            <button className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-50 transition-colors">
                                <Share2 className="w-4 h-4 text-slate-600" />
                            </button>
                            <button className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-50 transition-colors">
                                <Flag className="w-4 h-4 text-slate-600" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-3 py-4 max-w-3xl">
                {/* Post principal */}
                <div className="bg-white rounded-lg p-5 shadow-sm border border-slate-200 mb-4">
                    {/* En-tête auteur */}
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-lg">
                            👩‍💼
                        </div>
                        <div>
                            <div className="flex items-center space-x-1.5">
                                <h4 className="text-sm font-semibold text-slate-900">Marie Dubois</h4>
                                <span className="text-xs text-slate-500">• 245 pts</span>
                            </div>
                            <div className="text-xs text-slate-600">Investisseuse débutante</div>
                            <div className="text-xs text-slate-500">Publié il y a 2h dans Retours d'expérience</div>
                        </div>
                    </div>

                    {/* Titre */}
                    <h1 className="text-lg font-bold text-slate-900 mb-4 text-left">
                        Ma première acquisition LMNP : les erreurs que j'ai évitées
                    </h1>

                    {/* Contenu */}
                    <div className="text-slate-700 mb-4 text-left space-y-3">
                        <p className="text-sm leading-relaxed">
                            Salut la communauté ! Je partage avec vous mon parcours sur ma première acquisition en LMNP.
                            Après 6 mois de recherches, j'ai finalement trouvé un T2 à Lyon qui correspond à mes critères.
                        </p>
                        <p className="text-sm leading-relaxed">
                            <strong>Voici les principales erreurs que j'ai évitées grâce à vos conseils :</strong>
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li>Ne pas vérifier l'état de la copropriété (j'ai demandé les 3 derniers PV d'AG)</li>
                            <li>Sous-estimer les frais de notaire (j'avais prévu 8% au lieu de 7%)</li>
                            <li>Oublier les frais d'agence immobilière (3% du prix)</li>
                            <li>Ne pas négocier les frais bancaires</li>
                        </ul>
                        <p className="text-sm leading-relaxed">
                            Au final : T2 de 45m², acheté 285k€, travaux 15k€, loué 950€/mois.
                            Rentabilité nette : 8.2% la première année !
                        </p>
                        <p className="text-sm leading-relaxed">
                            Merci encore à tous ceux qui m'ont aidée sur ce forum. N'hésitez pas si vous avez des questions !
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                        {["LMNP", "Lyon", "Premier achat", "Conseils"].map((tag) => (
                            <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs rounded">
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => {
                                    setIsLiked(!isLiked);
                                    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
                                }}
                                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-colors ${
                                    isLiked
                                        ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                        : 'hover:bg-slate-50 text-slate-600'
                                }`}
                            >
                                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                                <span className="text-sm font-medium">{likesCount}</span>
                            </button>

                            <div className="flex items-center space-x-1.5 text-slate-600">
                                <MessageSquare className="w-4 h-4" />
                                <span className="text-sm font-medium">18 commentaires</span>
                            </div>

                            <button className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md hover:bg-slate-50 text-slate-600 transition-colors">
                                <Share2 className="w-4 h-4" />
                                <span className="text-sm font-medium">5 partages</span>
                            </button>
                        </div>

                        <div className="text-xs text-slate-500">
                            234 vues
                        </div>
                    </div>
                </div>

                {/* Section commentaires */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                    <div className="p-4 border-b border-slate-200">
                        <h3 className="text-sm font-semibold text-slate-900">18 Commentaires</h3>
                    </div>

                    {/* Formulaire de commentaire */}
                    <div className="p-4 border-b border-slate-200 bg-slate-50">
                        <div className="flex space-x-3">
                            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                                👤
                            </div>
                            <div className="flex-1">
                                <textarea
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Partager votre expérience ou poser une question..."
                                    rows={2}
                                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
                                />
                                <div className="flex items-center justify-between mt-2">
                                    <button className="p-1.5 text-slate-500 hover:text-slate-700 rounded-md hover:bg-slate-100">
                                        <Paperclip className="w-3.5 h-3.5" />
                                    </button>

                                    <button
                                        disabled={!newComment.trim()}
                                        className="bg-emerald-600 text-white px-3 py-1.5 text-sm rounded-md hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1.5"
                                    >
                                        <Send className="w-3.5 h-3.5" />
                                        <span>Commenter</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Liste des commentaires */}
                    <div className="divide-y divide-slate-200">
                        {comments.map((comment) => (
                            <CommentCard key={comment.id} comment={comment} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostDetailView;