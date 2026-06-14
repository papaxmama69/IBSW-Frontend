import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/menu',
    name: 'MenuManage',
    component: () => import('@/views/menu/Index.vue'),
    meta: { title: '菜单管理', icon: 'Menu' },
  },
]

export default routes
