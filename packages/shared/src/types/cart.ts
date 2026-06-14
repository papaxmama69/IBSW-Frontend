/** 购物车条目视图对象 */
export interface CartItemVO {
  id: number
  goodsId: number
  specId: number
  goodsName: string
  specDesc: string
  mainImage: string
  price: number
  quantity: number
  selected: number
  tenantId: number
  isValid: boolean
  invalidReason: string | null
}

/** 加入购物车请求 */
export interface CartAddRequest {
  goodsId: number
  specId: number
  quantity?: number
}

/** 修改购物车请求 */
export interface CartUpdateRequest {
  id: number
  quantity?: number
  specId?: number
}

/** 结算视图对象（按店铺分组） */
export interface CartSettleGroup {
  tenantId: number
  items: CartSettleItem[]
  totalAmount: number
}

/** 结算条目 */
export interface CartSettleItem {
  id: number
  goodsName: string
  specDesc: string
  price: number
  quantity: number
  mainImage: string
}
