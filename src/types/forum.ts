export interface Post {
    id: number;
    title: string;
    content: string;
    author: {
        name: string;
        avatar: string;
        role: string;
        reputation: number;
        followers: number;
    };
    category: string;
    tags: string[];
    likes: number;
    comments: number;
    shares: number;
    views: number;
    timeAgo: string;
    isLiked: boolean;
    isBookmarked: boolean;
    hasMedia: boolean;
}

export interface Comment {
    id: number;
    author: {
        name: string;
        avatar: string;
        role: string;
    };
    content: string;
    timeAgo: string;
    likes: number;
    replies: number;
}

export interface Category {
    id: string;
    name: string;
    count: number;
    icon: string;
    color: string;
}