import { useState } from 'react';
import PostDetailView from '../components/PostDetailView'
import CreatePostView from '../components/CreatePostView'
import PostCard from '../components/PostCard'
import {Post} from '../types/forum'
import {useForum} from '../hooks/useForum'
import {
    Search,
    Filter,
    Plus,
    TrendingUp,
    ChevronRight,
    Bell,
    Menu,
    X,
    Users,
    Hash
} from 'lucide-react';

const ForumTwimmo = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('recent');
    const [searchQuery, setSearchQuery] = useState('');
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    const [currentView, setCurrentView] = useState('home');
    const { posts, addPost } = useForum();

    const categories = [
        { id: 'all', name: 'Fil principal', count: 2847, icon: '🏠', color: 'emerald' },
        { id: 'conseils', name: 'Conseils & Astuces', count: 892, icon: '💡', color: 'emerald' },
        { id: 'experiences', name: 'Retours d\'expérience', count: 654, icon: '📖', color: 'blue' },
        { id: 'deals', name: 'Bons plans & Opportunités', count: 423, icon: '🎯', color: 'purple' },
        { id: 'questions', name: 'Questions & Réponses', count: 356, icon: '❓', color: 'orange' },
        { id: 'reussites', name: 'Success Stories', count: 298, icon: '🏆', color: 'green' },
        { id: 'debats', name: 'Débats & Opinions', count: 224, icon: '💬', color: 'red' }
    ];

    const trendingTopics = [
        { tag: "LMNP", posts: 234, trending: true },
        { tag: "Bordeaux", posts: 156, trending: true },
        { tag: "Fiscalité", posts: 189, trending: false },
        { tag: "Rénovation", posts: 145, trending: false },
        { tag: "Financement", posts: 167, trending: true }
    ];

    if (currentView === 'post-detail') {
        return <PostDetailView onBack={() => setCurrentView('home')} />;
    }

    if (currentView === 'create-post') {
        return <CreatePostView onBack={() => setCurrentView('home')} categories={categories} />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
            {/* Header */}
            <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <div className="container mx-auto px-3 py-2">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                <img src="/images/twimmo.png" alt="Twimmo" className="w-7 h-7" />
                                <div>
                                    <h1 className="text-base font-bold text-slate-800">Forum Twimmo</h1>
                                    <p className="text-xs text-slate-600 hidden sm:block">Communauté des investisseurs</p>
                                </div>
                            </div>

                            {/* Navigation desktop */}
                            <nav className="hidden lg:flex space-x-4">
                                <a href="#" className="text-sm text-slate-600 hover:text-emerald-600 transition-colors font-medium">Accueil</a>
                                <a href="#" className="text-sm text-slate-600 hover:text-emerald-600 transition-colors font-medium">Trending</a>
                                <a href="#" className="text-sm text-slate-600 hover:text-emerald-600 transition-colors font-medium">Mes posts</a>
                            </nav>
                        </div>

                        <div className="flex items-center space-x-2">
                            <div className="relative hidden sm:block">
                                <Bell className="w-4 h-4 text-slate-600 hover:text-emerald-600 cursor-pointer" />
                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                            </div>

                            <button
                                onClick={() => setCurrentView('create-post')}
                                className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 py-1.5 rounded-md hover:shadow-lg transition-all duration-300 text-sm font-semibold flex items-center space-x-1.5"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">Nouveau post</span>
                            </button>

                            {/* Menu mobile */}
                            <button
                                onClick={() => setShowMobileMenu(!showMobileMenu)}
                                className="lg:hidden p-1.5 text-slate-600"
                            >
                                {showMobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Menu mobile */}
                    {showMobileMenu && (
                        <div className="lg:hidden mt-3 pb-3 border-t border-slate-200 pt-3">
                            <nav className="space-y-1">
                                <a href="#" className="block text-sm text-slate-600 hover:text-emerald-600 py-1.5">Accueil</a>
                                <a href="#" className="block text-sm text-slate-600 hover:text-emerald-600 py-1.5">Trending</a>
                                <a href="#" className="block text-sm text-slate-600 hover:text-emerald-600 py-1.5">Mes posts</a>
                            </nav>
                        </div>
                    )}
                </div>
            </header>

            <div className="container mx-auto px-3 py-4">
                <div className="grid lg:grid-cols-4 gap-4">
                    {/* Sidebar gauche */}
                    <div className="lg:col-span-1 order-2 lg:order-1">
                        <div className="space-y-4">
                            {/* Trending Topics */}
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
                                <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center space-x-1.5">
                                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                                    <span>Trending</span>
                                </h3>
                                <div className="space-y-2">
                                    {trendingTopics.map((topic, index) => (
                                        <div key={index} className="flex items-center justify-between p-1.5 rounded-md hover:bg-slate-50 cursor-pointer">
                                            <div className="flex items-center space-x-1.5">
                                                <div className="text-xs font-medium text-slate-900">#{topic.tag}</div>
                                                {topic.trending && (
                                                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                                                )}
                                            </div>
                                            <div className="text-xs text-slate-500">{topic.posts}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Membres actifs */}
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
                                <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center space-x-1.5">
                                    <Users className="w-4 h-4 text-emerald-600" />
                                    <span>Membres actifs</span>
                                </h3>
                                <div className="space-y-2">
                                    {[
                                        { name: "Expert Immo", status: "en ligne", avatar: "👨‍🏫" },
                                        { name: "Marie Pro", status: "en ligne", avatar: "👩‍💼" },
                                        { name: "Paul Mentor", status: "il y a 5min", avatar: "👨‍💻" }
                                    ].map((member, index) => (
                                        <div key={index} className="flex items-center space-x-2">
                                            <div className="relative">
                                                <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-xs">
                                                    {member.avatar}
                                                </div>
                                                {member.status === "en ligne" && (
                                                    <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-white"></div>
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-medium text-slate-900 truncate">{member.name}</p>
                                                <p className="text-xs text-slate-500">{member.status}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feed principal */}
                    <div className="lg:col-span-3 order-1 lg:order-2">
                        <div className="space-y-4">
                            {/* Barre de recherche et filtres */}
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
                                <div className="flex flex-col lg:flex-row gap-3">
                                    <div className="flex-1 relative">
                                        <Search className="w-4 h-4 absolute left-2.5 top-1/2 transform -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            placeholder="Rechercher dans le forum..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                        />
                                    </div>

                                    <div className="flex gap-2">
                                        <select
                                            value={sortBy}
                                            onChange={(e) => setSortBy(e.target.value)}
                                            className="px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500 bg-white"
                                        >
                                            <option value="recent">Plus récents</option>
                                            <option value="popular">Populaires</option>
                                            <option value="trending">Trending</option>
                                            <option value="discussed">Plus commentés</option>
                                        </select>

                                        <button className="px-3 py-2 border border-slate-200 rounded-md hover:bg-slate-50 flex items-center space-x-1.5">
                                            <Filter className="w-3.5 h-3.5" />
                                            <span className="hidden sm:inline text-sm">Filtres</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Feed des posts */}
                            <div className="space-y-3">
                                {posts.map((post:Post) => (
                                    <PostCard
                                        key={post.id}
                                        post={post}
                                        onClick={() => setCurrentView('post-detail')}
                                    />
                                ))}
                            </div>

                            {/* Load more */}
                            <div className="flex justify-center">
                                <button className="px-4 py-2 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors text-sm font-medium">
                                    Charger plus de posts
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForumTwimmo;