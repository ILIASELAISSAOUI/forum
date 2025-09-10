import { useState } from 'react';
import { Post } from '../types/forum';
import { MOCK_POSTS } from '../mock/mockData'

export const useForum = () => {
    const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
    const [loading, setLoading] = useState(false);
    const addPost = (post: Post) => {
        setPosts(prev => [post, ...prev]);
    };

    const updatePost = (id: number, updates: Partial<Post>) => {
        setPosts(prev => prev.map(post =>
            post.id === id ? { ...post, ...updates } : post
        ));
    };

    return {
        posts,
        setPosts,
        loading,
        setLoading,
        addPost,
        updatePost
    };
};