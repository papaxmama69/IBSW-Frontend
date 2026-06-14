/** 订单状态 */
export const OrderStatus = {
  PENDING_PAY: 0,     // 待支付
  PAID: 1,            // 已支付
  PENDING_DELIVER: 2, // 待发货
  DELIVERED: 3,       // 已发货
  PENDING_RECEIVE: 4, // 待收货
  COMPLETED: 5,       // 已完成
  CANCELLED: 6,       // 已取消
  REFUNDED: 7,        // 已退款
} as const

/** 订单状态标签映射 */
export const OrderStatusLabel: Record<number, string> = {
  [OrderStatus.PENDING_PAY]: '待支付',
  [OrderStatus.PAID]: '已支付',
  [OrderStatus.PENDING_DELIVER]: '待发货',
  [OrderStatus.DELIVERED]: '已发货',
  [OrderStatus.PENDING_RECEIVE]: '待收货',
  [OrderStatus.COMPLETED]: '已完成',
  [OrderStatus.CANCELLED]: '已取消',
  [OrderStatus.REFUNDED]: '已退款',
}

/** 售后状态 */
export const AftersaleStatus = {
  PENDING_AUDIT: 0,  // 待审核
  APPROVED: 1,       // 审核通过
  REJECTED: 2,       // 审核驳回
  RETURNING: 3,      // 退货中
  REFUNDING: 4,      // 退款中
  COMPLETED: 5,      // 已完成
} as const

/** 售后类型 */
export const AftersaleType = {
  REFUND_ONLY: 1,    // 仅退款
  RETURN_REFUND: 2,  // 退货退款
} as const

/** 支付状态 */
export const PayStatus = {
  PENDING: 0,  // 待支付
  SUCCESS: 1,  // 支付成功
  FAILED: 2,   // 支付失败
} as const

/** 商品状态 */
export const GoodsStatus = {
  OFF_SHELF: 0,  // 下架
  ON_SHELF: 1,   // 上架
} as const

/** 内容审核状态 */
export const ContentStatus = {
  APPROVED: 2,  // 审核通过（仅此状态前台可见）
} as const
