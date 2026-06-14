/** 接口路径常量（避免硬编码字符串） */
export const ApiPath = {
  // JWT 认证服务 (ibsw-auth)
  AUTH_LOGIN: '/auth/login',
  AUTH_REFRESH: '/auth/refresh',
  AUTH_LOGOUT: '/auth/logout',

  // 会员 (ibsw-user)
  MEMBER_REGISTER: '/ums/member/register',
  MEMBER_INFO: (id: number) => `/ums/member/${id}`,
  MEMBER_UPDATE: '/ums/member/update',

  // 灵感内容 (ibsw-content)
  CONTENT_LIST: '/content/list',
  CONTENT_DETAIL: (id: number) => `/content/detail/${id}`,
  CONTENT_LIKE: (id: number) => `/content/like/${id}`,
  CONTENT_COLLECT: (id: number) => `/content/collect/${id}`,
  CONTENT_COMMENT: '/content/comment',
  CONTENT_COMMENT_DELETE: (id: number) => `/content/comment/${id}`,
  CONTENT_COMMENT_LIST: (contentId: number) => `/content/comment/list/${contentId}`,

  // 商品 (ibsw-goods)
  GOODS_LIST: '/goods/list',
  GOODS_DETAIL: (id: number) => `/goods/detail/${id}`,
  CATEGORY_TREE: '/category/tree',

  // 购物车 (ibsw-cart)
  CART_ADD: '/cart/add',
  CART_LIST: '/cart/list',
  CART_UPDATE: '/cart/update',
  CART_SELECT: '/cart/select',
  CART_DELETE: '/cart/delete',
  CART_CLEAR: '/cart/clear',
  CART_SETTLE: '/cart/settle',

  // 订单 (ibsw-order)
  ORDER_CREATE: '/order/create',
  ORDER_LIST: '/order/list',
  ORDER_DETAIL: (id: number) => `/order/detail/${id}`,
  ORDER_CANCEL: (id: number) => `/order/cancel/${id}`,
  ORDER_CONFIRM: (id: number) => `/order/confirm/${id}`,

  // 支付 (ibsw-pay)
  PAY_CREATE: '/pay/create',
  PAY_LOG_LIST: '/pay/log/list',

  // 售后 (ibsw-aftersale)
  AFTERSALE_APPLY: '/aftersale/apply',
  AFTERSALE_LIST: '/aftersale/list',
  AFTERSALE_DETAIL: (id: number) => `/aftersale/detail/${id}`,
  AFTERSALE_LOGISTICS: '/aftersale/logistics',
} as const
