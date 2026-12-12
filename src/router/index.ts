import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { useUserStore } from '../stores/user'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

const protectedRoutes = ['Checkout', 'UserCenter']

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  if (protectedRoutes.includes(to.name as string) && !userStore.isLoggedIn) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

router.afterEach(() => {
  window.scrollTo(0, 0)
})

export default router
