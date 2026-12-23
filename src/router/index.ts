import {
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router'
import { tokenKey, pages } from '../demoState'
import Overview from '../views/Overview.vue'
import Login from '../views/Login.vue'
import UserProfile from '../views/UserProfile.vue'
import FansList from '../views/FansList.vue'
import Safety from '../views/Safety.vue'
const meta = { requiresAuth: true }
const router = createRouter({
  history: pages
    ? createWebHashHistory(import.meta.env.BASE_URL)
    : createWebHistory(),
  routes: [
    { path: '/', component: Overview },
    { path: '/login', component: Login },
    { path: '/user/:id(42|43)', component: UserProfile, meta },
    { path: '/user/:id(42|43)/fans', component: FansList, meta },
    { path: '/safety', component: Safety, meta },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !localStorage.getItem(tokenKey))
    return { path: '/login', query: { redirect: to.fullPath } }
})
export default router
