# IBSW 前端项目工程化搭建 — 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 搭建 IBSW 前端 Monorepo 工程骨架，包含根配置、shared 公共能力底座、admin 管理后台、web C端前台，纯结构实现不编写业务页面。

**Architecture:** pnpm workspace Monorepo 三包架构 — `@ibsw/shared`（类型/Axios/工具/常量/composables）、`packages/admin`（Element Plus 管理后台）、`packages/web`（纯 SCSS C端前台），共享依赖提升至根，UI库在子包隔离。

**Tech Stack:** Vue3 + Vite5 + TypeScript5 + Vue Router 4 + Pinia 2 + Axios + Element Plus(admin) + SCSS

---

### Task 1: 根目录工程配置

**Files:**
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `.npmrc`
- Create: `tsconfig.base.json`
- Create: `.eslintrc.cjs`
- Create: `.prettierrc.json`
- Create: `.editorconfig`
- Create: `.gitignore`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "ibsw-frontend",
  "private": true,
  "type": "module",
  "scripts": {
    "dev:admin": "pnpm --filter @ibsw/admin dev",
    "dev:web": "pnpm --filter @ibsw/web dev",
    "build:admin": "pnpm --filter @ibsw/admin build",
    "build:web": "pnpm --filter @ibsw/web build",
    "lint": "eslint packages/*/src --ext .ts,.vue --fix",
    "format": "prettier --write \"packages/*/src/**/*.{ts,vue,scss,json}\"",
    "typecheck": "pnpm --filter @ibsw/shared typecheck && pnpm --filter @ibsw/admin typecheck && pnpm --filter @ibsw/web typecheck"
  },
  "devDependencies": {
    "@typescript-eslint/eslint-plugin": "^7.0.0",
    "@typescript-eslint/parser": "^7.0.0",
    "eslint": "^8.57.0",
    "eslint-plugin-vue": "^9.20.0",
    "prettier": "^3.2.0",
    "typescript": "^5.4.0",
    "vue-tsc": "^2.0.0"
  },
  "engines": {
    "node": ">=18",
    "pnpm": ">=8"
  }
}
```

- [ ] **Step 2: 创建 pnpm-workspace.yaml**

```yaml
packages:
  - 'packages/*'
```

- [ ] **Step 3: 创建 .npmrc**

```
shamefully-hoist=true
strict-peer-dependencies=false
```

- [ ] **Step 4: 创建 tsconfig.base.json**

```json
{
  "compilerOptions": {
    "target": "ES2021",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "baseUrl": ".",
    "paths": {
      "@ibsw/shared": ["packages/shared/src"],
      "@ibsw/shared/*": ["packages/shared/src/*"]
    }
  },
  "exclude": ["node_modules", "dist"]
}
```

- [ ] **Step 5: 创建 .eslintrc.cjs**

```javascript
module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  parser: 'vue-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:vue/vue3-recommended',
  ],
  rules: {
    'vue/multi-word-component-names': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  },
}
```

- [ ] **Step 6: 创建 .prettierrc.json**

```json
{
  "semi": false,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

- [ ] **Step 7: 创建 .editorconfig**

```
root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false
```

- [ ] **Step 8: 创建 .gitignore**

```
node_modules/
dist/
.vite/
*.local
.env.local
.DS_Store
Thumbs.db
*.log
cache/
```

- [ ] **Step 9: 提交根配置**

```bash
cd e:/WebProjects/IBSW/IBSW-Frontend
git init
git add package.json pnpm-workspace.yaml .npmrc tsconfig.base.json .eslintrc.cjs .prettierrc.json .editorconfig .gitignore
git commit -m "chore: init root monorepo config"
```

---

### Task 2: 环境变量文件

**Files:**
- Create: `.env`
- Create: `.env.development`
- Create: `.env.production`
- Create: `packages/admin/.env`
- Create: `packages/admin/.env.development`
- Create: `packages/admin/.env.production`
- Create: `packages/web/.env`
- Create: `packages/web/.env.development`
- Create: `packages/web/.env.production`

- [ ] **Step 1: 创建根 .env（全局共享默认变量）**

```env
# ===== 全局共享变量 =====
VITE_APP_TITLE=IBSW 灵感型购物
VITE_GATEWAY_BASE_URL=http://localhost:8080
```

- [ ] **Step 2: 创建根 .env.development**

```env
VITE_APP_ENV=development
VITE_GATEWAY_BASE_URL=http://localhost:8080
```

- [ ] **Step 3: 创建根 .env.production**

```env
VITE_APP_ENV=production
VITE_GATEWAY_BASE_URL=https://api.ibsw.com
```

- [ ] **Step 4: 创建 packages/admin/.env**

```env
# ===== 管理后台私有变量 =====
VITE_ADMIN_PORT=5173
VITE_ADMIN_TITLE=IBSW 管理后台
```

- [ ] **Step 5: 创建 packages/admin/.env.development**

```env
VITE_ADMIN_PORT=5173
```

- [ ] **Step 6: 创建 packages/admin/.env.production**

```env
VITE_ADMIN_PORT=5173
```

- [ ] **Step 7: 创建 packages/web/.env**

```env
# ===== C端前台私有变量 =====
VITE_WEB_PORT=5174
VITE_WEB_TITLE=IBSW 灵感购物
VITE_CDN_BASE_URL=
```

- [ ] **Step 8: 创建 packages/web/.env.development**

```env
VITE_WEB_PORT=5174
```

- [ ] **Step 9: 创建 packages/web/.env.production**

```env
VITE_WEB_PORT=5174
VITE_CDN_BASE_URL=https://cdn.ibsw.com
```

- [ ] **Step 10: 提交**

```bash
git add .env .env.development .env.production packages/admin/.env packages/admin/.env.development packages/admin/.env.production packages/web/.env packages/web/.env.development packages/web/.env.production
git commit -m "chore: add environment variable files"
```

---

### Task 3: Shared 包 — 配置与类型定义

**Files:**
- Create: `packages/shared/package.json`
- Create: `packages/shared/tsconfig.json`
- Create: `packages/shared/src/index.ts`
- Create: `packages/shared/src/types/api.ts`
- Create: `packages/shared/src/types/auth.ts`
- Create: `packages/shared/src/types/content.ts`
- Create: `packages/shared/src/types/goods.ts`
- Create: `packages/shared/src/types/cart.ts`
- Create: `packages/shared/src/types/order.ts`
- Create: `packages/shared/src/types/pay.ts`
- Create: `packages/shared/src/types/aftersale.ts`
- Create: `packages/shared/src/types/user.ts`
- Create: `packages/shared/src/types/index.ts`

- [ ] **Step 1: 创建 packages/shared/package.json**

```json
{
  "name": "@ibsw/shared",
  "private": true,
  "type": "module",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": { ".": "./src/index.ts" },
  "scripts": {
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "axios": "^1.7.2",
    "dompurify": "^3.1.0"
  },
  "devDependencies": {
    "@types/dompurify": "^3.0.5",
    "typescript": "^5.4.0"
  }
}
```

- [ ] **Step 2: 创建 packages/shared/tsconfig.json**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] },
    "baseUrl": "."
  },
  "include": ["src/**/*.ts"]
}
```

- [ ] **Step 3: 创建 packages/shared/src/types/api.ts**

```typescript
/** 统一响应格式 */
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T | null
  timestamp: number
}

/** 统一分页请求参数 */
export interface PageParams {
  pageNum?: number
  pageSize?: number
}

/** 统一分页返回格式 */
export interface PageResult<T> {
  records: T[]
  total: number
  pages: number
  current: number
  size: number
}
```

- [ ] **Step 4: 创建 packages/shared/src/types/auth.ts**

```typescript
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
```

- [ ] **Step 5: 创建 packages/shared/src/types/content.ts**

```typescript
/** 灵感内容视图对象 */
export interface ContentVO {
  id: number
  tenantId: number
  title: string
  coverImage: string
  contentText?: string
  images?: string
  goodsId?: number
  creatorName: string
  viewCount: number
  likeCount: number
  collectCount: number
  commentCount: number
  isLiked: boolean
  isCollected: boolean
  status: number
  createTime: string
}

/** 评论视图对象 */
export interface CommentVO {
  id: number
  contentId: number
  parentId: number
  replyToUserId: number | null
  replyToUserName: string | null
  userId: number
  userName: string
  commentText: string
  createTime: string
}

/** 评论请求 */
export interface CommentRequest {
  contentId: number
  parentId?: number
  replyToUserId?: number
  commentText: string
}

/** 内容查询参数 */
export interface ContentQueryParams {
  pageNum?: number
  pageSize?: number
  tenantId?: number
  status?: number
  keyword?: string
  sortBy?: 'newest' | 'hottest'
}
```

- [ ] **Step 6: 创建 packages/shared/src/types/goods.ts**

```typescript
/** 商品视图对象 */
export interface GoodsVO {
  id: number
  goodsName: string
  goodsDesc?: string
  mainImage: string
  images?: string
  priceMin: number
  priceMax: number
  categoryName: string
  totalStock: number
  saleCount: number
  specList?: GoodsSpecVO[]
  tenantId: number
  createTime: string
}

/** 商品规格视图对象 */
export interface GoodsSpecVO {
  id: number
  specName: string
  specValue: string
  price: number
  stock: number
  image: string
}

/** 商品分类节点 */
export interface CategoryNode {
  id: number
  name: string
  parentId: number
  sortOrder: number
  children: CategoryNode[]
}

/** 商品查询参数 */
export interface GoodsQueryParams {
  pageNum?: number
  pageSize?: number
  tenantId?: number
  categoryId?: number
  keyword?: string
  priceMin?: number
  priceMax?: number
  sortBy?: 'sale_count' | 'price' | 'create_time'
}
```

- [ ] **Step 7: 创建 packages/shared/src/types/cart.ts**

```typescript
/** 购物车条目视图对象 */
export interface CartItemVO {
  id: number
  goodsId: number
  specId: number
  goodsName: string
  specDesc: string
  mainImage: string
  price: number
  quantity: number
  selected: number
  tenantId: number
  isValid: boolean
  invalidReason: string | null
}

/** 加入购物车请求 */
export interface CartAddRequest {
  goodsId: number
  specId: number
  quantity?: number
}

/** 修改购物车请求 */
export interface CartUpdateRequest {
  id: number
  quantity?: number
  specId?: number
}

/** 结算视图对象（按店铺分组） */
export interface CartSettleGroup {
  tenantId: number
  items: CartSettleItem[]
  totalAmount: number
}

/** 结算条目 */
export interface CartSettleItem {
  id: number
  goodsName: string
  specDesc: string
  price: number
  quantity: number
  mainImage: string
}
```

- [ ] **Step 8: 创建 packages/shared/src/types/order.ts**

```typescript
/** 订单视图对象 */
export interface OrderVO {
  id: number
  orderNo: string
  totalAmount: number
  payAmount: number
  discountAmount: number
  status: number
  statusDesc: string
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  remark?: string
  payTime: string | null
  deliverTime: string | null
  expireTime: string
  createTime: string
  items: OrderItemVO[]
}

/** 订单明细视图对象 */
export interface OrderItemVO {
  goodsId: number
  goodsName: string
  specDesc: string
  mainImage: string
  price: number
  quantity: number
  totalPrice: number
}

/** 创建订单请求 */
export interface OrderCreateRequest {
  items: { goodsId: number; specId: number; quantity: number }[]
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  remark?: string
}

/** 订单查询参数 */
export interface OrderQueryParams {
  pageNum?: number
  pageSize?: number
  status?: number
  keyword?: string
}
```

- [ ] **Step 9: 创建 packages/shared/src/types/pay.ts**

```typescript
/** 支付发起请求 */
export interface PayCreateRequest {
  orderId: number
  orderNo: string
  payAmount: number
  payMethod: string
  userId: number
  tenantId: number
}

/** 支付视图对象 */
export interface PayVO {
  payId: number
  orderNo: string
  payUrl: string
  payStatus: number
  payAmount: number
  tradeNo: string | null
}

/** 支付流水视图对象 */
export interface PayLogVO {
  id: number
  orderNo: string
  payAmount: number
  payStatus: number
  payMethod: string
  tradeNo: string | null
  createTime: string
}
```

- [ ] **Step 10: 创建 packages/shared/src/types/aftersale.ts**

```typescript
/** 售后视图对象 */
export interface AftersaleVO {
  id: number
  orderId: number
  orderNo: string
  orderItemId: number | null
  type: number
  typeDesc: string
  reason: string
  refundAmount: number
  applyRemark?: string
  status: number
  statusDesc: string
  rejectReason?: string
  logisticsInfo?: AftersaleLogisticsVO
  createTime: string
}

/** 售后物流视图对象 */
export interface AftersaleLogisticsVO {
  logisticsCompany: string
  logisticsNo: string
  senderName: string
  senderPhone: string
  sendTime: string | null
}

/** 售后申请请求 */
export interface AftersaleApplyRequest {
  orderId: number
  orderNo: string
  orderItemId?: number
  type: number
  reason: string
  refundAmount: number
  applyRemark?: string
}

/** 售后物流提交请求 */
export interface AftersaleLogisticsRequest {
  aftersaleId: number
  logisticsCompany: string
  logisticsNo: string
  senderName: string
  senderPhone: string
}

/** 售后查询参数 */
export interface AftersaleQueryParams {
  userId?: number
  pageNum?: number
  pageSize?: number
  status?: number
}
```

- [ ] **Step 11: 创建 packages/shared/src/types/user.ts**

```typescript
/** 用户信息视图对象 */
export interface UserVO {
  id: number
  username: string
  nickname: string
  phone: string
  avatar: string
  gender: number
  status: number
  registerTime: string
  lastLoginTime: string
}

/** 修改个人信息请求 */
export interface UserUpdateRequest {
  id: number
  nickname?: string
  avatar?: string
  gender?: number
}
```

- [ ] **Step 12: 创建 packages/shared/src/types/index.ts**

```typescript
export * from './api'
export * from './auth'
export * from './content'
export * from './goods'
export * from './cart'
export * from './order'
export * from './pay'
export * from './aftersale'
export * from './user'
```

- [ ] **Step 13: 创建 packages/shared/src/index.ts**

```typescript
export * from './types'
export * from './constants'
export * from './utils'
export * from './api'
export * from './composables'
```

- [ ] **Step 14: 提交**

```bash
git add packages/shared/
git commit -m "chore: init @ibsw/shared package with types"
```

---

### Task 4: Shared 包 — Axios 封装与请求拦截器

**Files:**
- Create: `packages/shared/src/api/index.ts`
- Create: `packages/shared/src/api/request.ts`

- [ ] **Step 1: 创建 packages/shared/src/api/request.ts**

```typescript
import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import type { ApiResponse } from '@/types'

/** 创建 Axios 实例，禁用原生 fetch */
const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_GATEWAY_BASE_URL as string,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

/**
 * Token 存储键名
 * 遵循 HTTP 规范，使用全大写 Authorization 头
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
          // 通知所有等待中的请求
          refreshQueue.forEach(({ resolve }) => resolve(newToken))
          refreshQueue = []
          // 重试当前请求
          if (error.config?.headers) {
            error.config.headers.Authorization = `Bearer ${newToken}`
          }
          return http(error.config!)
        } catch {
          refreshQueue.forEach(({ reject }) => reject(new Error('Token refresh failed')))
          refreshQueue = []
          clearAuthData()
          // 跳转登录页（延迟执行，避免在拦截器中直接操作路由）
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

    // 其他错误直接透传，禁止使用 fetch
    return Promise.reject(error)
  },
)

export { http, clearAuthData, TOKEN_KEY, REFRESH_TOKEN_KEY, USER_ID_KEY }
export default http
```

- [ ] **Step 2: 创建 packages/shared/src/api/index.ts**

```typescript
export { http, clearAuthData, TOKEN_KEY, REFRESH_TOKEN_KEY, USER_ID_KEY } from './request'
export * from './modules/auth'
export * from './modules/content'
export * from './modules/goods'
export * from './modules/cart'
export * from './modules/order'
export * from './modules/pay'
export * from './modules/aftersale'
export * from './modules/user'
```

- [ ] **Step 3: 提交**

```bash
git add packages/shared/src/api/
git commit -m "chore: add Axios request interceptors"
```

---

### Task 5: Shared 包 — API 接口模块

**Files:**
- Create: `packages/shared/src/api/modules/auth.ts`
- Create: `packages/shared/src/api/modules/content.ts`
- Create: `packages/shared/src/api/modules/goods.ts`
- Create: `packages/shared/src/api/modules/cart.ts`
- Create: `packages/shared/src/api/modules/order.ts`
- Create: `packages/shared/src/api/modules/pay.ts`
- Create: `packages/shared/src/api/modules/aftersale.ts`
- Create: `packages/shared/src/api/modules/user.ts`

- [ ] **Step 1: 创建 packages/shared/src/api/modules/auth.ts**

```typescript
import http from '../request'
import type { ApiResponse, LoginRequest, LoginResult, RegisterRequest } from '@/types'

/** 账号密码登录 */
export function loginApi(data: LoginRequest) {
  return http.post<ApiResponse<LoginResult>>('/auth/login', data)
}

/** 会员注册 */
export function registerApi(data: RegisterRequest) {
  return http.post<ApiResponse<null>>('/ums/member/register', data)
}

/** 刷新令牌 */
export function refreshTokenApi(refreshToken: string) {
  return http.post<ApiResponse<LoginResult>>('/auth/refresh', { refreshToken })
}

/** 注销登录 */
export function logoutApi() {
  return http.post<ApiResponse<null>>('/auth/logout')
}
```

- [ ] **Step 2: 创建 packages/shared/src/api/modules/content.ts**

```typescript
import http from '../request'
import type {
  ApiResponse, PageResult, ContentVO, CommentVO,
  ContentQueryParams, CommentRequest,
} from '@/types'

/** 灵感内容分页列表 */
export function getContentListApi(params: ContentQueryParams) {
  return http.get<ApiResponse<PageResult<ContentVO>>>('/content/list', { params })
}

/** 灵感内容详情 */
export function getContentDetailApi(id: number) {
  return http.get<ApiResponse<ContentVO>>(`/content/detail/${id}`)
}

/** 点赞 / 取消点赞（幂等） */
export function toggleLikeApi(contentId: number) {
  return http.post<ApiResponse<null>>(`/content/like/${contentId}`)
}

/** 收藏 / 取消收藏（幂等） */
export function toggleCollectApi(contentId: number) {
  return http.post<ApiResponse<null>>(`/content/collect/${contentId}`)
}

/** 发表评论 */
export function postCommentApi(data: CommentRequest) {
  return http.post<ApiResponse<CommentVO>>('/content/comment', data)
}

/** 删除评论 */
export function deleteCommentApi(id: number) {
  return http.delete<ApiResponse<null>>(`/content/comment/${id}`)
}

/** 评论列表 */
export function getCommentListApi(contentId: number, pageNum = 1, pageSize = 10) {
  return http.get<ApiResponse<PageResult<CommentVO>>>(
    `/content/comment/list/${contentId}`,
    { params: { pageNum, pageSize } },
  )
}
```

- [ ] **Step 3: 创建 packages/shared/src/api/modules/goods.ts**

```typescript
import http from '../request'
import type { ApiResponse, PageResult, GoodsVO, GoodsQueryParams, CategoryNode } from '@/types'

/** 商品分页列表 */
export function getGoodsListApi(params: GoodsQueryParams) {
  return http.get<ApiResponse<PageResult<GoodsVO>>>('/goods/list', { params })
}

/** 商品详情 */
export function getGoodsDetailApi(id: number) {
  return http.get<ApiResponse<GoodsVO>>(`/goods/detail/${id}`)
}

/** 商品分类树 */
export function getCategoryTreeApi(tenantId?: number) {
  return http.get<ApiResponse<CategoryNode[]>>('/category/tree', { params: { tenantId } })
}
```

- [ ] **Step 4: 创建 packages/shared/src/api/modules/cart.ts**

```typescript
import http from '../request'
import type {
  ApiResponse, CartItemVO, CartAddRequest,
  CartUpdateRequest, CartSettleGroup,
} from '@/types'

/** 加入购物车 */
export function addToCartApi(data: CartAddRequest) {
  return http.post<ApiResponse<CartItemVO>>('/cart/add', data)
}

/** 购物车列表 */
export function getCartListApi() {
  return http.get<ApiResponse<CartItemVO[]>>('/cart/list')
}

/** 修改购物车（数量/规格） */
export function updateCartApi(data: CartUpdateRequest) {
  return http.put<ApiResponse<CartItemVO>>('/cart/update', data)
}

/** 选中/取消选中 */
export function selectCartApi(selected: number, ids: number[]) {
  return http.put<ApiResponse<null>>('/cart/select', ids, { params: { selected } })
}

/** 删除购物车商品 */
export function deleteCartApi(ids: number[]) {
  return http.delete<ApiResponse<null>>('/cart/delete', { data: ids })
}

/** 清空购物车 */
export function clearCartApi() {
  return http.delete<ApiResponse<null>>('/cart/clear')
}

/** 购物车结算 */
export function settleCartApi() {
  return http.get<ApiResponse<CartSettleGroup[]>>('/cart/settle')
}
```

- [ ] **Step 5: 创建 packages/shared/src/api/modules/order.ts**

```typescript
import http from '../request'
import type {
  ApiResponse, PageResult, OrderVO,
  OrderCreateRequest, OrderQueryParams,
} from '@/types'

/** 创建订单 */
export function createOrderApi(data: OrderCreateRequest) {
  return http.post<ApiResponse<OrderVO>>('/order/create', data)
}

/** 我的订单列表 */
export function getOrderListApi(params: OrderQueryParams) {
  return http.get<ApiResponse<PageResult<OrderVO>>>('/order/list', { params })
}

/** 订单详情 */
export function getOrderDetailApi(id: number) {
  return http.get<ApiResponse<OrderVO>>(`/order/detail/${id}`)
}

/** 取消订单（仅待支付） */
export function cancelOrderApi(id: number) {
  return http.post<ApiResponse<null>>(`/order/cancel/${id}`)
}

/** 确认收货 */
export function confirmOrderApi(id: number) {
  return http.post<ApiResponse<null>>(`/order/confirm/${id}`)
}
```

- [ ] **Step 6: 创建 packages/shared/src/api/modules/pay.ts**

```typescript
import http from '../request'
import type { ApiResponse, PageResult, PayVO, PayCreateRequest, PayLogVO } from '@/types'

/** 发起支付 */
export function createPayApi(data: PayCreateRequest) {
  return http.post<ApiResponse<PayVO>>('/pay/create', data)
}

/** 支付流水查询 */
export function getPayLogListApi(userId: number, pageNum = 1, pageSize = 10) {
  return http.get<ApiResponse<PageResult<PayLogVO>>>('/pay/log/list', {
    params: { userId, pageNum, pageSize },
  })
}
```

- [ ] **Step 7: 创建 packages/shared/src/api/modules/aftersale.ts**

```typescript
import http from '../request'
import type {
  ApiResponse, PageResult, AftersaleVO,
  AftersaleApplyRequest, AftersaleLogisticsRequest, AftersaleQueryParams,
} from '@/types'

/** 提交售后申请 */
export function applyAftersaleApi(data: AftersaleApplyRequest) {
  return http.post<ApiResponse<AftersaleVO>>('/aftersale/apply', null, { params: data })
}

/** 我的售后列表 */
export function getAftersaleListApi(params: AftersaleQueryParams) {
  return http.get<ApiResponse<PageResult<AftersaleVO>>>('/aftersale/list', { params })
}

/** 售后详情 */
export function getAftersaleDetailApi(id: number) {
  return http.get<ApiResponse<AftersaleVO>>(`/aftersale/detail/${id}`)
}

/** 提交退货物流 */
export function submitAftersaleLogisticsApi(data: AftersaleLogisticsRequest) {
  return http.post<ApiResponse<AftersaleVO>>('/aftersale/logistics', data)
}
```

- [ ] **Step 8: 创建 packages/shared/src/api/modules/user.ts**

```typescript
import http from '../request'
import type { ApiResponse, UserVO, UserUpdateRequest } from '@/types'

/** 获取用户信息 */
export function getUserInfoApi(id: number) {
  return http.get<ApiResponse<UserVO>>(`/ums/member/${id}`)
}

/** 修改用户信息 */
export function updateUserInfoApi(data: UserUpdateRequest) {
  return http.put<ApiResponse<UserVO>>('/ums/member/update', data)
}
```

- [ ] **Step 9: 提交**

```bash
git add packages/shared/src/api/modules/
git commit -m "chore: add all API modules for backend microservices"
```

---

### Task 6: Shared 包 — 工具函数

**Files:**
- Create: `packages/shared/src/utils/storage.ts`
- Create: `packages/shared/src/utils/format.ts`
- Create: `packages/shared/src/utils/validate.ts`
- Create: `packages/shared/src/utils/security.ts`
- Create: `packages/shared/src/utils/index.ts`

- [ ] **Step 1: 创建 packages/shared/src/utils/storage.ts**

```typescript
/** localStorage 封装，统一异常处理与 JSON 序列化 */

function getItem<T = string>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return null
    return JSON.parse(raw) as T
  } catch {
    return localStorage.getItem(key) as T | null
  }
}

function setItem(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    localStorage.setItem(key, String(value))
  }
}

function removeItem(key: string): void {
  localStorage.removeItem(key)
}

export const storage = { getItem, setItem, removeItem }
```

- [ ] **Step 2: 创建 packages/shared/src/utils/format.ts**

```typescript
/**
 * 日期格式化
 * @param dateStr - 日期字符串或时间戳
 * @param format - 格式模板，默认 'yyyy-MM-dd HH:mm:ss'
 */
export function formatDate(
  dateStr: string | number,
  format = 'yyyy-MM-dd HH:mm:ss',
): string {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return '-'

  const pad = (n: number) => String(n).padStart(2, '0')
  const map: Record<string, string> = {
    yyyy: String(d.getFullYear()),
    MM: pad(d.getMonth() + 1),
    dd: pad(d.getDate()),
    HH: pad(d.getHours()),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
  }

  return format.replace(/yyyy|MM|dd|HH|mm|ss/g, (k) => map[k])
}

/**
 * 金额格式化（分→元）
 * @param amount - 金额（BigDecimal 字符串或数字）
 * @param decimals - 小数位数，默认 2
 */
export function formatAmount(amount: number | string, decimals = 2): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  if (isNaN(num)) return '¥0.00'
  return `¥${num.toFixed(decimals)}`
}

/**
 * 手机号脱敏：138****8000
 */
export function maskPhone(phone: string): string {
  if (!phone || phone.length !== 11) return phone
  return `${phone.slice(0, 3)}****${phone.slice(7)}`
}
```

- [ ] **Step 3: 创建 packages/shared/src/utils/validate.ts**

```typescript
/** 手机号正则：1 开头 + 3-9 + 9 位数字 */
const PHONE_REGEX = /^1[3-9]\d{9}$/

/** 密码最小长度 */
const PASSWORD_MIN_LENGTH = 6
const PASSWORD_MAX_LENGTH = 128

/** 用户名最小/最大长度 */
const USERNAME_MIN_LENGTH = 3
const USERNAME_MAX_LENGTH = 64

export function isPhone(value: string): boolean {
  return PHONE_REGEX.test(value)
}

export function isPasswordValid(value: string): boolean {
  return value.length >= PASSWORD_MIN_LENGTH && value.length <= PASSWORD_MAX_LENGTH
}

export function isUsernameValid(value: string): boolean {
  return value.length >= USERNAME_MIN_LENGTH && value.length <= USERNAME_MAX_LENGTH
}

/** 手机号校验错误信息 */
export function phoneErrorHint(value: string): string {
  if (!value) return '请输入手机号'
  if (!isPhone(value)) return '手机号格式不正确'
  return ''
}

/** 密码校验错误信息 */
export function passwordErrorHint(value: string): string {
  if (!value) return '请输入密码'
  if (value.length < PASSWORD_MIN_LENGTH) return `密码至少 ${PASSWORD_MIN_LENGTH} 个字符`
  return ''
}
```

- [ ] **Step 4: 创建 packages/shared/src/utils/security.ts**

```typescript
import DOMPurify from 'dompurify'

/**
 * XSS 过滤：净化 HTML 字符串
 * 用于 v-html / dangerouslySetInnerHTML 渲染前
 * 注意：仅使用 DOMPurify，禁止自定义过滤逻辑
 */
export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [
      'p', 'br', 'b', 'i', 'u', 's', 'em', 'strong',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'a', 'img', 'blockquote',
      'pre', 'code', 'span', 'div',
    ],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'class', 'width', 'height'],
  })
}

/** HTML 实体转义（无需富文本时使用） */
export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
  }
  return text.replace(/[&<>"']/g, (c) => map[c])
}
```

- [ ] **Step 5: 创建 packages/shared/src/utils/index.ts**

```typescript
export { storage } from './storage'
export { formatDate, formatAmount, maskPhone } from './format'
export { isPhone, isPasswordValid, isUsernameValid, phoneErrorHint, passwordErrorHint } from './validate'
export { sanitizeHtml, escapeHtml } from './security'
```

- [ ] **Step 6: 提交**

```bash
git add packages/shared/src/utils/
git commit -m "chore: add shared utility functions"
```

---

### Task 7: Shared 包 — 常量与组合式逻辑

**Files:**
- Create: `packages/shared/src/constants/status.ts`
- Create: `packages/shared/src/constants/error-code.ts`
- Create: `packages/shared/src/constants/api-path.ts`
- Create: `packages/shared/src/constants/index.ts`
- Create: `packages/shared/src/composables/useAuth.ts`
- Create: `packages/shared/src/composables/usePagination.ts`
- Create: `packages/shared/src/composables/useDebounce.ts`
- Create: `packages/shared/src/composables/index.ts`

- [ ] **Step 1: 创建 packages/shared/src/constants/status.ts**

```typescript
/** 订单状态 */
export const OrderStatus = {
  PENDING_PAY: 0,     // 待支付
  PAID: 1,            // 已支付
  PENDING_DELIVER: 2, // 待发货
  DELIVERED: 3,       // 已发货
  PENDING_RECEIVE: 4, // 待收货
  COMPLETED: 5,       // 已完成
  CANCELLED: 6,       // 已取消
  REFUNDED: 7,        // 已退款
} as const

/** 订单状态标签映射 */
export const OrderStatusLabel: Record<number, string> = {
  [OrderStatus.PENDING_PAY]: '待支付',
  [OrderStatus.PAID]: '已支付',
  [OrderStatus.PENDING_DELIVER]: '待发货',
  [OrderStatus.DELIVERED]: '已发货',
  [OrderStatus.PENDING_RECEIVE]: '待收货',
  [OrderStatus.COMPLETED]: '已完成',
  [OrderStatus.CANCELLED]: '已取消',
  [OrderStatus.REFUNDED]: '已退款',
}

/** 售后状态 */
export const AftersaleStatus = {
  PENDING_AUDIT: 0,  // 待审核
  APPROVED: 1,       // 审核通过
  REJECTED: 2,       // 审核驳回
  RETURNING: 3,      // 退货中
  REFUNDING: 4,      // 退款中
  COMPLETED: 5,      // 已完成
} as const

/** 售后类型 */
export const AftersaleType = {
  REFUND_ONLY: 1,    // 仅退款
  RETURN_REFUND: 2,  // 退货退款
} as const

/** 支付状态 */
export const PayStatus = {
  PENDING: 0,  // 待支付
  SUCCESS: 1,  // 支付成功
  FAILED: 2,   // 支付失败
} as const

/** 商品状态 */
export const GoodsStatus = {
  OFF_SHELF: 0,  // 下架
  ON_SHELF: 1,   // 上架
} as const

/** 内容审核状态 */
export const ContentStatus = {
  APPROVED: 2,  // 审核通过（仅此状态前台可见）
} as const
```

- [ ] **Step 2: 创建 packages/shared/src/constants/error-code.ts**

```typescript
/** 全局错误码 */
export const ErrorCode = {
  SUCCESS: 200,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,

  // 业务错误码
  ACCOUNT_ERROR: 1001,       // 账号或密码错误
  ACCOUNT_DISABLED: 1002,    // 账号已被禁用
  PHONE_REGISTERED: 3201,    // 手机号已注册
  GOODS_OFF_SHELF: 6002,     // 商品已下架
  STOCK_INSUFFICIENT: 6003,  // 库存不足
  ORDER_STATUS_ERROR: 8002,  // 订单状态不允许操作
  ORDER_CANNOT_CANCEL: 8003, // 订单无法取消
} as const
```

- [ ] **Step 3: 创建 packages/shared/src/constants/api-path.ts**

```typescript
/** 接口路径常量（避免硬编码字符串） */
export const ApiPath = {
  // JWT 认证服务
  AUTH_LOGIN: '/auth/login',
  AUTH_REFRESH: '/auth/refresh',
  AUTH_LOGOUT: '/auth/logout',

  // 会员
  MEMBER_REGISTER: '/ums/member/register',
  MEMBER_INFO: (id: number) => `/ums/member/${id}`,
  MEMBER_UPDATE: '/ums/member/update',

  // 灵感内容
  CONTENT_LIST: '/content/list',
  CONTENT_DETAIL: (id: number) => `/content/detail/${id}`,
  CONTENT_LIKE: (id: number) => `/content/like/${id}`,
  CONTENT_COLLECT: (id: number) => `/content/collect/${id}`,
  CONTENT_COMMENT: '/content/comment',
  CONTENT_COMMENT_DELETE: (id: number) => `/content/comment/${id}`,
  CONTENT_COMMENT_LIST: (contentId: number) => `/content/comment/list/${contentId}`,

  // 商品
  GOODS_LIST: '/goods/list',
  GOODS_DETAIL: (id: number) => `/goods/detail/${id}`,
  CATEGORY_TREE: '/category/tree',

  // 购物车
  CART_ADD: '/cart/add',
  CART_LIST: '/cart/list',
  CART_UPDATE: '/cart/update',
  CART_SELECT: '/cart/select',
  CART_DELETE: '/cart/delete',
  CART_CLEAR: '/cart/clear',
  CART_SETTLE: '/cart/settle',

  // 订单
  ORDER_CREATE: '/order/create',
  ORDER_LIST: '/order/list',
  ORDER_DETAIL: (id: number) => `/order/detail/${id}`,
  ORDER_CANCEL: (id: number) => `/order/cancel/${id}`,
  ORDER_CONFIRM: (id: number) => `/order/confirm/${id}`,

  // 支付
  PAY_CREATE: '/pay/create',
  PAY_LOG_LIST: '/pay/log/list',

  // 售后
  AFTERSALE_APPLY: '/aftersale/apply',
  AFTERSALE_LIST: '/aftersale/list',
  AFTERSALE_DETAIL: (id: number) => `/aftersale/detail/${id}`,
  AFTERSALE_LOGISTICS: '/aftersale/logistics',
} as const
```

- [ ] **Step 4: 创建 packages/shared/src/constants/index.ts**

```typescript
export * from './status'
export * from './error-code'
export * from './api-path'
```

- [ ] **Step 5: 创建 packages/shared/src/composables/useAuth.ts**

```typescript
import { ref, computed } from 'vue'
import { storage } from '@/utils/storage'
import { TOKEN_KEY, REFRESH_TOKEN_KEY, USER_ID_KEY } from '@/api/request'

interface UserState {
  userId: number | null
  username: string
  nickname: string
  token: string | null
}

const userState = ref<UserState>({
  userId: null,
  username: '',
  nickname: '',
  token: null,
})

export function useAuth() {
  const isLoggedIn = computed(() => userState.value.token !== null)

  function setLoginState(data: { accessToken: string; refreshToken: string; userId: number; username: string; nickname: string }) {
    storage.setItem(TOKEN_KEY, data.accessToken)
    storage.setItem(REFRESH_TOKEN_KEY, data.refreshToken)
    storage.setItem(USER_ID_KEY, String(data.userId))

    userState.value = {
      userId: data.userId,
      username: data.username,
      nickname: data.nickname,
      token: data.accessToken,
    }
  }

  function logout() {
    storage.removeItem(TOKEN_KEY)
    storage.removeItem(REFRESH_TOKEN_KEY)
    storage.removeItem(USER_ID_KEY)
    userState.value = { userId: null, username: '', nickname: '', token: null }
  }

  function restoreLoginState() {
    const token = storage.getItem<string>(TOKEN_KEY)
    if (token) {
      userState.value.token = token
      userState.value.userId = Number(storage.getItem<string>(USER_ID_KEY))
    }
  }

  return { userState, isLoggedIn, setLoginState, logout, restoreLoginState }
}
```

- [ ] **Step 6: 创建 packages/shared/src/composables/usePagination.ts**

```typescript
import { ref, type Ref } from 'vue'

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
```

- [ ] **Step 7: 创建 packages/shared/src/composables/useDebounce.ts**

```typescript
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
```

- [ ] **Step 8: 创建 packages/shared/src/composables/index.ts**

```typescript
export { useAuth } from './useAuth'
export { usePagination } from './usePagination'
export { useDebounce, useThrottle } from './useDebounce'
```

- [ ] **Step 9: 提交**

```bash
git add packages/shared/src/constants/ packages/shared/src/composables/
git commit -m "chore: add constants, composables to shared"
```

---

### Task 8: Admin 包 — 工程配置与入口

**Files:**
- Create: `packages/admin/package.json`
- Create: `packages/admin/tsconfig.json`
- Create: `packages/admin/vite.config.ts`
- Create: `packages/admin/index.html`
- Create: `packages/admin/src/main.ts`
- Create: `packages/admin/src/App.vue`

- [ ] **Step 1: 创建 packages/admin/package.json**

```json
{
  "name": "@ibsw/admin",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --mode development",
    "build": "vue-tsc --noEmit && vite build --mode production",
    "preview": "vite preview",
    "typecheck": "vue-tsc --noEmit"
  },
  "dependencies": {
    "@ibsw/shared": "workspace:*",
    "vue": "^3.4.0",
    "vue-router": "^4.3.0",
    "pinia": "^2.1.0",
    "element-plus": "^2.7.0",
    "@element-plus/icons-vue": "^2.3.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "sass": "^1.77.0",
    "typescript": "^5.4.0",
    "vite": "^5.2.0",
    "vue-tsc": "^2.0.0"
  }
}
```

- [ ] **Step 2: 创建 packages/admin/tsconfig.json**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@ibsw/shared": ["../shared/src"],
      "@ibsw/shared/*": ["../shared/src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue", "env.d.ts"]
}
```

- [ ] **Step 3: 创建 packages/admin/vite.config.ts**

```typescript
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig(({ mode }) => {
  const rootEnv = loadEnv(mode, path.resolve(__dirname, '../../'))
  const localEnv = loadEnv(mode, __dirname)
  const env = { ...rootEnv, ...localEnv }

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@ibsw/shared': path.resolve(__dirname, '../shared/src'),
      },
    },
    server: {
      port: Number(env.VITE_ADMIN_PORT) || 5173,
      host: true,
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/styles/variables.scss" as *;`,
        },
      },
    },
  }
})
```

- [ ] **Step 4: 创建 packages/admin/index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/x-icon" href="/favicon.ico" />
  <title>IBSW 管理后台</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.ts"></script>
</body>
</html>
```

- [ ] **Step 5: 创建 packages/admin/src/App.vue**

```vue
<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>
```

- [ ] **Step 6: 创建 packages/admin/src/main.ts**

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import App from './App.vue'
import router from './router'
import { restoreLoginState } from '@/composables/useAuth'

import '@/styles/reset.scss'
import '@/styles/global.scss'

const app = createApp(App)

// Pinia
app.use(createPinia())

// Router
app.use(router)

// Element Plus
app.use(ElementPlus)

// 注册所有 Element Plus 图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 恢复登录态
restoreLoginState()

app.mount('#app')
```

- [ ] **Step 7: 创建 packages/admin/env.d.ts**

```typescript
/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

interface ImportMetaEnv {
  readonly VITE_GATEWAY_BASE_URL: string
  readonly VITE_ADMIN_PORT: string
  readonly VITE_ADMIN_TITLE: string
  readonly VITE_APP_TITLE: string
  readonly VITE_APP_ENV: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

- [ ] **Step 8: 提交**

```bash
git add packages/admin/package.json packages/admin/tsconfig.json packages/admin/vite.config.ts packages/admin/index.html packages/admin/src/main.ts packages/admin/src/App.vue packages/admin/env.d.ts
git commit -m "chore: init admin package with Vite + Element Plus"
```

---

### Task 9: Admin 包 — 类型、API、Stores

**Files:**
- Create: `packages/admin/src/types/table.ts`
- Create: `packages/admin/src/types/form.ts`
- Create: `packages/admin/src/types/permission.ts`
- Create: `packages/admin/src/types/index.ts`
- Create: `packages/admin/src/api/index.ts`
- Create: `packages/admin/src/stores/user.ts`
- Create: `packages/admin/src/stores/app.ts`
- Create: `packages/admin/src/stores/tenant.ts`
- Create: `packages/admin/src/stores/permission.ts`
- Create: `packages/admin/src/stores/index.ts`

- [ ] **Step 1: 创建 packages/admin/src/types/table.ts**

```typescript
/** 表格列配置 */
export interface TableColumn {
  prop: string
  label: string
  width?: number | string
  minWidth?: number
  align?: 'left' | 'center' | 'right'
  fixed?: 'left' | 'right'
  sortable?: boolean
  formatter?: (row: Record<string, unknown>) => string
  slot?: string
}

/** 表格查询参数 */
export interface TableQueryParams {
  pageNum: number
  pageSize: number
  sortField?: string
  sortOrder?: 'asc' | 'desc'
  [key: string]: unknown
}

/** 排序参数 */
export interface SortParams {
  prop: string
  order: 'ascending' | 'descending'
}
```

- [ ] **Step 2: 创建 packages/admin/src/types/form.ts**

```typescript
/** 表单字段校验规则 */
export interface FormRule {
  required?: boolean
  message?: string
  trigger?: 'blur' | 'change'
  min?: number
  max?: number
  pattern?: RegExp
  validator?: (rule: unknown, value: unknown, callback: (error?: Error) => void) => void
}

/** 表单 Schema 项 */
export interface FormSchemaItem {
  prop: string
  label: string
  type: 'input' | 'select' | 'date' | 'switch' | 'textarea' | 'number'
  placeholder?: string
  rules?: FormRule[]
  options?: { label: string; value: string | number }[]
  disabled?: boolean
  span?: number
}
```

- [ ] **Step 3: 创建 packages/admin/src/types/permission.ts**

```typescript
/** 菜单节点（树形） */
export interface MenuNode {
  id: number
  parentId: number
  name: string
  path: string
  component: string
  icon: string
  type: number        // 0=目录 1=菜单 2=按钮
  sortOrder: number
  visible: boolean
  children: MenuNode[]
}

/** 按钮权限标识 */
export interface ButtonPermission {
  menuId: number
  code: string
  name: string
}

/** 路由元信息 */
export interface RouteMeta {
  title: string
  icon?: string
  hidden?: boolean
  roles?: string[]
  permissions?: string[]
  keepAlive?: boolean
}
```

- [ ] **Step 4: 创建 packages/admin/src/types/index.ts**

```typescript
export * from './table'
export * from './form'
export * from './permission'
```

- [ ] **Step 5: 创建 packages/admin/src/api/index.ts**

```typescript
/**
 * 管理后台特有接口
 * 通用接口直接使用 @ibsw/shared/api/modules
 * 本目录仅存放管理后台独有的接口函数
 */
export {}
```

- [ ] **Step 6: 创建 packages/admin/src/stores/user.ts**

```typescript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { LoginResult } from '@ibsw/shared'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(null)
  const userId = ref<number | null>(null)
  const username = ref('')
  const nickname = ref('')
  const roles = ref<string[]>([])

  const isLoggedIn = computed(() => token.value !== null)

  function setLoginResult(result: LoginResult) {
    token.value = result.accessToken
    userId.value = result.userId
    username.value = result.username
    nickname.value = result.nickname
    roles.value = result.roles
  }

  function clearUser() {
    token.value = null
    userId.value = null
    username.value = ''
    nickname.value = ''
    roles.value = []
  }

  return { token, userId, username, nickname, roles, isLoggedIn, setLoginResult, clearUser }
})
```

- [ ] **Step 7: 创建 packages/admin/src/stores/app.ts**

```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const loading = ref(false)

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function setLoading(val: boolean) {
    loading.value = val
  }

  return { sidebarCollapsed, loading, toggleSidebar, setLoading }
})
```

- [ ] **Step 8: 创建 packages/admin/src/stores/tenant.ts**

```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTenantStore = defineStore('tenant', () => {
  const currentTenantId = ref<number | null>(null)
  const currentTenantName = ref('')

  function setCurrentTenant(id: number, name: string) {
    currentTenantId.value = id
    currentTenantName.value = name
  }

  return { currentTenantId, currentTenantName, setCurrentTenant }
})
```

- [ ] **Step 9: 创建 packages/admin/src/stores/permission.ts**

```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { MenuNode } from '@/types'

export const usePermissionStore = defineStore('permission', () => {
  const menuTree = ref<MenuNode[]>([])
  const buttonPermissions = ref<string[]>([])

  function setMenuTree(tree: MenuNode[]) {
    menuTree.value = tree
  }

  function setButtonPermissions(perms: string[]) {
    buttonPermissions.value = perms
  }

  function hasButtonPermission(code: string): boolean {
    return buttonPermissions.value.includes(code)
  }

  return { menuTree, buttonPermissions, setMenuTree, setButtonPermissions, hasButtonPermission }
})
```

- [ ] **Step 10: 创建 packages/admin/src/stores/index.ts**

```typescript
export { useUserStore } from './user'
export { useAppStore } from './app'
export { useTenantStore } from './tenant'
export { usePermissionStore } from './permission'
```

- [ ] **Step 11: 提交**

```bash
git add packages/admin/src/types/ packages/admin/src/api/ packages/admin/src/stores/
git commit -m "chore: add admin types, API skeleton, stores"
```

---

### Task 10: Admin 包 — 路由与守卫

**Files:**
- Create: `packages/admin/src/router/routes/index.ts`
- Create: `packages/admin/src/router/routes/content.ts`
- Create: `packages/admin/src/router/routes/goods.ts`
- Create: `packages/admin/src/router/routes/order.ts`
- Create: `packages/admin/src/router/routes/aftersale.ts`
- Create: `packages/admin/src/router/routes/tenant.ts`
- Create: `packages/admin/src/router/routes/user.ts`
- Create: `packages/admin/src/router/routes/menu.ts`
- Create: `packages/admin/src/router/routes/system.ts`
- Create: `packages/admin/src/router/guards.ts`
- Create: `packages/admin/src/router/index.ts`

- [ ] **Step 1: 创建 packages/admin/src/router/routes/index.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'
import contentRoutes from './content'
import goodsRoutes from './goods'
import orderRoutes from './order'
import aftersaleRoutes from './aftersale'
import tenantRoutes from './tenant'
import userRoutes from './user'
import menuRoutes from './menu'
import systemRoutes from './system'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/content',
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Index.vue'),
    meta: { title: '登录', hidden: true },
  },
  ...contentRoutes,
  ...goodsRoutes,
  ...orderRoutes,
  ...aftersaleRoutes,
  ...tenantRoutes,
  ...userRoutes,
  ...menuRoutes,
  ...systemRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: { title: '404', hidden: true },
  },
]

export default routes
```

- [ ] **Step 2: 创建 packages/admin/src/router/routes/content.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/content',
    name: 'ContentManage',
    component: () => import('@/views/content/Index.vue'),
    meta: { title: '内容管理', icon: 'Document' },
  },
]

export default routes
```

- [ ] **Step 3: 创建 packages/admin/src/router/routes/goods.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/goods',
    name: 'GoodsManage',
    component: () => import('@/views/goods/Index.vue'),
    meta: { title: '商品管理', icon: 'Goods' },
  },
]

export default routes
```

- [ ] **Step 4: 创建 packages/admin/src/router/routes/order.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/order',
    name: 'OrderManage',
    component: () => import('@/views/order/Index.vue'),
    meta: { title: '订单管理', icon: 'Tickets' },
  },
]

export default routes
```

- [ ] **Step 5: 创建 packages/admin/src/router/routes/aftersale.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/aftersale',
    name: 'AftersaleManage',
    component: () => import('@/views/aftersale/Index.vue'),
    meta: { title: '售后管理', icon: 'Service' },
  },
]

export default routes
```

- [ ] **Step 6: 创建 packages/admin/src/router/routes/tenant.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/tenant',
    name: 'TenantManage',
    component: () => import('@/views/tenant/Index.vue'),
    meta: { title: '租户管理', icon: 'OfficeBuilding' },
  },
]

export default routes
```

- [ ] **Step 7: 创建 packages/admin/src/router/routes/user.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/user',
    name: 'UserManage',
    component: () => import('@/views/user/Index.vue'),
    meta: { title: '用户管理', icon: 'User' },
  },
]

export default routes
```

- [ ] **Step 8: 创建 packages/admin/src/router/routes/menu.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/menu',
    name: 'MenuManage',
    component: () => import('@/views/menu/Index.vue'),
    meta: { title: '菜单管理', icon: 'Menu' },
  },
]

export default routes
```

- [ ] **Step 9: 创建 packages/admin/src/router/routes/system.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/system',
    name: 'SystemConfig',
    component: () => import('@/views/system/Index.vue'),
    meta: { title: '系统配置', icon: 'Setting' },
  },
]

export default routes
```

- [ ] **Step 10: 创建 packages/admin/src/router/guards.ts**

```typescript
import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/user'

/**
 * 路由守卫配置
 *
 * ===== 微前端（qiankun）预留区域 =====
 * 当前为单应用模式，后续拆分子应用时：
 * 1. 基座路由分发逻辑在此扩展
 *    - 根据路径前缀匹配子应用
 *    - 子应用加载失败后降级到公共错误页
 * 2. 子应用生命周期 hooks 在此注册
 *    - mount: 子应用挂载 → 恢复页面状态
 *    - unmount: 子应用卸载 → 清理全局监听、定时器
 *    - update: 主应用路径变化 → 同步到子应用
 * 3. 全局状态跨应用通信在此初始化
 *    - initGlobalState({ user, tenant, permission })
 *    - 监听 state 变化同步到各子应用
 * =====================================
 */

export function setupRouterGuards(router: Router) {
  router.beforeEach((to, _from, next) => {
    // 白名单：登录页不需要认证
    const whiteList = ['/login']
    const userStore = useUserStore()

    if (whiteList.includes(to.path)) {
      next()
      return
    }

    // 未登录 → 跳转登录页
    if (!userStore.isLoggedIn) {
      next(`/login?redirect=${to.path}`)
      return
    }

    next()
  })
}
```

- [ ] **Step 11: 创建 packages/admin/src/router/index.ts**

```typescript
import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { setupRouterGuards } from './guards'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

setupRouterGuards(router)

export default router
```

- [ ] **Step 12: 提交**

```bash
git add packages/admin/src/router/
git commit -m "chore: add admin router with guards"
```

---

### Task 11: Admin 包 — Composables 与通用组件

**Files:**
- Create: `packages/admin/src/composables/useTable.ts`
- Create: `packages/admin/src/composables/useForm.ts`
- Create: `packages/admin/src/composables/usePermission.ts`
- Create: `packages/admin/src/composables/index.ts`
- Create: `packages/admin/src/components/common/SvgIcon.vue`
- Create: `packages/admin/src/components/common/PageHeader.vue`
- Create: `packages/admin/src/components/common/SearchBar.vue`
- Create: `packages/admin/src/components/common/ConfirmDialog.vue`
- Create: `packages/admin/src/components/common/index.ts`

- [ ] **Step 1: 创建 packages/admin/src/composables/useTable.ts**

```typescript
import { ref, reactive, type Ref } from 'vue'
import type { TableQueryParams, SortParams } from '@/types'
import type { PageResult } from '@ibsw/shared'

/**
 * 通用表格增删改查逻辑
 * @param fetchFn - 分页查询函数（需接受 TableQueryParams 返回 PageResult）
 */
export function useTable<T>(fetchFn: (params: TableQueryParams) => Promise<PageResult<T>>) {
  const loading = ref(false)
  const data = ref<T[]>([]) as Ref<T[]>
  const queryParams = reactive<TableQueryParams>({
    pageNum: 1,
    pageSize: 10,
  })
  const total = ref(0)
  const selectedRows = ref<T[]>([])

  async function fetchData() {
    loading.value = true
    try {
      const result = await fetchFn({ ...queryParams })
      data.value = result.records
      total.value = result.total
    } finally {
      loading.value = false
    }
  }

  function onSearch(params: Record<string, unknown>) {
    Object.assign(queryParams, params, { pageNum: 1 })
    fetchData()
  }

  function onPageChange(page: number) {
    queryParams.pageNum = page
    fetchData()
  }

  function onSortChange({ prop, order }: SortParams) {
    queryParams.sortField = prop
    queryParams.sortOrder = order === 'ascending' ? 'asc' : 'desc'
    fetchData()
  }

  function onReset() {
    Object.keys(queryParams).forEach((k) => {
      if (!['pageNum', 'pageSize'].includes(k)) {
        delete (queryParams as Record<string, unknown>)[k]
      }
    })
    queryParams.pageNum = 1
    fetchData()
  }

  return { loading, data, queryParams, total, selectedRows, fetchData, onSearch, onPageChange, onSortChange, onReset }
}
```

- [ ] **Step 2: 创建 packages/admin/src/composables/useForm.ts**

```typescript
import { ref, reactive } from 'vue'
import type { FormInstance } from 'element-plus'

/**
 * 通用表单提交与校验逻辑
 * @param submitFn - 提交函数（接受表单数据，返回 Promise）
 */
export function useForm<T extends Record<string, unknown>>(submitFn: (data: T) => Promise<void>) {
  const submitting = ref(false)
  const formRef = ref<FormInstance>()
  const formData = reactive({} as T)
  const dialogVisible = ref(false)

  function open(data?: Partial<T>) {
    if (data) Object.assign(formData, data)
    else resetFields()
    dialogVisible.value = true
  }

  function close() {
    dialogVisible.value = false
  }

  function resetFields() {
    const keys = Object.keys(formData) as (keyof T)[]
    keys.forEach((k) => { delete formData[k] })
  }

  async function submit() {
    if (!formRef.value) return
    try {
      await formRef.value.validate()
    } catch {
      return
    }

    submitting.value = true
    try {
      await submitFn({ ...formData } as T)
      close()
    } finally {
      submitting.value = false
    }
  }

  return { submitting, formRef, formData, dialogVisible, open, close, submit }
}
```

- [ ] **Step 3: 创建 packages/admin/src/composables/usePermission.ts**

```typescript
import { usePermissionStore } from '@/stores/permission'

/**
 * 前端权限控制（仅 UI 层，非安全边界）
 *
 * 规则说明：
 * - 数据权限：由后端 + @ibsw/shared/api/request.ts 拦截器统一控制，
 *   前端不参与数据过滤，仅透传 token，后端根据 role/tenantId 过滤
 * - 路由权限：路由守卫根据 store 中的 permission 列表判断是否放行
 * - 按钮权限：通过 v-permission 指令控制按钮显隐
 * - 菜单渲染：根据 store 中的 menuTree 动态生成侧栏菜单
 *
 * 注意：前端权限控制是纯粹的 UX 优化，绝不能作为安全边界。
 * 真正的安全由网关 + 后端接口级权限拦截保障。
 */
export function usePermission() {
  const store = usePermissionStore()

  function checkButton(code: string): boolean {
    return store.hasButtonPermission(code)
  }

  function checkRole(roles: string[]): boolean {
    // 由后端控制，前端仅读取当前用户角色做 UI 判断
    // 实际使用在路由 meta.roles 中配置
    return true
  }

  return { checkButton, checkRole, menuTree: store.menuTree }
}
```

- [ ] **Step 4: 创建 packages/admin/src/composables/index.ts**

```typescript
export { useTable } from './useTable'
export { useForm } from './useForm'
export { usePermission } from './usePermission'
```

- [ ] **Step 5: 创建 packages/admin/src/components/common/SvgIcon.vue**

```vue
<script setup lang="ts">
defineProps<{ name: string; size?: string }>()
</script>

<template>
  <svg class="svg-icon" :style="{ width: size || '1em', height: size || '1em' }">
    <use :href="`#icon-${name}`" />
  </svg>
</template>

<style scoped>
.svg-icon { fill: currentColor; vertical-align: middle; }
</style>
```

- [ ] **Step 6: 创建 packages/admin/src/components/common/PageHeader.vue**

```vue
<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>

<template>
  <div class="page-header">
    <h2 class="page-header__title">{{ title }}</h2>
    <p v-if="description" class="page-header__desc">{{ description }}</p>
    <slot />
  </div>
</template>

<style scoped>
.page-header { margin-bottom: 16px; }
.page-header__title { font-size: 18px; font-weight: 600; color: #303133; }
.page-header__desc { margin-top: 4px; font-size: 14px; color: #909399; }
</style>
```

- [ ] **Step 7: 创建 packages/admin/src/components/common/SearchBar.vue**

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'

const emit = defineEmits<{ search: [keyword: string] }>()
const keyword = ref('')

function onSearch() {
  emit('search', keyword.value.trim())
}
</script>

<template>
  <div class="search-bar">
    <el-input
      v-model="keyword"
      placeholder="请输入搜索关键词"
      clearable
      :prefix-icon="Search"
      @keyup.enter="onSearch"
      @clear="onSearch"
    />
    <el-button type="primary" @click="onSearch">搜索</el-button>
  </div>
</template>

<style scoped>
.search-bar { display: flex; gap: 8px; margin-bottom: 16px; }
.search-bar .el-input { max-width: 320px; }
</style>
```

- [ ] **Step 8: 创建 packages/admin/src/components/common/ConfirmDialog.vue**

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const props = withDefaults(defineProps<{
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
}>(), {
  title: '提示',
  confirmText: '确定',
  cancelText: '取消',
})

const emit = defineEmits<{ confirm: [] }>()

const visible = ref(false)
const loading = ref(false)

const open = () => { visible.value = true }
const close = () => { visible.value = false }

async function handleConfirm() {
  loading.value = true
  try {
    emit('confirm')
  } finally {
    loading.value = false
    visible.value = false
  }
}

defineExpose({ open, close })
</script>

<template>
  <el-dialog v-model="visible" :title="title" width="420px" :close-on-click-modal="false">
    <p>{{ message }}</p>
    <template #footer>
      <el-button @click="close">{{ cancelText }}</el-button>
      <el-button type="primary" :loading="loading" @click="handleConfirm">
        {{ confirmText }}
      </el-button>
    </template>
  </el-dialog>
</template>
```

- [ ] **Step 9: 创建 packages/admin/src/components/common/index.ts**

```typescript
export { default as SvgIcon } from './SvgIcon.vue'
export { default as PageHeader } from './PageHeader.vue'
export { default as SearchBar } from './SearchBar.vue'
export { default as ConfirmDialog } from './ConfirmDialog.vue'
```

- [ ] **Step 10: 提交**

```bash
git add packages/admin/src/composables/ packages/admin/src/components/common/
git commit -m "chore: add admin composables and common components"
```

---

### Task 12: Admin 包 — 样式文件

**Files:**
- Create: `packages/admin/src/styles/variables.scss`
- Create: `packages/admin/src/styles/mixins.scss`
- Create: `packages/admin/src/styles/reset.scss`
- Create: `packages/admin/src/styles/global.scss`
- Create: `packages/admin/src/styles/transition.scss`

- [ ] **Step 1: 创建 packages/admin/src/styles/variables.scss**

```scss
// ===== Element Plus SCSS 变量覆盖 =====
// 主色调
$--el-color-primary: #409eff;
$--el-color-success: #67c23a;
$--el-color-warning: #e6a23c;
$--el-color-danger: #f56c6c;
$--el-color-info: #909399;

// 侧栏
$sidebar-width: 220px;
$sidebar-collapsed-width: 64px;

// 顶部导航
$navbar-height: 50px;

// 布局
$content-padding: 16px;
```

- [ ] **Step 2: 创建 packages/admin/src/styles/mixins.scss**

```scss
@mixin text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

@mixin flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

@mixin scrollbar {
  &::-webkit-scrollbar { width: 6px; }
  &::-webkit-scrollbar-thumb { background: #ddd; border-radius: 3px; }
  &::-webkit-scrollbar-track { background: transparent; }
}
```

- [ ] **Step 3: 创建 packages/admin/src/styles/reset.scss**

```scss
*,
*::before,
*::after { box-sizing: border-box; margin: 0; padding: 0; }

html, body { height: 100%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; font-size: 14px; color: #303133; line-height: 1.5; }

#app { height: 100%; }

a { color: inherit; text-decoration: none; }
ul, ol { list-style: none; }
img { max-width: 100%; vertical-align: middle; }
input, button, textarea { font: inherit; color: inherit; }
```

- [ ] **Step 4: 创建 packages/admin/src/styles/global.scss**

```scss
// 全局通用样式
.text-center { text-align: center; }
.text-right { text-align: right; }
.mt-16 { margin-top: 16px; }
.mb-16 { margin-bottom: 16px; }
.ml-8 { margin-left: 8px; }
.mr-8 { margin-right: 8px; }

// Element Plus 细微调整
.el-table {
  .el-table__header th { background-color: #f5f7fa; }
}

.el-pagination {
  margin-top: 16px;
  justify-content: flex-end;
}
```

- [ ] **Step 5: 创建 packages/admin/src/styles/transition.scss**

```scss
// 页面过渡动画
.fade-enter-active,
.fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }

.slide-fade-enter-active { transition: all 0.3s ease-out; }
.slide-fade-leave-active { transition: all 0.2s ease-in; }
.slide-fade-enter-from { transform: translateX(20px); opacity: 0; }
.slide-fade-leave-to { transform: translateX(-20px); opacity: 0; }
```

- [ ] **Step 6: 提交**

```bash
git add packages/admin/src/styles/
git commit -m "chore: add admin SCSS styles"
```

---

### Task 13: Web 包 — 工程配置与入口

**Files:**
- Create: `packages/web/package.json`
- Create: `packages/web/tsconfig.json`
- Create: `packages/web/vite.config.ts`
- Create: `packages/web/index.html`
- Create: `packages/web/env.d.ts`
- Create: `packages/web/src/main.ts`
- Create: `packages/web/src/App.vue`

- [ ] **Step 1: 创建 packages/web/package.json**

```json
{
  "name": "@ibsw/web",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --mode development",
    "build": "vue-tsc --noEmit && vite build --mode production",
    "preview": "vite preview",
    "typecheck": "vue-tsc --noEmit"
  },
  "dependencies": {
    "@ibsw/shared": "workspace:*",
    "vue": "^3.4.0",
    "vue-router": "^4.3.0",
    "pinia": "^2.1.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "sass": "^1.77.0",
    "typescript": "^5.4.0",
    "vite": "^5.2.0",
    "vue-tsc": "^2.0.0"
  }
}
```

> **注意**：web 包不依赖 Element Plus，UI 使用纯 SCSS scoped style。

- [ ] **Step 2: 创建 packages/web/tsconfig.json**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@ibsw/shared": ["../shared/src"],
      "@ibsw/shared/*": ["../shared/src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue", "env.d.ts"]
}
```

- [ ] **Step 3: 创建 packages/web/vite.config.ts**

```typescript
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig(({ mode }) => {
  const rootEnv = loadEnv(mode, path.resolve(__dirname, '../../'))
  const localEnv = loadEnv(mode, __dirname)
  const env = { ...rootEnv, ...localEnv }

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@ibsw/shared': path.resolve(__dirname, '../shared/src'),
      },
    },
    server: {
      port: Number(env.VITE_WEB_PORT) || 5174,
      host: true,
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/styles/variables.scss" as *; @use "@/styles/mixins.scss" as *;`,
        },
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vue-vendor': ['vue', 'vue-router', 'pinia'],
            'shared-vendor': ['@ibsw/shared'],
          },
        },
      },
    },
  }
})
```

- [ ] **Step 4: 创建 packages/web/index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <link rel="icon" type="image/x-icon" href="/favicon.ico" />
  <title>IBSW 灵感购物</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.ts"></script>
</body>
</html>
```

- [ ] **Step 5: 创建 packages/web/env.d.ts**

```typescript
/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

interface ImportMetaEnv {
  readonly VITE_GATEWAY_BASE_URL: string
  readonly VITE_WEB_PORT: string
  readonly VITE_WEB_TITLE: string
  readonly VITE_APP_TITLE: string
  readonly VITE_APP_ENV: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

- [ ] **Step 6: 创建 packages/web/src/App.vue**

```vue
<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div id="app-shell">
    <RouterView />
  </div>
</template>

<style scoped>
#app-shell {
  min-height: 100vh;
  max-width: 750px;
  margin: 0 auto;
  background: #fff;
}
</style>
```

- [ ] **Step 7: 创建 packages/web/src/main.ts**

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { restoreLoginState } from '@/composables/useAuth'

import '@/styles/reset.scss'
import '@/styles/global.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)

restoreLoginState()

app.mount('#app')
```

- [ ] **Step 8: 提交**

```bash
git add packages/web/package.json packages/web/tsconfig.json packages/web/vite.config.ts packages/web/index.html packages/web/env.d.ts packages/web/src/main.ts packages/web/src/App.vue
git commit -m "chore: init web package with Vite + mobile config"
```

---

### Task 14: Web 包 — 类型、API、Stores

**Files:**
- Create: `packages/web/src/types/index.ts`
- Create: `packages/web/src/api/index.ts`
- Create: `packages/web/src/stores/user.ts`
- Create: `packages/web/src/stores/cart.ts`
- Create: `packages/web/src/stores/app.ts`
- Create: `packages/web/src/stores/index.ts`

- [ ] **Step 1: 创建 packages/web/src/types/index.ts**

```typescript
/**
 * C端前台独有类型
 * 通用类型复用于 @ibsw/shared/types
 */

/** 首页 Tab 标签 */
export interface HomeTab {
  key: string
  label: string
}

/** 用户收货地址（后续扩展用） */
export interface AddressVO {
  id: number
  receiverName: string
  receiverPhone: string
  province: string
  city: string
  district: string
  detail: string
  isDefault: boolean
}
```

- [ ] **Step 2: 创建 packages/web/src/api/index.ts**

```typescript
/**
 * C端前台特有接口
 * 通用接口直接使用 @ibsw/shared/api/modules
 * 本目录仅存放 C 端独有的接口函数（如收货地址管理等）
 */
export {}
```

- [ ] **Step 3: 创建 packages/web/src/stores/user.ts**

```typescript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { LoginResult } from '@ibsw/shared'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(null)
  const userId = ref<number | null>(null)
  const username = ref('')
  const nickname = ref('')

  const isLoggedIn = computed(() => token.value !== null)

  function setLoginResult(result: LoginResult) {
    token.value = result.accessToken
    userId.value = result.userId
    username.value = result.username
    nickname.value = result.nickname
  }

  function clearUser() {
    token.value = null
    userId.value = null
    username.value = ''
    nickname.value = ''
  }

  return { token, userId, username, nickname, isLoggedIn, setLoginResult, clearUser }
})
```

- [ ] **Step 4: 创建 packages/web/src/stores/cart.ts**

```typescript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItemVO } from '@ibsw/shared'

export const useCartStore = defineStore('cart', () => {
  const cartItems = ref<CartItemVO[]>([])
  const cartCount = computed(() => cartItems.value.reduce((sum, item) => sum + item.quantity, 0))
  const selectedItems = computed(() => cartItems.value.filter((item) => item.selected === 1 && item.isValid))
  const selectedAmount = computed(() => selectedItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0))

  function setCartItems(items: CartItemVO[]) {
    cartItems.value = items
  }

  function clearCart() {
    cartItems.value = []
  }

  return { cartItems, cartCount, selectedItems, selectedAmount, setCartItems, clearCart }
})
```

- [ ] **Step 5: 创建 packages/web/src/stores/app.ts**

```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const loading = ref(false)
  const pageTitle = ref('IBSW 灵感购物')

  function setLoading(val: boolean) {
    loading.value = val
  }

  function setPageTitle(title: string) {
    pageTitle.value = title
    document.title = `${title} - IBSW`
  }

  return { loading, pageTitle, setLoading, setPageTitle }
})
```

- [ ] **Step 6: 创建 packages/web/src/stores/index.ts**

```typescript
export { useUserStore } from './user'
export { useCartStore } from './cart'
export { useAppStore } from './app'
```

- [ ] **Step 7: 提交**

```bash
git add packages/web/src/types/ packages/web/src/api/ packages/web/src/stores/
git commit -m "chore: add web types, API skeleton, stores"
```

---

### Task 15: Web 包 — 路由与守卫

**Files:**
- Create: `packages/web/src/router/routes/index.ts`
- Create: `packages/web/src/router/routes/home.ts`
- Create: `packages/web/src/router/routes/content.ts`
- Create: `packages/web/src/router/routes/goods.ts`
- Create: `packages/web/src/router/routes/cart.ts`
- Create: `packages/web/src/router/routes/order.ts`
- Create: `packages/web/src/router/routes/aftersale.ts`
- Create: `packages/web/src/router/routes/user.ts`
- Create: `packages/web/src/router/guards.ts`
- Create: `packages/web/src/router/index.ts`

- [ ] **Step 1: 创建 packages/web/src/router/routes/index.ts**

```typescript
import type { RouteRecordRaw } from 'vue-router'
import homeRoutes from './home'
import contentRoutes from './content'
import goodsRoutes from './goods'
import cartRoutes from './cart'
import orderRoutes from './order'
import aftersaleRoutes from './aftersale'
import userRoutes from './user'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  ...homeRoutes,
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Index.vue'),
    meta: { title: '登录' },
  },
  ...contentRoutes,
  ...goodsRoutes,
  ...cartRoutes,
  ...orderRoutes,
  ...aftersaleRoutes,
  ...userRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: { title: '404' },
  },
]

export default routes
```

- [ ] **Step 2-8: 创建各模块路由**

```typescript
// packages/web/src/router/routes/home.ts
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/home/Index.vue'),
    meta: { title: '首页' },
  },
]
export default routes
```

```typescript
// packages/web/src/router/routes/content.ts
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/content/:id',
    name: 'ContentDetail',
    component: () => import('@/views/content/Detail.vue'),
    meta: { title: '内容详情' },
  },
]
export default routes
```

```typescript
// packages/web/src/router/routes/goods.ts
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/goods/:id',
    name: 'GoodsDetail',
    component: () => import('@/views/goods/Detail.vue'),
    meta: { title: '商品详情' },
  },
]
export default routes
```

```typescript
// packages/web/src/router/routes/cart.ts
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/views/cart/Index.vue'),
    meta: { title: '购物车', requiresAuth: true },
  },
]
export default routes
```

```typescript
// packages/web/src/router/routes/order.ts
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/order/list',
    name: 'OrderList',
    component: () => import('@/views/order/List.vue'),
    meta: { title: '我的订单', requiresAuth: true },
  },
  {
    path: '/order/:id',
    name: 'OrderDetail',
    component: () => import('@/views/order/Detail.vue'),
    meta: { title: '订单详情', requiresAuth: true },
  },
]
export default routes
```

```typescript
// packages/web/src/router/routes/aftersale.ts
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/aftersale/list',
    name: 'AftersaleList',
    component: () => import('@/views/aftersale/List.vue'),
    meta: { title: '我的售后', requiresAuth: true },
  },
  {
    path: '/aftersale/:id',
    name: 'AftersaleDetail',
    component: () => import('@/views/aftersale/Detail.vue'),
    meta: { title: '售后详情', requiresAuth: true },
  },
]
export default routes
```

```typescript
// packages/web/src/router/routes/user.ts
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/user/center',
    name: 'UserCenter',
    component: () => import('@/views/user/Center.vue'),
    meta: { title: '个人中心', requiresAuth: true },
  },
]
export default routes
```

- [ ] **Step 9: 创建 packages/web/src/router/guards.ts**

```typescript
import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/user'

export function setupRouterGuards(router: Router) {
  router.beforeEach((to, _from, next) => {
    const userStore = useUserStore()

    // 游客可访问：首页、内容详情、商品详情、登录页
    const guestRoutes = ['Home', 'ContentDetail', 'GoodsDetail', 'Login', 'NotFound']

    if (guestRoutes.includes(to.name as string) || !to.meta.requiresAuth) {
      next()
      return
    }

    // 需登录页面：检查登录态
    if (!userStore.isLoggedIn) {
      next(`/login?redirect=${to.path}`)
      return
    }

    next()
  })

  // 登录页已登录自动重定向
  router.beforeEach((to, _from, next) => {
    const userStore = useUserStore()
    if (to.name === 'Login' && userStore.isLoggedIn) {
      next('/home')
      return
    }
    next()
  })
}
```

- [ ] **Step 10: 创建 packages/web/src/router/index.ts**

```typescript
import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { setupRouterGuards } from './guards'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

setupRouterGuards(router)

export default router
```

- [ ] **Step 11: 提交**

```bash
git add packages/web/src/router/
git commit -m "chore: add web router with auth guards"
```

---

### Task 16: Web 包 — Composables 与通用组件

**Files:**
- Create: `packages/web/src/composables/useScrollLoad.ts`
- Create: `packages/web/src/composables/useCountdown.ts`
- Create: `packages/web/src/composables/index.ts`
- Create: `packages/web/src/components/common/SvgIcon.vue`
- Create: `packages/web/src/components/common/EmptyState.vue`
- Create: `packages/web/src/components/common/LoadingSkeleton.vue`
- Create: `packages/web/src/components/common/ScrollLoad.vue`
- Create: `packages/web/src/components/common/index.ts`

- [ ] **Step 1: 创建 packages/web/src/composables/useScrollLoad.ts**

```typescript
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
```

- [ ] **Step 2: 创建 packages/web/src/composables/useCountdown.ts**

```typescript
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
```

- [ ] **Step 3: 创建 packages/web/src/composables/index.ts**

```typescript
export { useScrollLoad } from './useScrollLoad'
export { useCountdown } from './useCountdown'
```

- [ ] **Step 4: 创建 packages/web/src/components/common/SvgIcon.vue**

```vue
<script setup lang="ts">
defineProps<{ name: string; size?: string }>()
</script>

<template>
  <svg class="svg-icon" :style="{ width: size || '0.32rem', height: size || '0.32rem' }">
    <use :href="`#icon-${name}`" />
  </svg>
</template>

<style scoped>
.svg-icon { fill: currentColor; display: inline-block; vertical-align: middle; }
</style>
```

- [ ] **Step 5: 创建 packages/web/src/components/common/EmptyState.vue**

```vue
<script setup lang="ts">
withDefaults(defineProps<{ message?: string; image?: string }>(), {
  message: '暂无内容，去看看别的吧~',
})
</script>

<template>
  <div class="empty-state">
    <div class="empty-state__image">{{ image || '📭' }}</div>
    <p class="empty-state__text">{{ message }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}
.empty-state__image { font-size: 48px; margin-bottom: 12px; }
.empty-state__text { font-size: 14px; color: #999; }
</style>
```

- [ ] **Step 6: 创建 packages/web/src/components/common/LoadingSkeleton.vue**

```vue
<script setup lang="ts">
withDefaults(defineProps<{ rows?: number }>(), { rows: 3 })
</script>

<template>
  <div class="skeleton">
    <div
      v-for="i in rows"
      :key="i"
      class="skeleton__row"
      :style="{ animationDelay: `${i * 0.1}s` }"
    >
      <div class="skeleton__row-image" />
      <div class="skeleton__row-lines">
        <div class="skeleton__row-line skeleton__row-line--short" />
        <div class="skeleton__row-line" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton__row {
  display: flex;
  padding: 12px;
  animation: skeleton-pulse 1.5s ease-in-out infinite;
}
.skeleton__row-image {
  width: 100px;
  height: 100px;
  background: #f0f0f0;
  border-radius: 8px;
  flex-shrink: 0;
}
.skeleton__row-lines { flex: 1; margin-left: 12px; display: flex; flex-direction: column; gap: 8px; }
.skeleton__row-line { height: 14px; background: #f0f0f0; border-radius: 4px; }
.skeleton__row-line--short { width: 60%; }
@keyframes skeleton-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>
```

- [ ] **Step 7: 创建 packages/web/src/components/common/ScrollLoad.vue**

```vue
<script setup lang="ts">
defineProps<{ loading: boolean; finished: boolean }>()
</script>

<template>
  <div class="scroll-load">
    <p v-if="loading" class="scroll-load__text">加载中...</p>
    <p v-else-if="finished" class="scroll-load__text">— 没有更多了 —</p>
  </div>
</template>

<style scoped>
.scroll-load { padding: 16px; text-align: center; }
.scroll-load__text { font-size: 13px; color: #ccc; }
</style>
```

- [ ] **Step 8: 创建 packages/web/src/components/common/index.ts**

```typescript
export { default as SvgIcon } from './SvgIcon.vue'
export { default as EmptyState } from './EmptyState.vue'
export { default as LoadingSkeleton } from './LoadingSkeleton.vue'
export { default as ScrollLoad } from './ScrollLoad.vue'
```

- [ ] **Step 9: 提交**

```bash
git add packages/web/src/composables/ packages/web/src/components/common/
git commit -m "chore: add web composables and common components"
```

---

### Task 17: Web 包 — 样式（含移动端适配）

**Files:**
- Create: `packages/web/src/styles/variables.scss`
- Create: `packages/web/src/styles/mixins.scss`
- Create: `packages/web/src/styles/reset.scss`
- Create: `packages/web/src/styles/global.scss`
- Create: `packages/web/src/styles/transition.scss`

- [ ] **Step 1: 创建 packages/web/src/styles/variables.scss**

```scss
// ===== 移动端适配：基于 375px 设计稿的 vw 方案 =====
$design-width: 375;

// px → vw 转换函数
@function vw($px) {
  @return calc($px / $design-width * 100vw);
}

// ===== 颜色变量 =====
$color-primary: #ff4757;
$color-text: #333333;
$color-text-secondary: #999999;
$color-text-light: #cccccc;
$color-bg: #f5f5f5;
$color-white: #ffffff;
$color-border: #eeeeee;
$color-success: #2ed573;
$color-warning: #ffa502;
$color-danger: #ff4757;

// ===== 字体大小 =====
$font-size-xs: 10px;
$font-size-sm: 12px;
$font-size-base: 14px;
$font-size-md: 16px;
$font-size-lg: 18px;
$font-size-xl: 20px;

// ===== 间距 =====
$spacing-xs: vw(4);
$spacing-sm: vw(8);
$spacing-base: vw(12);
$spacing-md: vw(16);
$spacing-lg: vw(20);
$spacing-xl: vw(24);

// ===== 圆角 =====
$radius-sm: vw(4);
$radius-base: vw(8);
$radius-lg: vw(12);

// ===== 安全区域 =====
$safe-area-top: env(safe-area-inset-top);
$safe-area-bottom: env(safe-area-inset-bottom);
```

- [ ] **Step 2: 创建 packages/web/src/styles/mixins.scss**

```scss
// 1px 物理像素边框（移动端 Retina 屏适配）
@mixin hairline($color, $position: 'bottom') {
  position: relative;

  @if $position == 'bottom' {
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: 1px;
      background: $color;
      transform: scaleY(0.5);
      transform-origin: 0 0;
    }
  } @else if $position == 'top' {
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 1px;
      background: $color;
      transform: scaleY(0.5);
      transform-origin: 0 0;
    }
  }
}

// 多行文本省略
@mixin text-ellipsis($line: 1) {
  @if $line == 1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  } @else {
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: $line;
    -webkit-box-orient: vertical;
  }
}

// 安全区域适配（iPhone X 等异形屏底部）
@mixin safe-area-bottom($withPadding: true) {
  @if $withPadding {
    padding-bottom: calc(#{$safe-area-bottom} + var(--actual-padding, 0px));
  } @else {
    padding-bottom: $safe-area-bottom;
  }
}

// flex 居中
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

// 弹性布局
@mixin flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

- [ ] **Step 3: 创建 packages/web/src/styles/reset.scss**

```scss
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: transparent;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', 'Microsoft YaHei', sans-serif;
  font-size: 14px;
  color: $color-text;
  line-height: 1.5;
  background: $color-bg;
  -webkit-font-smoothing: antialiased;
}

#app {
  min-height: 100vh;
}

a { color: inherit; text-decoration: none; }
ul, ol { list-style: none; }
img { max-width: 100%; display: block; }
input, button, textarea { font: inherit; color: inherit; border: none; outline: none; background: none; }
button { cursor: pointer; }
```

- [ ] **Step 4: 创建 packages/web/src/styles/global.scss**

```scss
// 全局通用工具类
.text-center { text-align: center; }
.text-right { text-align: right; }
.text-primary { color: $color-primary; }
.text-secondary { color: $color-text-secondary; }
.text-light { color: $color-text-light; }

.mt-12 { margin-top: 12px; }
.mb-12 { margin-bottom: 12px; }
.mt-16 { margin-top: 16px; }
.mb-16 { margin-bottom: 16px; }

.p-12 { padding: 12px; }
.p-16 { padding: 16px; }

.bg-white { background: $color-white; }

// 通用容器
.page-container {
  min-height: 100vh;
  background: $color-bg;
}

.content-card {
  background: $color-white;
  margin-bottom: vw(10);
  border-radius: $radius-base;
  overflow: hidden;
}

// 按钮防重样式
.btn-loading {
  opacity: 0.6;
  pointer-events: none;
}
```

- [ ] **Step 5: 创建 packages/web/src/styles/transition.scss**

```scss
.fade-enter-active,
.fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }

.slide-up-enter-active { transition: all 0.3s ease-out; }
.slide-up-leave-active { transition: all 0.25s ease-in; }
.slide-up-enter-from { transform: translateY(30px); opacity: 0; }
.slide-up-leave-to { transform: translateY(-10px); opacity: 0; }
```

- [ ] **Step 6: 提交**

```bash
git add packages/web/src/styles/
git commit -m "chore: add web SCSS with mobile adaptation"
```

---

### Task 18: Web 包 — 埋点目录预留

**Files:**
- Create: `packages/web/src/track/index.ts`
- Create: `packages/web/src/track/events.ts`
- Create: `packages/web/src/track/page-view.ts`
- Create: `packages/web/src/track/action.ts`

- [ ] **Step 1: 创建 packages/web/src/track/index.ts**

```typescript
/**
 * 埋点 SDK 初始化
 * 后续接入第三方埋点（如神策、GrowingIO）时，在此处初始化 SDK
 * 当前为空壳，不侵入现有业务分层
 */
export function initTrack(): void {
  // TODO: 接入埋点 SDK 时填写初始化逻辑
}

export { trackPageView } from './page-view'
export { trackAction } from './action'
```

- [ ] **Step 2: 创建 packages/web/src/track/events.ts**

```typescript
/**
 * 埋点事件名常量
 * 所有事件名统一定义，避免硬编码字符串
 */
export const TrackEvent = {
  // 页面浏览
  PAGE_VIEW: 'page_view',

  // 内容
  CONTENT_CLICK: 'content_click',
  CONTENT_LIKE: 'content_like',
  CONTENT_COLLECT: 'content_collect',
  CONTENT_COMMENT: 'content_comment',

  // 商品
  GOODS_CLICK: 'goods_click',
  GOODS_ADD_CART: 'goods_add_cart',

  // 购物车
  CART_VIEW: 'cart_view',
  CART_SELECT: 'cart_select',
  CART_DELETE: 'cart_delete',

  // 订单
  ORDER_CREATE: 'order_create',
  ORDER_PAY: 'order_pay',
  ORDER_CONFIRM: 'order_confirm',

  // 售后
  AFTERSALE_APPLY: 'aftersale_apply',
} as const
```

- [ ] **Step 3: 创建 packages/web/src/track/page-view.ts**

```typescript
import { TrackEvent } from './events'

/**
 * 页面浏览埋点
 * @param pageName - 页面名称
 * @param params - 额外参数
 */
export function trackPageView(pageName: string, params?: Record<string, unknown>): void {
  // TODO: 接入埋点 SDK 后调用对应方法
  console.debug(`[Track] ${TrackEvent.PAGE_VIEW}: ${pageName}`, params)
}
```

- [ ] **Step 4: 创建 packages/web/src/track/action.ts**

```typescript
import type { TrackEvent } from './events'

/**
 * 用户行为埋点
 * @param event - 事件名（从 TrackEvent 常量取值）
 * @param params - 事件参数
 */
export function trackAction(event: keyof typeof TrackEvent, params?: Record<string, unknown>): void {
  // TODO: 接入埋点 SDK 后调用对应方法
  console.debug(`[Track] ${event}`, params)
}
```

- [ ] **Step 5: 提交**

```bash
git add packages/web/src/track/
git commit -m "chore: add web tracking directory skeleton"
```

---

### Task 19: 测试目录骨架

**Files:**
- Create: `packages/shared/tests/.gitkeep`
- Create: `packages/admin/tests/components/.gitkeep`
- Create: `packages/admin/tests/composables/.gitkeep`
- Create: `packages/admin/tests/stores/.gitkeep`
- Create: `packages/web/tests/components/.gitkeep`
- Create: `packages/web/tests/composables/.gitkeep`
- Create: `packages/web/tests/stores/.gitkeep`

- [ ] **Step 1: 创建所有测试目录**

```bash
mkdir -p packages/shared/tests
mkdir -p packages/admin/tests/components
mkdir -p packages/admin/tests/composables
mkdir -p packages/admin/tests/stores
mkdir -p packages/web/tests/components
mkdir -p packages/web/tests/composables
mkdir -p packages/web/tests/stores

# 各目录写一个 .gitkeep 保持目录在 git 中
touch packages/shared/tests/.gitkeep
touch packages/admin/tests/components/.gitkeep
touch packages/admin/tests/composables/.gitkeep
touch packages/admin/tests/stores/.gitkeep
touch packages/web/tests/components/.gitkeep
touch packages/web/tests/composables/.gitkeep
touch packages/web/tests/stores/.gitkeep
```

- [ ] **Step 2: 提交**

```bash
git add packages/*/tests/
git commit -m "chore: add test directory scaffolding"
```

---

### Task 20: 依赖安装与构建验证

- [ ] **Step 1: 安装依赖**

```bash
cd e:/WebProjects/IBSW/IBSW-Frontend
pnpm install
```

预期：所有 workspace 依赖安装成功，无 peer dependency 错误。

- [ ] **Step 2: Shared 类型检查**

```bash
pnpm --filter @ibsw/shared typecheck
```

预期：`tsc --noEmit` 通过，无类型错误。

- [ ] **Step 3: Admin 构建验证**

```bash
pnpm --filter @ibsw/admin build
```

预期：`vue-tsc --noEmit` + `vite build` 成功，`packages/admin/dist/` 生成。

- [ ] **Step 4: Web 构建验证**

```bash
pnpm --filter @ibsw/web build
```

预期：`vue-tsc --noEmit` + `vite build` 成功，`packages/web/dist/` 生成。

- [ ] **Step 5: 全量类型检查**

```bash
pnpm typecheck
```

预期：shared、admin、web 三包全部 typecheck 通过。

- [ ] **Step 6: 最终提交**

```bash
git add .
git commit -m "chore: complete initial scaffold — pnpm install + build verified"
```

---

## 验证清单

实施完成后逐项检查：

- [ ] `pnpm install` 无错误
- [ ] `pnpm typecheck` 三包全部通过
- [ ] `pnpm build:admin` 产出 `packages/admin/dist/`
- [ ] `pnpm build:web` 产出 `packages/web/dist/`
- [ ] `import { request } from '@ibsw/shared'` 跨包引用可被正确解析
- [ ] `@/` 别名在两端 vite.config.ts 中生效
- [ ] `.env.local` 被 git 忽略
- [ ] 无相对路径跨包引用（`../../shared/...`）
- [ ] shared 包不包含 `.vue` 文件
- [ ] admin 依赖 Element Plus，web 不依赖 Element Plus
- [ ] 所有请求走 Axios，无 `fetch()` 调用
