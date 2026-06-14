/** 支付发起请求 */
export interface PayCreateRequest {
  orderId: number
  orderNo: string
  payAmount: number
  payMethod: string
  userId: number
  tenantId: number
}

/** 支付视图对象 */
export interface PayVO {
  payId: number
  orderNo: string
  payUrl: string
  payStatus: number
  payAmount: number
  tradeNo: string | null
}

/** 支付流水视图对象 */
export interface PayLogVO {
  id: number
  orderNo: string
  payAmount: number
  payStatus: number
  payMethod: string
  tradeNo: string | null
  createTime: string
}
