/**
 * C端前台独有类型
 * 通用类型复用于 @ibsw/shared/types
 */

/** 首页 Tab 标签 */
export interface HomeTab {
  key: string
  label: string
}

/** 用户收货地址（后续扩展用） */
export interface AddressVO {
  id: number
  receiverName: string
  receiverPhone: string
  province: string
  city: string
  district: string
  detail: string
  isDefault: boolean
}
