/**
 * 用户行为埋点
 * @param event - 事件名（从 TrackEvent 常量取值）
 * @param params - 事件参数
 */
export function trackAction(event: string, params?: Record<string, unknown>): void {
  // TODO: 接入埋点 SDK 后调用对应方法
  if (import.meta.env.DEV) {
    console.debug(`[Track] ${event}`, params)
  }
}
