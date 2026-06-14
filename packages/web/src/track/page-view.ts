import { TrackEvent } from './events'

/**
 * 页面浏览埋点
 * @param pageName - 页面名称
 * @param params - 额外参数
 */
export function trackPageView(pageName: string, params?: Record<string, unknown>): void {
  // TODO: 接入埋点 SDK 后调用对应方法
  if (import.meta.env.DEV) {
    console.debug(`[Track] ${TrackEvent.PAGE_VIEW}: ${pageName}`, params)
  }
}
