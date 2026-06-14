/**
 * 埋点事件名常量
 * 所有事件名统一定义，避免硬编码字符串
 */
export const TrackEvent = {
  // 页面浏览
  PAGE_VIEW: 'page_view',

  // 内容
  CONTENT_CLICK: 'content_click',
  CONTENT_LIKE: 'content_like',
  CONTENT_COLLECT: 'content_collect',
  CONTENT_COMMENT: 'content_comment',

  // 商品
  GOODS_CLICK: 'goods_click',
  GOODS_ADD_CART: 'goods_add_cart',

  // 购物车
  CART_VIEW: 'cart_view',
  CART_SELECT: 'cart_select',
  CART_DELETE: 'cart_delete',

  // 订单
  ORDER_CREATE: 'order_create',
  ORDER_PAY: 'order_pay',
  ORDER_CONFIRM: 'order_confirm',

  // 售后
  AFTERSALE_APPLY: 'aftersale_apply',
} as const
