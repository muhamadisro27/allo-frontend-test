import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'RocketList',
    component: () => import('../views/RocketListView.vue'),
  },
  {
    path: '/rockets/:id',
    name: 'RocketDetail',
    component: () => import('../views/RocketDetailView.vue'),
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
