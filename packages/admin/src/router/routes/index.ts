import type { RouteRecordRaw } from 'vue-router'
import contentRoutes from './content'
import goodsRoutes from './goods'
import orderRoutes from './order'
import aftersaleRoutes from './aftersale'
import tenantRoutes from './tenant'
import userRoutes from './user'
import menuRoutes from './menu'
import systemRoutes from './system'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/content',
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Index.vue'),
    meta: { title: '登录', hidden: true },
  },
  ...contentRoutes,
  ...goodsRoutes,
  ...orderRoutes,
  ...aftersaleRoutes,
  ...tenantRoutes,
  ...userRoutes,
  ...menuRoutes,
  ...systemRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: { title: '404', hidden: true },
  },
]

export default routes
