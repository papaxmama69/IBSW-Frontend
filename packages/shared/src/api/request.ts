import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import type { ApiResponse } from '../types'

/**
 * 创建 Axios 实例
 * 全项目唯一网络请求入口，禁用原生 fetch
 */
const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_GATEWAY_BASE_URL as string,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

/**
 * Token 存储键名
 */
const TOKEN_KEY = 'accessToken'
const REFRESH_TOKEN_KEY = 'refreshToken'
const USER_ID_KEY = 'userId'

/** 是否正在刷新 token（防止并发刷新） */
let isRefreshing = false
/** 等待刷新完成的请求队列 */
let refreshQueue: Array<{
  resolve: (token: string) => void
  reject: (err: unknown) => void
}> = []

/** 清除本地认证数据 */
function clearAuthData(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_ID_KEY)
}

/** 刷新 token */
async function refreshToken(): Promise<string> {
  const refreshTokenValue = localStorage.getItem(REFRESH_TOKEN_KEY)
  if (!refreshTokenValue) throw new Error('No refresh token')

  const { data } = await axios.post<ApiResponse<{ accessToken: string }>>(
    `${import.meta.env.VITE_GATEWAY_BASE_URL as string}/auth/refresh`,
    { refreshToken: refreshTokenValue },
  )

  if (data.code !== 200 || !data.data?.accessToken) {
    throw new Error('Refresh failed')
  }

  localStorage.setItem(TOKEN_KEY, data.data.accessToken)
  return data.data.accessToken
}

// ========== 请求拦截器 ==========
http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem(TOKEN_KEY)
  const userId = localStorage.getItem(USER_ID_KEY)

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  if (userId && config.headers) {
    config.headers['X-User-Id'] = userId
  }

  return config
})

// ========== 响应拦截器 ==========
http.interceptors.response.use(
  (response) => {
    const res = response.data as ApiResponse

    // 业务级错误（非 200），消息由调用方处理
    if (res.code !== 200) {
      return Promise.reject(new Error(res.message || '请求失败'))
    }

    return response
  },
  async (error: AxiosError<ApiResponse>) => {
    const status = error.response?.status

    // 401：尝试刷新 token 并重试
    if (status === 401) {
      if (!isRefreshing) {
        isRefreshing = true
        try {
          const newToken = await refreshToken()
          refreshQueue.forEach(({ resolve }) => resolve(newToken))
          refreshQueue = []
          if (error.config?.headers) {
            error.config.headers.Authorization = `Bearer ${newToken}`
          }
          return http(error.config!)
        } catch {
          refreshQueue.forEach(({ reject }) => reject(new Error('Token refresh failed')))
          refreshQueue = []
          clearAuthData()
          window.location.href = '/login'
          return Promise.reject(error)
        } finally {
          isRefreshing = false
        }
      }

      // 已有刷新进行中，排队等待
      return new Promise((resolve, reject) => {
        refreshQueue.push({
          resolve: (token: string) => {
            if (error.config?.headers) {
              error.config.headers.Authorization = `Bearer ${token}`
            }
            resolve(http(error.config!))
          },
          reject,
        })
      })
    }

    return Promise.reject(error)
  },
)

export { http, clearAuthData, TOKEN_KEY, REFRESH_TOKEN_KEY, USER_ID_KEY }
export default http
