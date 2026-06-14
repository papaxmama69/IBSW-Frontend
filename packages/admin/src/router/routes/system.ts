import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/system',
    name: 'SystemConfig',
    component: () => import('@/views/system/Index.vue'),
    meta: { title: '系统配置', icon: 'Setting' },
  },
]

export default routes
