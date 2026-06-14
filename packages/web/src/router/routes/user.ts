import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/user/center',
    name: 'UserCenter',
    component: () => import('@/views/user/Center.vue'),
    meta: { title: '个人中心', requiresAuth: true },
  },
]

export default routes
