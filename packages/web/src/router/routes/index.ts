import type { RouteRecordRaw } from 'vue-router'
import homeRoutes from './home'
import contentRoutes from './content'
import goodsRoutes from './goods'
import cartRoutes from './cart'
import orderRoutes from './order'
import aftersaleRoutes from './aftersale'
import userRoutes from './user'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  ...homeRoutes,
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Index.vue'),
    meta: { title: '登录' },
  },
  ...contentRoutes,
  ...goodsRoutes,
  ...cartRoutes,
  ...orderRoutes,
  ...aftersaleRoutes,
  ...userRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: { title: '404' },
  },
]

export default routes
