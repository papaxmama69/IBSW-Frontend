export { http, clearAuthData, TOKEN_KEY, REFRESH_TOKEN_KEY, USER_ID_KEY } from './request'

// ===== API 模块（按后端微服务拆分） =====
// 具体接口请求函数由各模块文件自行定义
// 以下统一导出各模块
export * from './modules/auth'
export * from './modules/content'
export * from './modules/goods'
export * from './modules/cart'
export * from './modules/order'
export * from './modules/pay'
export * from './modules/aftersale'
export * from './modules/user'
