import { ref, type Ref } from 'vue'

/**
 * 防抖 ref
 * @param delay - 延迟毫秒数
 */
export function useDebounce<T>(value: Ref<T>, delay = 300) {
  const debouncedValue = ref(value.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null

  const update = (newVal: T) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debouncedValue.value = newVal
    }, delay)
  }

  return { debouncedValue, update }
}

/**
 * 节流函数（防止按钮重复提交）
 * @param fn - 需要节流的函数
 * @param delay - 节流间隔，默认 2000ms
 */
export function useThrottle<T extends (...args: unknown[]) => unknown>(fn: T, delay = 2000) {
  let lastTime = 0

  return (...args: Parameters<T>): ReturnType<T> | undefined => {
    const now = Date.now()
    if (now - lastTime < delay) return undefined
    lastTime = now
    return fn(...args) as ReturnType<T>
  }
}
