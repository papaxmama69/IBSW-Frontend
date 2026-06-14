/** 全局错误码 */
export const ErrorCode = {
  SUCCESS: 200,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,

  // 业务错误码
  ACCOUNT_ERROR: 1001,       // 账号或密码错误
  ACCOUNT_DISABLED: 1002,    // 账号已被禁用
  PHONE_REGISTERED: 3201,    // 手机号已注册
  GOODS_OFF_SHELF: 6002,     // 商品已下架
  STOCK_INSUFFICIENT: 6003,  // 库存不足
  ORDER_STATUS_ERROR: 8002,  // 订单状态不允许操作
  ORDER_CANNOT_CANCEL: 8003, // 订单无法取消
} as const
