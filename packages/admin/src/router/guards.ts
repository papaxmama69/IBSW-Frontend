import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/user'

/**
 * 路由守卫配置
 *
 * ===== 微前端（qiankun）预留区域 =====
 * 当前为单应用模式，后续拆分子应用时：
 * 1. 基座路由分发逻辑在此扩展
 *    - 根据路径前缀匹配子应用
 *    - 子应用加载失败后降级到公共错误页
 * 2. 子应用生命周期 hooks 在此注册
 *    - mount: 子应用挂载 → 恢复页面状态
 *    - unmount: 子应用卸载 → 清理全局监听、定时器
 *    - update: 主应用路径变化 → 同步到子应用
 * 3. 全局状态跨应用通信在此初始化
 *    - initGlobalState({ user, tenant, permission })
 *    - 监听 state 变化同步到各子应用
 * =====================================
 */

export function setupRouterGuards(router: Router) {
  router.beforeEach((to, _from, next) => {
    // 白名单：登录页不需要认证
    const whiteList = ['/login']
    const userStore = useUserStore()

    if (whiteList.includes(to.path)) {
      next()
      return
    }

    // 未登录 → 跳转登录页，携带重定向路径
    if (!userStore.isLoggedIn) {
      next(`/login?redirect=${to.path}`)
      return
    }

    next()
  })
}
