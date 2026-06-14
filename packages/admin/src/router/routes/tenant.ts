import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/tenant',
    name: 'TenantManage',
    component: () => import('@/views/tenant/Index.vue'),
    meta: { title: '租户管理', icon: 'OfficeBuilding' },
  },
]

export default routes
