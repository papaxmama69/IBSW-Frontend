import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/user',
    name: 'UserManage',
    component: () => import('@/views/user/Index.vue'),
    meta: { title: '用户管理', icon: 'User' },
  },
]

export default routes
