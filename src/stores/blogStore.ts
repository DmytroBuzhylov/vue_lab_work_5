import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface Author {
    id: string;
    name: string;
    avatar: string;
}

export interface Post {
    id: string;
    authorId: string;
    title: string;
    body: string;
    type: PostType;
}

export type PostType = 'Games' | 'Sports' | 'Study' | 'Other';

export const postTypeColors: Record<PostType, string> = {
    Games: 'badge-primary',
    Sports: 'badge-secondary',
    Study: 'badge-accent',
    Other: 'badge-ghost'
};

export const useBlogStore = defineStore('blog', () => {
    const authors = ref<Author[]>([
        { id: '1', name: 'Jinx', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jinx' },
        { id: '2', name: 'Vi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vi' }
    ]);

    const posts = ref<Post[]>([
        { id: '101', authorId: '1', title: 'Arcane Season 2', body: 'Wow, that was intense!', type: 'Games' },
        { id: '102', authorId: '2', title: 'Boxing Training', body: 'Hit hard, hit fast.', type: 'Sports' }
    ]);

    const addAuthor = (name: string, avatar: string) => {
        const newAuthor: Author = {
            id: Date.now().toString(),
            name,
            avatar
        };
        authors.value.push(newAuthor);
        return newAuthor.id;
    };

    const addPost = (post: Omit<Post, 'id'>) => {
        posts.value.push({
            ...post,
            id: Date.now().toString()
        });
    };

    const getAuthorById = (id: string) => authors.value.find(a => a.id === id);

    const getPostsByAuthorId = (authorId: string) =>
        posts.value.filter(p => p.authorId === authorId);

    return {
        authors,
        posts,
        addAuthor,
        addPost,
        getAuthorById,
        getPostsByAuthorId
    };
});