import { useState } from 'react';

import {Comment} from "../types/forum"
import {Heart,Shield} from 'lucide-react';

interface CommentCardProps {
    comment: Comment;
}

const CommentCard = ({ comment }:CommentCardProps) => {
    const [isLiked, setIsLiked] = useState(false);
    const [showReplyForm, setShowReplyForm] = useState(false);
    const [replyText, setReplyText] = useState('');

    return (
        <div className="p-4">
            <div className="flex space-x-3">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                    {comment.author.avatar}
                </div>

                <div className="flex-1">
                    {/* En-tête */}
                    <div className="flex items-center space-x-1.5 mb-2">
                        <span className="text-sm font-medium text-slate-900">{comment.author.name}</span>
                        {comment.author.role === "Expert" && (
                            <Shield className="w-3 h-3 text-blue-600" />
                        )}
                        <span className="text-xs text-slate-500">• il y a {comment.timeAgo}</span>
                    </div>

                    {/* Contenu */}
                    <p className="text-slate-700 text-sm mb-2 leading-relaxed">{comment.content}</p>

                    {/* Actions */}
                    <div className="flex items-center space-x-3 text-xs">
                        <button
                            onClick={() => setIsLiked(!isLiked)}
                            className={`flex items-center space-x-1 px-2 py-1 rounded transition-colors ${
                                isLiked ? 'text-red-600' : 'text-slate-500 hover:text-slate-700'
                            }`}
                        >
                            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                            <span>{comment.likes + (isLiked ? 1 : 0)}</span>
                        </button>

                        <button
                            onClick={() => setShowReplyForm(!showReplyForm)}
                            className="text-slate-500 hover:text-slate-700 px-2 py-1"
                        >
                            Répondre
                        </button>

                        {comment.replies > 0 && (
                            <button className="text-emerald-600 hover:text-emerald-700 px-2 py-1">
                                Voir {comment.replies} réponse{comment.replies > 1 ? 's' : ''}
                            </button>
                        )}
                    </div>

                    {/* Formulaire de réponse */}
                    {showReplyForm && (
                        <div className="mt-3 pl-3 border-l-2 border-slate-200">
                            <div className="flex space-x-2">
                                <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-xs flex-shrink-0">
                                    👤
                                </div>
                                <div className="flex-1">
                                    <textarea
                                        value={replyText}
                                        onChange={(e) => setReplyText(e.target.value)}
                                        placeholder={`Répondre à ${comment.author.name}...`}
                                        rows={2}
                                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500 resize-none text-xs"
                                    />
                                    <div className="flex justify-end space-x-1.5 mt-1.5">
                                        <button
                                            onClick={() => {
                                                setShowReplyForm(false);
                                                setReplyText('');
                                            }}
                                            className="px-2 py-1 text-xs text-slate-600 hover:text-slate-800"
                                        >
                                            Annuler
                                        </button>
                                        <button
                                            disabled={!replyText.trim()}
                                            className="px-2 py-1 bg-emerald-600 text-white text-xs rounded hover:bg-emerald-700 disabled:opacity-50"
                                        >
                                            Répondre
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CommentCard;