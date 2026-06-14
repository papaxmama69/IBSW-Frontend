import { ref } from 'vue'

interface PaginationState {
  current: number
  size: number
  total: number
  pages: number
}

export function usePagination(initialSize = 10) {
  const pagination = ref<PaginationState>({
    current: 1,
    size: initialSize,
    total: 0,
    pages: 0,
  })

  function setPage(current: number) {
    pagination.value.current = current
  }

  function setTotal(total: number) {
    pagination.value.total = total
    pagination.value.pages = Math.ceil(total / pagination.value.size)
  }

  function nextPage() {
    if (pagination.value.current < pagination.value.pages) {
      pagination.value.current++
    }
  }

  function reset() {
    pagination.value.current = 1
    pagination.value.total = 0
    pagination.value.pages = 0
  }

  return { pagination, setPage, setTotal, nextPage, reset }
}
