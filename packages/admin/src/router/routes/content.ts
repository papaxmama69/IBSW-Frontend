import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/content',
    name: 'ContentManage',
    component: () => import('@/views/content/Index.vue'),
    meta: { title: '内容管理', icon: 'Document' },
  },
]

export default routes
