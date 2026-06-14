/** 订单视图对象 */
export interface OrderVO {
  id: number
  orderNo: string
  totalAmount: number
  payAmount: number
  discountAmount: number
  status: number
  statusDesc: string
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  remark?: string
  payTime: string | null
  deliverTime: string | null
  expireTime: string
  createTime: string
  items: OrderItemVO[]
}

/** 订单明细视图对象 */
export interface OrderItemVO {
  goodsId: number
  goodsName: string
  specDesc: string
  mainImage: string
  price: number
  quantity: number
  totalPrice: number
}

/** 创建订单请求 */
export interface OrderCreateRequest {
  items: { goodsId: number; specId: number; quantity: number }[]
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  remark?: string
}

/** 订单查询参数 */
export interface OrderQueryParams {
  pageNum?: number
  pageSize?: number
  status?: number
  keyword?: string
}
