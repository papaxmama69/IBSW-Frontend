import { ref, onUnmounted } from 'vue'

/**
 * 倒计时（用于订单支付超时展示）
 * @param targetTime - 目标时间字符串或时间戳
 */
export function useCountdown(targetTime: string | number) {
  const remaining = ref(0)
  const expired = ref(false)
  let timer: ReturnType<typeof setInterval> | null = null

  function start() {
    const target = new Date(targetTime).getTime()

    timer = setInterval(() => {
      const diff = target - Date.now()
      remaining.value = Math.max(0, Math.floor(diff / 1000))

      if (diff <= 0) {
        expired.value = true
        if (timer) clearInterval(timer)
      }
    }, 1000)
  }

  onUnmounted(() => { if (timer) clearInterval(timer) })

  return { remaining, expired, start }
}
