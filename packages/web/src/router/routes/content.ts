import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/content/:id',
    name: 'ContentDetail',
    component: () => import('@/views/content/Detail.vue'),
    meta: { title: '内容详情' },
  },
]

export default routes
