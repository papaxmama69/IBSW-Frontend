/** 售后视图对象 */
export interface AftersaleVO {
  id: number
  orderId: number
  orderNo: string
  orderItemId: number | null
  type: number
  typeDesc: string
  reason: string
  refundAmount: number
  applyRemark?: string
  status: number
  statusDesc: string
  rejectReason?: string
  logisticsInfo?: AftersaleLogisticsVO
  createTime: string
}

/** 售后物流视图对象 */
export interface AftersaleLogisticsVO {
  logisticsCompany: string
  logisticsNo: string
  senderName: string
  senderPhone: string
  sendTime: string | null
}

/** 售后申请请求 */
export interface AftersaleApplyRequest {
  orderId: number
  orderNo: string
  orderItemId?: number
  type: number
  reason: string
  refundAmount: number
  applyRemark?: string
}

/** 售后物流提交请求 */
export interface AftersaleLogisticsRequest {
  aftersaleId: number
  logisticsCompany: string
  logisticsNo: string
  senderName: string
  senderPhone: string
}

/** 售后查询参数 */
export interface AftersaleQueryParams {
  userId?: number
  pageNum?: number
  pageSize?: number
  status?: number
}
