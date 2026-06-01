import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../pages/Home.vue'), meta: { title: '点单' } },
  { path: '/cart', name: 'cart', component: () => import('../pages/Cart.vue'), meta: { title: '购物车' } },
  { path: '/messages', name: 'messages', component: () => import('../pages/Messages.vue'), meta: { title: '留言' } },
  { path: '/stats', name: 'stats', component: () => import('../pages/Stats.vue'), meta: { title: '统计' } },
  { path: '/settings', name: 'settings', component: () => import('../pages/Settings.vue'), meta: { title: '设置' } },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
