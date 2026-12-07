import { createRouter, createWebHistory } from 'vue-router';
import Catalog from '../views/Catalog.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Catalog },
    // props: true entrega :id como prop del componente
    { path: '/producto/:id', component: () => import('../views/ProductDetail.vue'), props: true },
    { path: '/carrito', component: () => import('../views/Cart.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});
