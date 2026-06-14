import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/order',
    name: 'OrderManage',
    component: () => import('@/views/order/Index.vue'),
    meta: { title: '订单管理', icon: 'Tickets' },
  },
]

export default routes
