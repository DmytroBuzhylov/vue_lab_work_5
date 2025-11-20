import { createRouter, createWebHistory } from 'vue-router';
import FeedView from '../views/FeedView.vue';
import AuthorProfileView from '../views/AuthorProfileView.vue';
import CreatePostView from '../views/CreatePostView.vue';
import CreateAuthorView from '../views/CreateAuthorView.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: FeedView },
        { path: '/author/:id', component: AuthorProfileView },
        { path: '/create-post', component: CreatePostView },
        { path: '/create-author', component: CreateAuthorView },
    ]
});

export default router;