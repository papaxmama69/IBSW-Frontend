/** 表格列配置 */
export interface TableColumn {
  prop: string
  label: string
  width?: number | string
  minWidth?: number
  align?: 'left' | 'center' | 'right'
  fixed?: 'left' | 'right'
  sortable?: boolean
  formatter?: (row: Record<string, unknown>) => string
  slot?: string
}

/** 表格查询参数 */
export interface TableQueryParams {
  pageNum: number
  pageSize: number
  sortField?: string
  sortOrder?: 'asc' | 'desc'
  [key: string]: unknown
}

/** 排序参数 */
export interface SortParams {
  prop: string
  order: 'ascending' | 'descending'
}
