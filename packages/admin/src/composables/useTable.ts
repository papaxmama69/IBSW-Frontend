import { ref, reactive, type Ref } from 'vue'
import type { TableQueryParams, SortParams } from '@/types'
import type { PageResult } from '@ibsw/shared'

/**
 * 通用表格增删改查逻辑
 * @param fetchFn - 分页查询函数（接受 TableQueryParams，返回 PageResult）
 */
export function useTable<T>(fetchFn: (params: TableQueryParams) => Promise<PageResult<T>>) {
  const loading = ref(false)
  const data: Ref<T[]> = ref([])
  const queryParams = reactive<TableQueryParams>({
    pageNum: 1,
    pageSize: 10,
  })
  const total = ref(0)
  const selectedRows: Ref<T[]> = ref([])

  async function fetchData() {
    loading.value = true
    try {
      const result = await fetchFn({ ...queryParams })
      data.value = result.records
      total.value = result.total
    } finally {
      loading.value = false
    }
  }

  function onSearch(params: Record<string, unknown>) {
    Object.assign(queryParams, params, { pageNum: 1 })
    fetchData()
  }

  function onPageChange(page: number) {
    queryParams.pageNum = page
    fetchData()
  }

  function onSortChange({ prop, order }: SortParams) {
    queryParams.sortField = prop
    queryParams.sortOrder = order === 'ascending' ? 'asc' : 'desc'
    fetchData()
  }

  function onReset() {
    Object.keys(queryParams).forEach((k) => {
      if (!['pageNum', 'pageSize'].includes(k)) {
        delete (queryParams as Record<string, unknown>)[k]
      }
    })
    queryParams.pageNum = 1
    fetchData()
  }

  return {
    loading, data, queryParams, total, selectedRows,
    fetchData, onSearch, onPageChange, onSortChange, onReset,
  }
}
