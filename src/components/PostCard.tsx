import { useState } from 'react';
import {Post} from "../types/forum"
import {
    Shield,
    MoreVertical,
    Heart,
    Share2,
    MessageSquare,
    Eye,
    Bookmark
} from 'lucide-react';

interface PostCardProps {
    post: Post;
    onClick: () => void;
}

const PostCard = ({ post, onClick }:PostCardProps) => {
    const [isLiked, setIsLiked] = useState(post.isLiked);
    const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);
    const [likesCount, setLikesCount] = useState(post.likes);

    const handleLike = (e: { stopPropagation: () => void; }) => {
        e.stopPropagation();
        setIsLiked(!isLiked);
        setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
    };

    const handleBookmark = (e: { stopPropagation: () => void; }) => {
        e.stopPropagation();
        setIsBookmarked(!isBookmarked);
    };

    const handleShare = (e: { stopPropagation: () => void; }) => {
        e.stopPropagation();
        // Logic de partage
    };

    return (
        <div
            onClick={onClick}
            className="bg-white rounded-lg p-4 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 cursor-pointer group"
        >
            {/* En-tête du post */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-sm">
                        {post.author.avatar}
                    </div>
                    <div>
                        <div className="flex items-center space-x-1.5">
                            <h4 className="text-sm font-semibold text-slate-900">{post.author.name}</h4>
                            {post.author.role === "Expert certifié" && (
                                <Shield className="w-3 h-3 text-blue-600" title="Expert certifié" />
                            )}
                            <span className="text-xs text-slate-500">• {post.author.reputation} pts</span>
                        </div>
                        <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                            <span>{post.author.role}</span>
                            <span>•</span>
                            <span>il y a {post.timeAgo}</span>
                            <span>•</span>
                            <span className="text-emerald-600 font-medium">{post.category}</span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 hover:bg-slate-100 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <MoreVertical className="w-3.5 h-3.5 text-slate-400" />
                </button>
            </div>

            {/* Titre et contenu */}
            <div className="mb-3">
                <h3 className="text-sm font-semibold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {post.title}
                </h3>
                <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                    {post.content}
                </p>
            </div>

            {/* Media indicator */}
            {post.hasMedia && (
                <div className="mb-3 p-2.5 bg-slate-50 rounded-md border border-slate-200">
                    <div className="flex items-center space-x-1.5 text-xs text-slate-600">
                        <div className="w-6 h-6 bg-emerald-100 rounded flex items-center justify-center">
                            📷
                        </div>
                        <span>Photos et documents attachés</span>
                    </div>
                </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-3">
                {post.tags.map((tag, index) => (
                    <span
                        key={index}
                        onClick={(e) => e.stopPropagation()}
                        className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs rounded hover:bg-emerald-100 hover:text-emerald-700 transition-colors cursor-pointer"
                    >
                        #{tag}
                    </span>
                ))}
            </div>

            {/* Actions et statistiques */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div className="flex items-center space-x-4">
                    <button
                        onClick={handleLike}
                        className={`flex items-center space-x-1.5 px-2 py-1.5 rounded-md transition-colors ${
                            isLiked
                                ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                : 'hover:bg-slate-50 text-slate-600'
                        }`}
                    >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                        <span className="text-xs font-medium">{likesCount}</span>
                    </button>

                    <button
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center space-x-1.5 px-2 py-1.5 rounded-md hover:bg-slate-50 text-slate-600 transition-colors"
                    >
                        <MessageSquare className="w-4 h-4" />
                        <span className="text-xs font-medium">{post.comments}</span>
                    </button>

                    <button
                        onClick={handleShare}
                        className="flex items-center space-x-1.5 px-2 py-1.5 rounded-md hover:bg-slate-50 text-slate-600 transition-colors"
                    >
                        <Share2 className="w-4 h-4" />
                        <span className="text-xs font-medium">{post.shares}</span>
                    </button>
                </div>

                <div className="flex items-center space-x-1.5">
                    <div className="flex items-center space-x-1 text-xs text-slate-500">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{post.views}</span>
                    </div>

                    <button
                        onClick={handleBookmark}
                        className={`p-1.5 rounded-md transition-colors ${
                            isBookmarked
                                ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                                : 'hover:bg-slate-50 text-slate-400'
                        }`}
                    >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PostCard;