# IBSW 灵感型购物网站 — 管理后台前端对接文档

> **面向对象**：平台超级管理员、商家管理员、商家运营/客服  
> **版本**：v1.0.0  
> **更新日期**：2026-06-13

---

## 目录

1. [环境地址](#1-环境地址)
2. [全局规范](#2-全局规范)
3. [认证登录](#3-认证登录)
4. [租户管理](#4-租户管理)
5. [部门管理](#5-部门管理)
6. [后台员工管理](#6-后台员工管理)
7. [角色权限管理](#7-角色权限管理)
8. [菜单管理](#8-菜单管理)
9. [灵感内容管理](#9-灵感内容管理)
10. [商品管理](#10-商品管理)
11. [订单管理](#11-订单管理)
12. [售后服务](#12-售后服务)
13. [状态枚举参考](#13-状态枚举参考)
14. [按钮权限规则](#14-按钮权限规则)
15. [测试账号](#15-测试账号)
16. [核心业务流程](#16-核心业务流程)
17. [特殊注意事项](#17-特殊注意事项)

---

## 1. 环境地址

| 环境 | 网关地址 | OpenAPI文档 |
|------|---------|-------------|
| 本地开发 | `http://localhost:8080` | `http://localhost:8080/doc.html` |
| Swagger UI | - | `http://localhost:8080/swagger-ui.html` |
| 单服务文档 | `http://localhost:{port}/v3/api-docs` | 各服务端口见下表 |

| 服务 | 端口 | /v3/api-docs |
|------|------|-------------|
| 网关聚合 | 8080 | `/v3/api-docs` |
| 认证服务 | 8081 | `/v3/api-docs` |
| 组织服务 | 8082 | `/v3/api-docs` |
| 用户权限 | 8083 | `/v3/api-docs` |
| 菜单服务 | 8084 | `/v3/api-docs` |
| 灵感内容 | 8085 | `/v3/api-docs` |
| 商品服务 | 8086 | `/v3/api-docs` |
| 购物车 | 8087 | `/v3/api-docs` |
| 订单服务 | 8088 | `/v3/api-docs` |
| 支付服务 | 8089 | `/v3/api-docs` |
| 售后服务 | 8090 | `/v3/api-docs` |

> **提示**：开发阶段推荐直接访问网关聚合文档 `http://localhost:8080/doc.html`，可查看全部接口并进行在线调试。

---

## 2. 全局规范

### 2.1 请求基准

| 项目 | 规范 |
|------|------|
| 统一网关 | `http://localhost:8080` |
| 请求方式 | 查询类用 GET，新增/编辑/删除/提交类统一用 POST |
| Content-Type | `application/json`（GET 请求无需） |
| 认证方式 | JWT，请求头 `Authorization: Bearer <token>` |
| 租户隔离 | 后端自动处理，前端**无需**传租户 ID |

### 2.2 统一响应格式

所有接口返回以下 JSON 结构：

```json
{
  "code": 200,
  "message": "success",
  "data": { ... },
  "timestamp": 1718280000000
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `code` | int | 200=成功，400=参数错误，401=未登录，403=无权限，500=服务器错误 |
| `message` | string | 提示信息 |
| `data` | any | 业务数据，无数据时为 `null`（字段省略） |
| `timestamp` | long | 响应时间戳（毫秒） |

### 2.3 统一分页格式

**请求参数**（GET Query）：

| 参数 | 类型 | 必填 | 默认 | 说明 |
|------|------|------|------|------|
| `pageNum` | int | 否 | 1 | 页码，最小 1 |
| `pageSize` | int | 否 | 10 | 每页条数，最小 1，最大 100 |

**响应 data 结构**：

```json
{
  "records": [ ... ],
  "total": 150,
  "pages": 15,
  "current": 1,
  "size": 10
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `records` | array | 当前页数据列表 |
| `total` | long | 数据总条数 |
| `pages` | int | 总页数 |
| `current` | int | 当前页码 |
| `size` | int | 每页条数 |

### 2.4 全局错误码

| 错误码 | 说明 | 前端处理建议 |
|--------|------|-------------|
| 200 | 成功 | - |
| 400 | 请求参数错误 | 提示具体校验信息 |
| 401 | 未登录或令牌过期 | **跳转登录页** |
| 403 | 无权限访问 | 提示"权限不足" |
| 404 | 资源不存在 | 提示对应信息 |
| 409 | 数据冲突 | 提示冲突原因 |
| 500 | 服务器内部错误 | 提示"系统繁忙，稍后重试" |
| 503 | 服务暂不可用 | 提示"服务维护中" |
| 1001 | 账号或密码错误 | 登录页提示 |
| 1002 | 账号已被禁用 | 提示联系管理员 |
| 3003 | 用户已被禁用 | 提示联系管理员 |
| 2003 | 租户已被禁用 | 提示联系平台 |

---

## 3. 认证登录

### 3.1 登录

```
POST /auth/login
```

**请求体**：

```json
{
  "username": "admin",
  "password": "admin123",
  "device": "web"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `username` | string | 是 | 登录账号 |
| `password` | string | 是 | 登录密码 |
| `device` | string | 否 | 登录设备标识，如 "web"、"ios"、"android" |

**响应 data**：

```json
{
  "accessToken": "eyJhbGciOi...",
  "refreshToken": "eyJhbGciOi...",
  "userId": 1,
  "username": "admin",
  "nickname": "超级管理员",
  "tenantId": 0,
  "roles": ["super_admin"],
  "expiresIn": 7200
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `accessToken` | string | 访问令牌，2 小时有效 |
| `refreshToken` | string | 刷新令牌，7 天有效 |
| `userId` | long | 用户 ID |
| `username` | string | 用户名 |
| `nickname` | string | 用户昵称 |
| `tenantId` | long | 租户 ID（0=平台管理员） |
| `roles` | string[] | 角色编码列表 |
| `expiresIn` | long | 令牌过期秒数（7200） |

### 3.2 刷新令牌

```
POST /auth/refresh
```

```json
{
  "refreshToken": "eyJhbGciOi..."
}
```

返回结构同登录。

### 3.3 注销

```
POST /auth/logout
```

请求头携带当前 `Authorization: Bearer <accessToken>`，无请求体。

### 3.4 前端拦截器建议

```typescript
// 请求拦截器：自动附加 token
request.interceptors.request.use(config => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器：自动处理 401/403
request.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      removeToken()
      router.push('/login')
    }
    if (error.response?.status === 403) {
      message.error('权限不足，请联系管理员')
    }
    return Promise.reject(error)
  }
)
```

---

## 4. 租户管理

> **权限**：仅平台超级管理员可操作

### 4.1 新增租户

```
POST /tenant/add
```

```json
{
  "tenantName": "测试商家",
  "tenantCode": "shop001",
  "contactName": "张三",
  "contactPhone": "13800138000",
  "expireTime": "2027-01-01 00:00:00"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantName` | string | 是 | 租户/店铺名称 |
| `tenantCode` | string | 是 | 唯一编码 |
| `contactName` | string | 是 | 联系人 |
| `contactPhone` | string | 是 | 联系电话 |
| `expireTime` | datetime | 否 | 租户到期时间 |

**返回** `data` = TenantVO 对象（含 `id`）。

### 4.2 编辑租户

```
PUT /tenant/update
```

请求体同新增，**必须携带 `id`**。

### 4.3 修改状态（启用/禁用）

```
PUT /tenant/status?id=1&status=1
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | long | 是 | 租户 ID |
| `status` | int | 是 | 0=禁用，1=启用 |

### 4.4 审核租户

```
PUT /tenant/audit?id=1&auditStatus=1
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | long | 是 | 租户 ID |
| `auditStatus` | int | 是 | 0=待审核，1=审核通过，2=审核驳回 |

### 4.5 分页列表

```
GET /tenant/list?pageNum=1&pageSize=10&keyword=&status=
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `pageNum` | int | 否 | 页码 |
| `pageSize` | int | 否 | 条数 |
| `keyword` | string | 否 | 搜索关键词（名称/编码） |
| `status` | int | 否 | 筛选状态 |

**返回** `data` = PageResult\<TenantVO\>，TenantVO 结构：

```json
{
  "id": 1,
  "tenantName": "测试商家",
  "tenantCode": "shop001",
  "contactName": "张三",
  "contactPhone": "13800138000",
  "status": 1,
  "auditStatus": 0,
  "expireTime": "2027-01-01 00:00:00",
  "createTime": "2026-06-13 12:00:00"
}
```

### 4.6 详情

```
GET /tenant/detail?id=1
```

---

## 5. 部门管理

> **权限**：商家管理员、平台管理员

### 5.1 新增部门

```
POST /dept/add
```

```json
{
  "tenantId": 1,
  "parentId": 0,
  "deptName": "运营部",
  "sort": 0,
  "status": 1
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 是 | 所属租户 ID |
| `parentId` | long | 否 | 父部门 ID，0=顶级 |
| `deptName` | string | 是 | 部门名称 |
| `sort` | int | 否 | 排序号 |
| `status` | int | 否 | 0=禁用，1=正常（默认） |

### 5.2 编辑部门

```
PUT /dept/update
```

请求体同新增，**必须携带 `id`**。

### 5.3 删除部门

```
DELETE /dept/{id}
```

> 存在子部门时无法删除，返回错误码 2102。

### 5.4 部门树

```
GET /dept/tree?tenantId=1
```

**返回** `data` 为树形数组：

```json
[
  {
    "id": 1,
    "parentId": 0,
    "deptName": "根部门",
    "sort": 0,
    "status": 1,
    "children": [
      {
        "id": 2,
        "parentId": 1,
        "deptName": "运营部",
        "sort": 0,
        "status": 1,
        "children": []
      }
    ]
  }
]
```

---

## 6. 后台员工管理

> **权限**：商家管理员管理本租户员工，平台管理员管理全局

### 6.1 新增员工

```
POST /user
```

```json
{
  "tenantId": 1,
  "deptId": 2,
  "username": "operator01",
  "password": "123456",
  "nickname": "运营小王",
  "phone": "13900139000",
  "email": "wang@test.com",
  "status": 1
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 是 | 所属租户 ID（平台员工传 0） |
| `deptId` | long | 否 | 部门 ID |
| `username` | string | 是 | 登录账号（全局唯一） |
| `password` | string | 是 | 登录密码（BCrypt 加密存储） |
| `nickname` | string | 是 | 昵称 |
| `phone` | string | 否 | 手机号 |
| `email` | string | 否 | 邮箱 |
| `status` | int | 否 | 0=禁用，1=正常（默认） |

### 6.2 编辑员工

```
PUT /user
```

请求体同新增，**必须携带 `id`**。密码字段留空表示不修改密码。

### 6.3 修改状态

```
PUT /user/{id}/status?status=0
```

### 6.4 员工列表

```
GET /user?pageNum=1&pageSize=10&tenantId=1&deptId=&keyword=
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 否 | 租户筛选 |
| `deptId` | long | 否 | 部门筛选 |
| `keyword` | string | 否 | 用户名/昵称搜索 |

### 6.5 员工详情

```
GET /user/{id}
```

---

## 7. 角色权限管理

> **权限**：平台/商家管理员

### 7.1 新增角色

```
POST /role
```

```json
{
  "tenantId": 1,
  "roleName": "内容编辑",
  "roleCode": "content_editor",
  "sort": 0
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 是 | 租户 ID（0=平台全局角色） |
| `roleName` | string | 是 | 角色名称 |
| `roleCode` | string | 是 | 角色唯一编码 |
| `sort` | int | 否 | 排序号 |

### 7.2 编辑角色

```
PUT /role
```

请求体同新增，**必须携带 `id`**。

### 7.3 删除角色

```
DELETE /role/{id}
```

> 角色下有用户绑定时无法删除。

### 7.4 分配权限

```
POST /role/permission
```

```json
{
  "roleId": 1,
  "menuIds": [10, 20, 21, 22],
  "permissionCodes": ["tenant:list", "tenant:add", "tenant:update", "tenant:delete"]
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `roleId` | long | 是 | 角色 ID |
| `menuIds` | long[] | 是 | 菜单 ID 列表 |
| `permissionCodes` | string[] | 是 | 权限码列表（冗余，加速校验） |

### 7.5 角色列表

```
GET /role?tenantId=1&pageNum=1&pageSize=10&keyword=
```

### 7.6 全部角色（下拉框用）

```
GET /role/all?tenantId=1
```

返回 `data` = SysRole[]，用于分配角色的下拉选择。

---

## 8. 菜单管理

> **权限**：平台管理员管理全局菜单，商家管理员可自定义租户菜单

### 8.1 新增菜单

```
POST /menu
```

```json
{
  "tenantId": 0,
  "parentId": 0,
  "menuName": "订单列表",
  "menuType": 1,
  "path": "/order/list",
  "component": "order/list/index",
  "icon": "OrderOutlined",
  "sort": 0,
  "permissionCode": "order:list",
  "status": 1,
  "visible": 1
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 否 | 0=平台全局菜单 |
| `parentId` | long | 是 | 父菜单 ID，0=顶级 |
| `menuName` | string | 是 | 菜单名称 |
| `menuType` | int | 是 | 0=目录，1=菜单，2=按钮 |
| `path` | string | 否 | 前端路由路径 |
| `component` | string | 否 | 前端组件路径 |
| `icon` | string | 否 | Ant Design 图标名 |
| `sort` | int | 否 | 排序号 |
| `permissionCode` | string | 否 | 权限标识码（按钮类型必填） |
| `status` | int | 否 | 0=禁用，1=正常 |
| `visible` | int | 否 | 0=隐藏，1=显示 |

### 8.2 编辑菜单

```
PUT /menu
```

请求体同新增，**必须携带 `id`**。

### 8.3 删除菜单

```
DELETE /menu/{id}
```

> 有子菜单时无法删除。

### 8.4 菜单树（管理用）

```
GET /menu/tree?tenantId=0
```

返回完整菜单树（含禁用/隐藏项）。

### 8.5 当前用户菜单（前端侧边栏渲染）

```
GET /menu/user?userId=1&tenantId=0&roleIds=1,2,3
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `userId` | long | 是 | 用户 ID |
| `tenantId` | long | 是 | 租户 ID |
| `roleIds` | string | 是 | 角色 ID，逗号分隔（如 "1,2,3"） |

**返回** = MenuTreeVO[]，仅包含用户有权访问的菜单，自动过滤隐藏菜单，按排序排列。

```json
[
  {
    "id": 1,
    "parentId": 0,
    "menuName": "仪表盘",
    "menuType": 0,
    "path": "/dashboard",
    "component": "dashboard/index",
    "icon": "DashboardOutlined",
    "sort": 0,
    "permissionCode": "",
    "visible": 1,
    "children": []
  }
]
```

### 8.6 前端菜单渲染逻辑

1. 登录成功获取 `roles` 列表
2. 调用 `GET /menu/user` 传入 userId、tenantId、roleIds
3. 根据返回的树形结构渲染侧边栏
4. 目录类型（menuType=0）渲染为 SubMenu
5. 菜单类型（menuType=1）渲染为 MenuItem
6. 将返回的 `permissionCode` 列表存入全局状态，用于按钮显隐控制

---

## 9. 灵感内容管理

> **权限**：商家运营可管理本租户内容，平台管理员可管理全平台内容

### 9.1 发布内容

```
POST /content/add
```

```json
{
  "title": "夏季穿搭推荐",
  "contentText": "<p>这是正文富文本内容...</p>",
  "coverImage": "https://img.example.com/cover.jpg",
  "images": "[\"https://img.example.com/1.jpg\",\"https://img.example.com/2.jpg\"]",
  "goodsId": 10
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `title` | string | 是 | 内容标题 |
| `contentText` | string | 否 | 正文（富文本 HTML） |
| `coverImage` | string | 否 | 封面图 URL |
| `images` | string | 否 | 图片列表（JSON 数组字符串） |
| `goodsId` | long | 否 | 关联商品 ID |

**返回** `data` = 内容 ID（long）。

> 新发布的内容默认状态为**待审核（1）**。

### 9.2 编辑内容

```
PUT /content/update
```

请求体同新增，**必须携带 `id`**。审核被驳回的内容编辑后自动重置为待审核状态。

### 9.3 审核内容

```
PUT /content/audit/{id}?status=2&remark=审核通过
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `status` | int | 是 | 2=审核通过，3=审核驳回 |
| `remark` | string | 否 | 审核备注 |

### 9.4 置顶/状态管理

```
PUT /content/status/{id}?status=4&isTop=1
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `status` | int | 否 | 修改内容状态 |
| `isTop` | int | 否 | 0=取消置顶，1=置顶 |

### 9.5 删除内容

```
DELETE /content/{id}
```

> 软删除（状态变为已下架），自动级联删除点赞、收藏、评论数据。

### 9.6 内容列表

```
GET /content/list?pageNum=1&pageSize=10&tenantId=&status=&keyword=&sortBy=newest
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 否 | 租户筛选 |
| `status` | int | 否 | 状态筛选 |
| `keyword` | string | 否 | 标题搜索 |
| `sortBy` | string | 否 | newest=最新，hottest=最热 |

**请求头**：`X-User-Id: 100`（可选，用于返回当前用户是否已点赞/收藏）

**返回** `data` = PageResult\<ContentVO\>：

```json
{
  "id": 1,
  "title": "夏季穿搭推荐",
  "coverImage": "https://img.example.com/cover.jpg",
  "creatorId": 5,
  "status": 2,
  "isTop": 0,
  "viewCount": 1234,
  "likeCount": 56,
  "collectCount": 23,
  "commentCount": 8,
  "isLiked": false,
  "isCollected": false,
  "createTime": "2026-06-13 12:00:00"
}
```

### 9.7 内容详情

```
GET /content/detail/{id}
```

请求头可携带 `X-User-Id` 获取当前用户的互动状态。自动增加浏览量。

### 9.8 内容互动

| 操作 | 请求 | 说明 |
|------|------|------|
| 点赞/取消 | `POST /content/like/{contentId}` | 幂等操作，自动切换 |
| 收藏/取消 | `POST /content/collect/{contentId}` | 幂等操作，自动切换 |
| 添加评论 | `POST /content/comment` | 见下方 |
| 删除评论 | `DELETE /content/comment/{id}` | 仅评论人可删 |
| 评论列表 | `GET /content/comment/list/{contentId}?pageNum=1&pageSize=10` | 按时间正序 |

**添加评论**请求体：

```json
{
  "contentId": 1,
  "parentId": 0,
  "replyToUserId": null,
  "commentText": "这个推荐太棒了！"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `contentId` | long | 是 | 内容 ID |
| `parentId` | long | 否 | 父评论 ID，0=顶层 |
| `replyToUserId` | long | 否 | 回复目标用户 ID |
| `commentText` | string | 是 | 评论内容（最长 1000） |

---

## 10. 商品管理

> **权限**：商家管理员/运营管理本租户商品

### 10.1 商品分类

**新增分类**：
```
POST /category/add
```
```json
{
  "tenantId": 1,
  "parentId": 0,
  "categoryName": "女装",
  "icon": "https://img.example.com/icon.png",
  "sort": 0
}
```

**分类树**：
```
GET /category/tree?tenantId=1
```
返回 `data` = CategoryTreeVO[]（树形结构）。

**编辑** `PUT /category/update`，**删除** `DELETE /category/{id}`。

### 10.2 新增商品

```
POST /goods/add
```

```json
{
  "tenantId": 1,
  "categoryId": 5,
  "contentId": null,
  "goodsName": "复古印花连衣裙",
  "goodsDesc": "<p>商品详情富文本...</p>",
  "mainImage": "https://img.example.com/main.jpg",
  "images": "[\"https://img.example.com/1.jpg\"]",
  "specList": [
    {
      "specName": "颜色:红色 / 尺寸:M",
      "specValue": "{\"颜色\":\"红色\",\"尺寸\":\"M\"}",
      "price": 199.00,
      "stock": 100,
      "image": "https://img.example.com/red-m.jpg",
      "status": 1
    }
  ]
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 是 | 所属租户 |
| `categoryId` | long | 是 | 商品分类 ID |
| `contentId` | long | 否 | 关联灵感内容 ID |
| `goodsName` | string | 是 | 商品名称 |
| `goodsDesc` | string | 否 | 商品描述（富文本） |
| `mainImage` | string | 否 | 主图 URL |
| `images` | string | 否 | 图片列表（JSON 数组字符串） |
| `specList` | array | 是 | 规格列表 |

**规格项（specList 元素）**：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `specName` | string | 是 | 规格展示名 |
| `specValue` | string | 否 | 规格值 JSON |
| `price` | decimal | 是 | 规格价格 |
| `stock` | int | 是 | 规格库存 |
| `image` | string | 否 | 规格图片 |
| `status` | int | 否 | 0=禁用，1=正常 |

> 系统自动根据 `specList` 计算 `priceMin`、`priceMax`、`totalStock`。

**返回** `data` = 商品 ID（long）。

### 10.3 编辑商品

```
PUT /goods/update
```

请求体同新增，**必须携带 `id`**。`specList` 中的 `id` 用于区分更新/新增规格。

### 10.4 上下架

```
PUT /goods/status/{id}?status=1
```

| `status` | 含义 |
|----------|------|
| 0 | 下架（前台不可见，不可加购下单） |
| 1 | 上架 |

### 10.5 删除商品

```
DELETE /goods/{id}
```

> 逻辑删除（`isDeleted=1`），前台不可见。

### 10.6 商品列表

```
GET /goods/list?pageNum=1&pageSize=10&tenantId=&categoryId=&keyword=&priceMin=&priceMax=&status=&sortBy=
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 否 | 租户筛选 |
| `categoryId` | long | 否 | 分类筛选 |
| `keyword` | string | 否 | 名称搜索 |
| `priceMin` | decimal | 否 | 最低价 |
| `priceMax` | decimal | 否 | 最高价 |
| `status` | int | 否 | 上架状态 |
| `sortBy` | string | 否 | sale_count=销量，price=价格，create_time=最新 |

### 10.7 商品详情

```
GET /goods/detail/{id}
```

返回 GoodsVO（含 `categoryName` + `specList`）。

---

## 11. 订单管理

> **权限**：商家管理员/运营管理本租户订单

### 11.1 订单列表

```
GET /order/list?pageNum=1&pageSize=10&status=&keyword=
```

**请求头**：
| 头名称 | 说明 |
|--------|------|
| `X-User-Id` | 当前用户 ID |
| `X-Tenant-Id` | 租户 ID（0=平台查全量） |

**返回** `data` = PageResult\<OrderVO\>，每条记录结构：

```json
{
  "id": 1000,
  "orderNo": "2026061312000000010001",
  "userId": 100,
  "tenantId": 1,
  "totalAmount": 398.00,
  "payAmount": 398.00,
  "discountAmount": 0.00,
  "status": 1,
  "statusDesc": "已支付",
  "receiverName": "李先生",
  "receiverPhone": "139****0000",
  "receiverAddress": "广东省广州市天河区xx路xx号",
  "payTime": "2026-06-13 12:30:00",
  "createTime": "2026-06-13 12:00:00",
  "items": [
    {
      "id": 1,
      "goodsId": 10,
      "goodsName": "复古印花连衣裙",
      "specDesc": "颜色:红色 / 尺寸:M",
      "mainImage": "https://img.example.com/main.jpg",
      "price": 199.00,
      "quantity": 2,
      "totalPrice": 398.00
    }
  ]
}
```

### 11.2 订单详情

```
GET /order/detail/{id}
```

### 11.3 商家发货

```
POST /order/deliver/{id}
```

> 仅 `status=1`（已支付）的订单可发货，发货后状态变为 `3`（已发货）。

### 11.4 订单状态流转

```
待支付(0) → 已支付(1) → 已发货(3) → 已收货(5)
    ↓                      ↓
已取消(6)              已退款(7)
```

### 11.5 状态切换按钮规则

| 当前状态 | 可用操作 | 角色 |
|----------|---------|------|
| 待支付(0) | - | 等待用户操作 |
| 已支付(1) | 发货 | 商家运营/管理员 |
| 已发货(3) | - | 等待用户确认 |
| 已完成(5) | 查看 | - |
| 已取消(6) | 查看 | - |
| 已退款(7) | 查看 | - |

---

## 12. 售后服务

> **权限**：商家管理员/运营处理本租户售后

### 12.1 售后列表

```
GET /aftersale/list?pageNum=1&pageSize=10&tenantId=1&status=
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `userId` | long | 否 | 用户 ID 筛选 |
| `tenantId` | long | 否 | 租户筛选 |
| `status` | int | 否 | 状态筛选 |

### 12.2 售后详情

```
GET /aftersale/detail/{id}
```

返回 AftersaleVO（含物流信息）：

```json
{
  "id": 1,
  "orderId": 1000,
  "orderNo": "2026061312000000010001",
  "type": 2,
  "typeDesc": "退货退款",
  "reason": "尺码不合适",
  "refundAmount": 199.00,
  "status": 0,
  "statusDesc": "待审核",
  "applyRemark": "商品未拆封",
  "auditRemark": null,
  "logisticsInfo": null,
  "createTime": "2026-06-13 14:00:00"
}
```

### 12.3 审核售后

```
POST /aftersale/audit
```

```json
{
  "id": 1,
  "approve": true,
  "auditRemark": "同意退款"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | long | 是 | 售后单 ID |
| `approve` | boolean | 是 | true=通过，false=驳回 |
| `auditRemark` | string | 否 | 审核备注 |

### 12.4 确认收货（退货退款类型）

```
POST /aftersale/receive?aftersaleId=1
```

> 仅 `status=3`（退货中）的售后单可确认收货，确认后进入退款中(4)状态。

### 12.5 售后状态流转

```
待审核(0) → 审核通过(1) → 退货中(3) → 退款中(4) → 完成(5)
    ↓
审核驳回(2)
```

| 类型 | 流转路径 |
|------|---------|
| 仅退款(1) | 待审核(0) → 审核通过(1) → **自动退款** → 退款中(4) → 完成(5) |
| 退货退款(2) | 待审核(0) → 审核通过(1) → 退货中(3) → **确认收货** → 退款中(4) → 完成(5) |

---

## 13. 状态枚举参考

### 13.1 店铺/租户状态

| Code | 含义 | 前端交互 |
|------|------|---------|
| 0 | 禁用 | 列表显示红色"已禁用"标签；已禁用的租户所有账号禁止登录 |
| 1 | 正常 | 绿色"正常"标签 |

### 13.2 租户审核状态

| Code | 含义 | 前端交互 |
|------|------|---------|
| 0 | 待审核 | 橙色"待审核"标签；显示审核按钮 |
| 1 | 审核通过 | 绿色"已通过"标签 |
| 2 | 审核驳回 | 红色"已驳回"标签 |

### 13.3 内容审核状态

| Code | 含义 | 前端交互 |
|------|------|---------|
| 0 | 草稿 | 灰色标签；仅发布人可见 |
| 1 | 待审核 | 橙色标签；显示审核按钮 |
| 2 | 审核通过 | 绿色标签；前台公开可见 |
| 3 | 审核驳回 | 红色标签；显示驳回原因 tooltip；可重新编辑 |
| 4 | 已下架 | 灰色标签；前台不可见 |

### 13.4 商品状态

| Code | 含义 | 前端交互 |
|------|------|---------|
| 0 | 下架 | "已下架"标签；上架按钮 |
| 1 | 上架 | "在售"标签；下架按钮 |

### 13.5 员工账号状态

| Code | 含义 | 前端交互 |
|------|------|---------|
| 0 | 禁用 | 红色"已禁用"；该账号无法登录 |
| 1 | 正常 | 绿色"正常" |

### 13.6 订单状态

| Code | 含义 | 前端标签色 | 按钮 |
|------|------|-----------|------|
| 0 | 待支付 | 橙色 | 无（等待用户） |
| 1 | 已支付 | 蓝色 | **发货** |
| 2 | 待发货 | 蓝色 | - |
| 3 | 已发货 | 青色 | 无（等待用户确认） |
| 4 | 待收货 | 青色 | - |
| 5 | 已完成 | 绿色 | 无 |
| 6 | 已取消 | 灰色 | 无 |
| 7 | 已退款 | 灰色 | 无 |

### 13.7 售后状态

| Code | 含义 | 前端标签色 | 按钮 |
|------|------|-----------|------|
| 0 | 待审核 | 橙色 | **审核通过** / **审核驳回** |
| 1 | 审核通过 | 蓝色 | 无（等待用户退货） |
| 2 | 审核驳回 | 红色 | 无 |
| 3 | 退货中 | 青色 | **确认收货** |
| 4 | 退款中 | 蓝色 | 无（系统处理中） |
| 5 | 已完成 | 绿色 | 无 |

### 13.8 售后类型

| Code | 含义 | 说明 |
|------|------|------|
| 1 | 仅退款 | 审核通过后自动触发退款 |
| 2 | 退货退款 | 需用户退货、商家确认收货后触发退款 |

### 13.9 支付状态

| Code | 含义 |
|------|------|
| 0 | 待支付 |
| 1 | 支付成功 |
| 2 | 支付失败 |

---

## 14. 按钮权限规则

### 14.1 权限获取

登录后调用 `GET /menu/user` 获取当前用户的菜单树，遍历提取所有 `menuType=2`（按钮类型）的 `permissionCode`，存储为全局权限列表。

### 14.2 按钮显隐控制

```typescript
// 全局权限判断方法
const permissions = usePermissionStore()

function hasPermission(code: string): boolean {
  return permissions.codes.includes(code)
}

// 组件中使用
<Button v-if="hasPermission('tenant:add')">新增租户</Button>
<Button v-if="hasPermission('tenant:delete')">删除</Button>
```

### 14.3 预设权限码清单

| 权限码 | 所属菜单 | 按钮名称 |
|--------|---------|---------|
| `tenant:list` | 租户管理 | 查询 |
| `tenant:add` | 租户管理 | 新增 |
| `tenant:update` | 租户管理 | 编辑 |
| `tenant:delete` | 租户管理 | 删除 |
| `tenant:audit` | 租户管理 | 审核 |
| `user:add` | 用户管理 | 新增 |
| `user:update` | 用户管理 | 编辑 |
| `user:delete` | 用户管理 | 删除 |
| `role:add` | 角色管理 | 新增 |
| `role:update` | 角色管理 | 编辑 |
| `role:delete` | 角色管理 | 删除 |
| `role:permission` | 角色管理 | 分配权限 |
| `menu:add` | 菜单管理 | 新增 |
| `menu:update` | 菜单管理 | 编辑 |
| `menu:delete` | 菜单管理 | 删除 |
| `dept:add` | 部门管理 | 新增 |
| `dept:update` | 部门管理 | 编辑 |
| `dept:delete` | 部门管理 | 删除 |

### 14.4 动态权限码（业务模块）

业务模块（内容、商品、订单、售后）的按钮权限建议通过以下模式扩展：

| 权限码模式 | 示例 | 含义 |
|-----------|------|------|
| `content:audit` | 审核内容 | 审核按钮 |
| `content:top` | 置顶内容 | 置顶按钮 |
| `goods:status` | 上下架商品 | 上下架按钮 |
| `order:deliver` | 发货 | 发货按钮 |
| `order:cancel` | 取消订单 | 取消按钮 |
| `aftersale:audit` | 审核售后 | 审核通过/驳回 |

---

## 15. 测试账号

### 15.1 平台超级管理员

| 属性 | 值 |
|------|-----|
| 用户名 | `admin` |
| 密码 | `admin123`（BCrypt 加密存储） |
| 租户 ID | 0（平台级，可访问全量数据） |
| 角色 | `super_admin` |
| 权限范围 | **全系统所有功能**：租户管理、用户管理、角色权限、菜单管理、全平台内容/商品/订单/售后管理 |

### 15.2 商家管理员

| 属性 | 值 |
|------|-----|
| 用户名 | 需通过平台管理员手动创建 |
| 租户 ID | 对应入驻商家的租户 ID |
| 角色 | `tenant_admin` |
| 权限范围 | 本租户内：部门管理、员工管理、角色分配、菜单自定义、内容/商品/订单/售后全流程管理 |

### 15.3 商家运营人员

| 属性 | 值 |
|------|-----|
| 用户名 | 需通过商家管理员创建 |
| 租户 ID | 对应商家的租户 ID |
| 角色 | `tenant_operator` |
| 权限范围 | 本租户内：内容发布、商品上下架、订单处理、售后处理。**无法**管理员工和配置权限 |

---

## 16. 核心业务流程

### 16.1 内容发布流程

```
1. 商家运营/管理员登录
   ↓
2. POST /menu/user → 获取菜单树（含权限码）
   ↓
3. 进入"内容管理" → 点击"发布内容"
   ↓
4. POST /content/add → 提交内容（status=1 待审核）
   ↓
5. 商家管理员登录 → 内容审核列表
   ↓
6. PUT /content/audit/{id}?status=2 → 审核通过
   ↓
7. 内容在前台公开可见
```

### 16.2 商品上架流程

```
1. 商家管理员登录
   ↓
2. GET /category/tree?tenantId=1 → 获取分类树
   ↓
3. POST /goods/add → 添加商品（status=0 默认下架）
   ↓
4. PUT /goods/status/{id}?status=1 → 上架
   ↓
5. 商品在前台可见、可加购、可下单
```

### 16.3 订单处理流程

```
1. 用户下单 → 订单状态=0（待支付）
   ↓
2. 用户支付 → 订单状态=1（已支付）
   ↓
3. 商家登录 → GET /order/list?status=1 → 查看待发货订单
   ↓
4. POST /order/deliver/{id} → 发货 → 状态=3（已发货）
   ↓
5. 用户确认收货 → 状态=5（已完成）
```

### 16.4 售后审核流程

```
1. 用户申请售后 → 状态=0（待审核）
   ↓
2. 商家登录 → GET /aftersale/list?status=0 → 待审核列表
   ↓
3. GET /aftersale/detail/{id} → 查看详情
   ↓
4a. 同意 → POST /aftersale/audit { "id":1, "approve":true }
     - 仅退款(1) → 自动退款 → 完成
     - 退货退款(2) → 等待用户退货物流
   ↓
4b. 驳回 → POST /aftersale/audit { "id":1, "approve":false, "auditRemark":"原因" }
     - 状态=2（审核驳回），流程终止
```

---

## 17. 特殊注意事项

### 17.1 安全相关

1. **Token 管理**：accessToken 有效期 2 小时，超时后前端自动用 refreshToken 调用 `/auth/refresh` 续期；refreshToken 失效则跳转登录页。
2. **密码传输**：登录接口使用 HTTPS 传输，密码明文在请求体中（后端 BCrypt 加密存储）。
3. **按钮防重**：所有新增、编辑、删除、审核、发货、确认收货等提交类接口，前端必须增加 loading + disabled 防重机制（建议 2 秒内禁止重复点击）。

### 17.2 前端规范

4. **日期格式**：所有接口返回的日期时间为 `yyyy-MM-dd HH:mm:ss` 格式字符串。
5. **JSON 约定**：请求和响应均使用 snake_case 命名（如 `tenant_id`、`create_time`），Jackson 自动转换。
6. **金额单位**：所有金额字段使用 `BigDecimal`，前端展示保留 2 位小数。
7. **空值处理**：`data` 为 null 时，JSON 中该字段会被省略（`@JsonInclude(NON_NULL)`）。

### 17.3 交互体验

8. **列表刷新**：提交操作成功后自动刷新列表（保持当前页码和筛选条件）。
9. **错误提示**：统一从 `message` 字段提取错误信息展示，不要硬编码错误文案。
10. **状态流转**：订单状态 0→1→3→5 单向不可逆；售后状态 0→1/2→3→4→5。前端展示按钮前应验证当前状态是否允许该操作。
11. **文件上传**：本版本文档不包含文件上传接口（图片 URL 由外部存储服务提供，前端直接传 URL 字符串）。

### 17.4 权限注意事项

12. **租户隔离**：所有商家后台接口自动按租户 ID 隔离，商家 A 无法查看或操作商家 B 的任何数据。
13. **超级管理员**：tenantId=0，可查看全平台所有数据，操作不受租户隔离限制。
14. **角色权限**：用户可拥有多个角色，权限取并集。角色被删除后，已绑定用户的权限自动失效。

### 17.5 开发阶段须知

15. **跨域**：网关已配置全局 CORS，前端本地开发无需配置代理。
16. **支付模拟**：订单创建后系统自动模拟支付（2 秒后变为"已支付"），开发阶段无需对接真实支付渠道。
17. **OpenAPI 调试**：访问 `http://localhost:8080/doc.html` 可直接在线调试所有接口，无需 Postman。
18. **超时设置**：前端请求超时建议设为 15 秒（支付回调最长 10 秒 + 余量）。

---

> **文档维护**：本对接文档随 API 变更同步更新，各接口的完整字段说明以 Knife4j 在线文档 (`/doc.html`) 为准。
