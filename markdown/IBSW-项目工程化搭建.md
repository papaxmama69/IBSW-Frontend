# IBSW 前端项目工程化搭建 — 设计文档

> **项目**：IBSW（灵感型购物网站）前端  
> **技术栈**：Vue3 + Vite + TypeScript + Vue Router 4 + Pinia  
> **仓库模式**：pnpm workspace Monorepo  
> **版本**：v1.0.0  
> **日期**：2026-06-14

---

## 1. 架构总览

IBSW 前端采用 **pnpm workspace Monorepo** 组织，包含三个子包：

| 包名 | 定位 | 说明 |
|------|------|------|
| `packages/shared` | 公共能力底座 | 类型定义、Axios 封装、工具函数、常量枚举、通用 composables |
| `packages/admin` | 管理后台 | 平台超级管理员 + 租户管理员/运营人员，使用 Element Plus |
| `packages/web` | C端购物前台 | 注册用户 + 游客，纯 SCSS scoped style |

**核心原则**：
- `shared` 不依赖任何应用层代码，不含 `.vue` 页面、业务组件、路由
- `admin` 和 `web` 各自独立构建、独立部署，仅通过 `@ibsw/shared` 共享代码
- 根目录统一管理 lint、format、TS 基础配置，子包通过 `extends` 继承
- 公共依赖提升到根目录安装；UI 库等私有依赖仅在所需包下安装

---

## 2. Monorepo 顶层结构

```
IBSW-Frontend/
├── pnpm-workspace.yaml          # pnpm workspace 配置
├── package.json                 # 根 package.json（workspace scripts）
├── .npmrc                       # pnpm 配置
├── .gitignore
├── .editorconfig
├── .eslintrc.cjs                # 根 ESLint 配置（共享规则）
├── .prettierrc.json             # 根 Prettier 配置
├── tsconfig.base.json           # 根 TS 配置（共享 compilerOptions）
│
├── .env                         # 全局共享默认变量
├── .env.development             # 全局开发环境覆盖
├── .env.production              # 全局生产环境覆盖
│
├── packages/
│   ├── shared/                  # @ibsw/shared — 公共能力底座
│   ├── admin/                   # 管理后台
│   └── web/                     # C端购物前台
│
└── docs/                        # 项目文档
    └── superpowers/
        └── specs/               # 设计文档
```

### pnpm-workspace.yaml

```yaml
packages:
  - 'packages/*'
```

### 跨包引用规范

| 规则 | 正确 ✅ | 错误 ❌ |
|------|---------|---------|
| 引用 shared | `import { request } from '@ibsw/shared'` | `import { request } from '../../shared/src/api'` |
| 跨应用引用 | **禁止** | `import { xxx } from '@ibsw/admin'` |
| shared 内部引用 | `import { ApiResponse } from '@/types'` | 相对路径 |

应用包通过 `workspace:*` 协议声明依赖：

```json
{
  "dependencies": {
    "@ibsw/shared": "workspace:*"
  }
}
```

---

## 3. 环境变量分层设计

### 文件分布

| 层级 | 路径 | 范围 | 示例变量 |
|------|------|------|----------|
| 根 | `.env` / `.env.development` / `.env.production` | 全局共享 | `VITE_GATEWAY_BASE_URL`、`VITE_APP_TITLE` |
| 子包 | `packages/admin/.env.*` | 管理后台私有 | `VITE_ADMIN_PORT` |
| 子包 | `packages/web/.env.*` | C端前台私有 | `VITE_WEB_PORT`、`VITE_CDN_BASE_URL` |
| 本地 | `packages/*/.env.local` | 单人私有，gitignore | 本地代理、临时调试参数 |

### 加载规则

- 根 `.env.*` 与子包 `.env.*` 在 `vite.config.ts` 中通过 `loadEnv` 手动合并
- 子包同名变量覆盖根变量（优先级：`.env.local` > `.env.{mode}` > `.env`）
- `.env.local` 加入 `.gitignore`，多人协作互不冲突

### vite.config.ts 环境变量合并示例

```typescript
import { defineConfig, loadEnv } from 'vite'
import path from 'path'

export default defineConfig(({ mode }) => {
  const rootEnv = loadEnv(mode, path.resolve(__dirname, '../../'))
  const localEnv = loadEnv(mode, __dirname)
  const env = { ...rootEnv, ...localEnv }
  // ...
})
```

---

## 4. Shared 公共能力底座

### 目录结构

```
packages/shared/
├── package.json              # "name": "@ibsw/shared", "private": true
├── tsconfig.json             # 继承 ../../tsconfig.base.json
│
├── src/
│   ├── index.ts              # 统一导出入口
│   │
│   ├── types/                # 全局 TypeScript 类型定义
│   │   ├── index.ts
│   │   ├── api.ts            # 统一响应 ApiResponse<T>、分页 PageResult<T>、错误码
│   │   ├── auth.ts           # 登录/令牌/用户信息类型
│   │   ├── content.ts        # 灵感内容相关类型
│   │   ├── goods.ts          # 商品/分类/规格相关类型
│   │   ├── cart.ts           # 购物车相关类型
│   │   ├── order.ts          # 订单相关类型
│   │   ├── pay.ts            # 支付相关类型
│   │   ├── aftersale.ts      # 售后相关类型
│   │   └── user.ts           # 用户信息类型
│   │
│   ├── api/                  # Axios 封装 + 通用接口方法
│   │   ├── index.ts          # Axios 实例创建、导出
│   │   ├── request.ts        # 请求/响应拦截器（Token注入、401刷新、错误统一处理）
│   │   └── modules/          # 按后端微服务拆分的接口函数
│   │       ├── auth.ts       # 登录/注册/刷新/注销
│   │       ├── content.ts    # 内容列表/详情/点赞/收藏/评论
│   │       ├── goods.ts      # 商品列表/详情/分类树
│   │       ├── cart.ts       # 购物车增删改查/结算
│   │       ├── order.ts      # 订单创建/列表/详情/取消/确认收货
│   │       ├── pay.ts        # 支付发起/流水查询
│   │       ├── aftersale.ts  # 售后申请/列表/物流
│   │       └── user.ts       # 个人信息查询/修改
│   │
│   ├── utils/                # 纯函数工具
│   │   ├── index.ts
│   │   ├── storage.ts        # localStorage/sessionStorage 封装
│   │   ├── format.ts         # 日期格式化、金额格式化、手机号脱敏
│   │   ├── validate.ts       # 表单校验规则（手机号、密码等正则）
│   │   └── security.ts       # XSS过滤（DOMPurify）、HTML转义
│   │
│   ├── constants/            # 全局常量/枚举
│   │   ├── index.ts
│   │   ├── status.ts         # 订单状态、售后状态、支付状态、商品状态枚举
│   │   ├── error-code.ts     # 全局错误码常量
│   │   └── api-path.ts       # 接口路径常量
│   │
│   └── composables/          # 通用组合式逻辑（跨应用复用）
│       ├── index.ts
│       ├── useAuth.ts        # 登录态管理、Token 刷新
│       ├── usePagination.ts  # 分页加载通用逻辑
│       └── useDebounce.ts    # 防抖/节流
```

### 硬约束

| 约束项 | 说明 |
|--------|------|
| 禁止页面 | 不含 `.vue` 页面文件 |
| 禁止业务组件 | 不含任何业务组件 |
| 禁止路由 | 不含 vue-router 配置 |
| 禁止 UI 库依赖 | 不依赖 Element Plus 或任何 UI 库 |
| 唯一网络依赖 | 仅依赖 `axios`，禁用 `fetch` |

### package.json 依赖

```json
{
  "name": "@ibsw/shared",
  "private": true,
  "dependencies": {
    "axios": "^1.7.x",
    "dompurify": "^3.x"
  },
  "devDependencies": {
    "typescript": "^5.x",
    "@types/dompurify": "^3.x"
  }
}
```

---

## 5. 应用包统一目录结构

### 5.1 通用目录骨架（admin / web 两端一致）

```
packages/<app>/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── .env / .env.development / .env.production / .env.local
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── main.ts
│   ├── App.vue
│   │
│   ├── types/                    # 本应用独有类型（admin: 表格/表单/权限；web: 按需）
│   │   └── index.ts
│   │
│   ├── api/                      # 本应用独有接口
│   │   ├── index.ts
│   │   └── modules/              # 按业务模块拆分，对齐 shared/api/modules 风格
│   │       └── ...
│   │
│   ├── components/               # 组件层
│   │   ├── common/               # 通用组件 + index.ts 统一导出
│   │   │   ├── index.ts
│   │   │   └── *.vue
│   │   └── <module>/             # 按业务模块分子目录
│   │       └── *.vue
│   │
│   ├── composables/              # 组合式逻辑
│   │   ├── index.ts
│   │   └── *.ts
│   │
│   ├── stores/                   # Pinia 状态管理
│   │   ├── index.ts
│   │   ├── user.ts
│   │   ├── app.ts
│   │   └── *.ts
│   │
│   ├── router/                   # 路由
│   │   ├── index.ts              # 路由实例
│   │   ├── routes/               # 按模块拆分路由配置
│   │   │   ├── index.ts
│   │   │   └── *.ts
│   │   └── guards.ts             # 路由守卫
│   │
│   ├── styles/                   # 样式
│   │   ├── variables.scss
│   │   ├── mixins.scss
│   │   ├── reset.scss
│   │   ├── global.scss
│   │   └── transition.scss
│   │
│   ├── views/                    # 页面层（按业务模块分子目录）
│   │   └── <module>/
│   │       └── *.vue
│   │
│   └── assets/                   # 静态资源
│       ├── images/
│       └── icons/
│
└── tests/                        # 单元测试（与 src 同级）
    ├── components/
    ├── composables/
    └── stores/
```

### 5.2 统一路径别名

两端 `vite.config.ts` 统一配置：

```typescript
resolve: {
  alias: {
    '@': path.resolve(__dirname, 'src'),
  },
},
```

### 5.3 组件统一导出

```typescript
// src/components/common/index.ts
export { default as SvgIcon } from './SvgIcon.vue'
export { default as PageHeader } from './PageHeader.vue'
// ...

// 使用方：
import { SvgIcon, PageHeader } from '@/components/common'
```

---

## 6. 业务模块对照

| 业务模块 | admin（管理后台） | web（C端前台） |
|----------|-------------------|----------------|
| `content/` | 内容列表管理、审核、违规处理 | 灵感Feed流、详情、点赞收藏评论 |
| `goods/` | 商品管理、分类配置、上下架 | 商品列表、详情、规格选择 |
| `order/` | 订单管理、发货、备注 | 我的订单、取消、确认收货 |
| `aftersale/` | 售后审核、退款确认 | 申请售后、填写物流 |
| `cart/` | — | 购物车、结算（**web 独有**） |
| `tenant/` | 租户管理（**admin 独有**） | — |
| `menu/` | 菜单配置（**admin 独有**） | — |
| `system/` | 系统配置（**admin 独有**） | — |
| `user/` | 用户/角色/权限管理 | 个人中心 |

---

## 7. Admin 管理后台专项

### 7.1 依赖

```json
{
  "dependencies": {
    "@ibsw/shared": "workspace:*",
    "vue": "^3.x",
    "vue-router": "^4.x",
    "pinia": "^2.x",
    "element-plus": "^2.x",
    "@element-plus/icons-vue": "^2.x"
  }
}
```

### 7.2 专属类型目录

```
src/types/
├── index.ts
├── table.ts              # 表格 column 类型、查询参数、排序参数
├── form.ts               # 表单 schema、校验规则类型
└── permission.ts         # 菜单树、按钮权限、路由元信息类型
```

### 7.3 权限逻辑规则

`usePermission.ts` 中明确注释：
- **数据权限**：由后端 + `shared/api/request.ts` 拦截器统一控制，前端不参与数据过滤
- **路由权限**：路由守卫根据 store 中的 permission 列表判断是否放行
- **按钮权限**：通过指令控制按钮显隐
- **菜单渲染**：根据 store 中的 menuTree 动态生成侧栏菜单
- 前端权限控制是纯粹的 UX 优化，安全边界由网关 + 后端接口级权限拦截保障

### 7.4 微前端预留

`router/guards.ts` 中预留 qiankun 扩展区域：
- 基座路由分发逻辑
- 子应用生命周期 hooks（mount/unmount/update）
- 全局状态跨应用通信（initGlobalState）

---

## 8. Web C端前台专项

### 8.1 依赖

```json
{
  "dependencies": {
    "@ibsw/shared": "workspace:*",
    "vue": "^3.x",
    "vue-router": "^4.x",
    "pinia": "^2.x"
  }
}
```

### 8.2 移动端适配

- 基于 375px 设计稿的 vw 方案，`variables.scss` 中定义 `vw()` 函数
- `index.html` 配置 viewport meta（含 `viewport-fit=cover` 全面屏适配）
- `mixins.scss` 中补充 1px 物理像素边框、安全区域适配

### 8.3 性能配置

- 路由懒加载：所有页面组件使用 `() => import()` 动态导入
- Vite 构建分包：`vue-vendor`（vue/router/pinia）、`shared-vendor`（@ibsw/shared）
- 图片懒加载建议
- 资源预加载配置

### 8.4 埋点目录预留

```
src/track/                  # 后续按需启用
├── index.ts                # 埋点 SDK 初始化
├── events.ts               # 事件名常量
├── page-view.ts            # 页面浏览埋点
└── action.ts               # 点击/加购/下单等行为埋点
```

---

## 9. 网络请求规范

### 9.1 唯一请求库

全项目仅使用 **Axios**，禁用原生 `fetch`。所有请求通过 `shared/api/request.ts` 的 Axios 实例发起。

### 9.2 拦截器职责

| 拦截器 | 职责 |
|--------|------|
| 请求拦截器 | 注入 `Authorization: Bearer <token>`、`X-User-Id` |
| 响应拦截器 | 统一错误提示、401 自动刷新 token 并重试、刷新失败跳转登录 |

### 9.3 统一响应处理

后端返回 `{ code, message, data, timestamp }` 结构：
- `code === 200` → 成功，返回 `data`
- `code !== 200` → 失败，根据错误码展示 `message`（不硬编码错误文案）
- `401` → 先尝试 refreshToken 续期，失败则清除本地存储跳转登录

---

## 10. 代码约束

| 约束项 | 说明 |
|--------|------|
| TypeScript | 全项目 `strict: true`，禁止 `any`（必要时用 `unknown` + 类型守卫） |
| 网络请求 | 仅使用 Axios，禁止 `fetch` |
| 跨包引用 | 仅通过 `@ibsw/shared`，禁止相对路径跨包引用 |
| 组件导出 | `common/` 下组件必须通过 `index.ts` 统一导出 |
| 样式 | admin 用 Element Plus + SCSS 变量覆盖；web 用 scoped SCSS |
| 环境变量 | 根目录仅放全局共享，子包私有变量放在各自 `.env.*` |
| .env.local | 加入 `.gitignore`，禁止提交 |

---

## 11. 待实施清单

本设计为纯结构与规范实现，暂不编写业务页面。实施阶段包括：

1. 根目录工程配置（package.json、tsconfig.base.json、ESLint、Prettier、.gitignore）
2. pnpm-workspace.yaml + .npmrc
3. 环境变量文件（根 + 子包 .env 系列）
4. shared 包初始化（package.json、tsconfig、目录骨架、类型/常量/Axios/工具/组合式代码）
5. admin 包初始化（Vite + Vue Router + Pinia + Element Plus 集成、目录骨架、路由守卫）
6. web 包初始化（Vite + Vue Router + Pinia + 移动端适配、目录骨架、路由守卫）
7. 路径别名 + 跨包引用验证
8. 测试目录 + 示例测试用例
