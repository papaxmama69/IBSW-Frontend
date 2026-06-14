import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/aftersale/list',
    name: 'AftersaleList',
    component: () => import('@/views/aftersale/List.vue'),
    meta: { title: '我的售后', requiresAuth: true },
  },
  {
    path: '/aftersale/:id',
    name: 'AftersaleDetail',
    component: () => import('@/views/aftersale/Detail.vue'),
    meta: { title: '售后详情', requiresAuth: true },
  },
]

export default routes
