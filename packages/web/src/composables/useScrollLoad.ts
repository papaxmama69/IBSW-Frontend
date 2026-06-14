import { ref, onMounted, onUnmounted } from 'vue'

/**
 * 页面滚动加载（用于 Feed 流无限滚动）
 * @param loadFn - 加载更多数据的函数
 * @param threshold - 距离底部阈值（px），默认 100
 */
export function useScrollLoad(loadFn: () => Promise<void>, threshold = 100) {
  const loading = ref(false)
  const finished = ref(false)

  function onScroll() {
    if (loading.value || finished.value) return

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    const windowHeight = window.innerHeight
    const docHeight = document.documentElement.scrollHeight

    if (docHeight - scrollTop - windowHeight <= threshold) {
      loading.value = true
      loadFn().finally(() => { loading.value = false })
    }
  }

  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
  onUnmounted(() => window.removeEventListener('scroll', onScroll))

  return { loading, finished }
}
