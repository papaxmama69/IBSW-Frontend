/** 统一响应格式 */
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T | null
  timestamp: number
}

/** 统一分页请求参数 */
export interface PageParams {
  pageNum?: number
  pageSize?: number
}

/** 统一分页返回格式 */
export interface PageResult<T> {
  records: T[]
  total: number
  pages: number
  current: number
  size: number
}
