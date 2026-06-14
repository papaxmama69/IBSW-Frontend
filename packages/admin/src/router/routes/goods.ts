import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/goods',
    name: 'GoodsManage',
    component: () => import('@/views/goods/Index.vue'),
    meta: { title: '商品管理', icon: 'Goods' },
  },
]

export default routes
