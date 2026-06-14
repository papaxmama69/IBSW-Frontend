import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/aftersale',
    name: 'AftersaleManage',
    component: () => import('@/views/aftersale/Index.vue'),
    meta: { title: '售后管理', icon: 'Service' },
  },
]

export default routes
