/**
 * 埋点模块初始化入口
 * 后续接入第三方埋点（如神策、GrowingIO）时，在此处初始化 SDK
 * 当前为空壳骨架，不侵入现有业务分层
 */

export { TrackEvent } from './events'
export { trackPageView } from './page-view'
export { trackAction } from './action'

export function initTrack(): void {
  // TODO: 接入埋点 SDK 时填写初始化逻辑
}
