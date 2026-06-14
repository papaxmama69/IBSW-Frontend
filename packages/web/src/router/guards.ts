import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/user'

export function setupRouterGuards(router: Router) {
  // 路由守卫：未登录自动跳转
  router.beforeEach((to, _from, next) => {
    const userStore = useUserStore()

    // 游客可访问的路由名称白名单
    const guestRouteNames = ['Home', 'ContentDetail', 'GoodsDetail', 'Login', 'NotFound']

    if (guestRouteNames.includes(to.name as string) || !to.meta.requiresAuth) {
      next()
      return
    }

    // 需登录页面：检查登录态
    if (!userStore.isLoggedIn) {
      next(`/login?redirect=${to.path}`)
      return
    }

    next()
  })

  // 登录页已登录自动重定向到首页
  router.beforeEach((to, _from, next) => {
    const userStore = useUserStore()
    if (to.name === 'Login' && userStore.isLoggedIn) {
      next('/home')
      return
    }
    next()
  })
}
