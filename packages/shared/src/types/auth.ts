/** 登录请求 */
export interface LoginRequest {
  username: string
  password: string
  device?: string
}

/** 登录响应 */
export interface LoginResult {
  accessToken: string
  refreshToken: string
  userId: number
  username: string
  nickname: string
  tenantId: number
  roles: string[]
  expiresIn: number
}

/** 注册请求 */
export interface RegisterRequest {
  username: string
  password: string
  nickname?: string
  phone: string
}

/** Token 刷新请求 */
export interface RefreshTokenRequest {
  refreshToken: string
}
