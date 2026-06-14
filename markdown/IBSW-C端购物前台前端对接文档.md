# IBSW 灵感型购物网站 — C端购物前台前端对接文档

> **面向对象**：普通消费者（注册用户）、网站游客  
> **版本**：v1.0.0  
> **更新日期**：2026-06-13

---

## 目录

1. [环境地址](#1-环境地址)
2. [全局规范](#2-全局规范)
3. [注册登录](#3-注册登录)
4. [灵感内容浏览](#4-灵感内容浏览)
5. [商品浏览](#5-商品浏览)
6. [购物车](#6-购物车)
7. [订单](#7-订单)
8. [支付](#8-支付)
9. [售后](#9-售后)
10. [个人中心](#10-个人中心)
11. [游客白名单接口](#11-游客白名单接口)
12. [状态枚举参考](#12-状态枚举参考)
13. [测试账号](#13-测试账号)
14. [核心业务流程](#14-核心业务流程)
15. [特殊注意事项](#15-特殊注意事项)

---

## 1. 环境地址

| 环境 | 网关地址 | OpenAPI文档 |
|------|---------|-------------|
| 本地开发 | `http://localhost:8080` | `http://localhost:8080/doc.html` |
| Swagger UI | - | `http://localhost:8080/swagger-ui.html` |

> **提示**：所有请求统一走网关 `localhost:8080`，前端无需关心后端微服务端口。网关已处理跨域，前端本地开发无需配置代理。

---

## 2. 全局规范

### 2.1 请求基准

| 项目 | 规范 |
|------|------|
| 统一网关 | `http://localhost:8080` |
| 请求方式 | 查询类用 GET，新增/编辑/提交类统一用 POST |
| Content-Type | `application/json`（GET 请求无需） |
| 认证方式 | 请求头 `Authorization: Bearer <token>` |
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
| `code` | int | 200=成功，非200=失败 |
| `message` | string | 提示信息 |
| `data` | any | 业务数据，无数据时为 `null`（该字段省略） |
| `timestamp` | long | 响应时间戳 |

### 2.3 统一分页格式

**请求参数**（GET Query）：

| 参数 | 类型 | 必填 | 默认 | 说明 |
|------|------|------|------|------|
| `pageNum` | int | 否 | 1 | 页码，最小1 |
| `pageSize` | int | 否 | 10 | 每页条数，最大100 |

**响应 data**：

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
| `records` | array | 当前页数据 |
| `total` | long | 总数 |
| `pages` | int | 总页数 |
| `current` | int | 当前页码 |
| `size` | int | 每页条数 |

### 2.4 全局错误码（C端常用）

| Code | 说明 | 前端处理 |
|------|------|---------|
| 200 | 成功 | - |
| 400 | 参数错误 | `message` 直接展示 |
| 401 | 未登录/令牌过期 | **跳转登录页** |
| 403 | 无权限 | 提示"权限不足" |
| 500 | 服务器内部错误 | "系统繁忙，稍后再试" |
| 1001 | 账号或密码错误 | 登录框下方红色提示 |
| 1002 | 账号已被禁用 | 提示联系客服 |
| 3201 | 手机号已注册 | 注册表单手机号字段红色提示 |
| 6002 | 商品已下架 | 提示"商品已下架" |
| 6003 | 库存不足 | 提示"库存不足" |
| 8002 | 订单状态不允许操作 | 提示具体原因 |
| 8003 | 订单无法取消 | 提示原因 |

---

## 3. 注册登录

### 3.1 会员注册

```
POST /ums/member/register
```

> **游客可访问**

```json
{
  "username": "user001",
  "password": "123456",
  "nickname": "小明",
  "phone": "13800138000"
}
```

| 字段 | 类型 | 必填 | 校验规则 |
|------|------|------|---------|
| `username` | string | 是 | 3-64 个字符 |
| `password` | string | 是 | 6-128 个字符 |
| `nickname` | string | 否 | 用户昵称 |
| `phone` | string | 是 | 手机号，正则 `^1[3-9]\d{9}$` |

**错误处理**：手机号已注册返回 `code=3201`，前端在手机号字段下方提示"该手机号已注册，请直接登录"。

### 3.2 登录

```
POST /auth/login
```

> **游客可访问**

```json
{
  "username": "user001",
  "password": "123456",
  "device": "h5"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `username` | string | 是 | 用户名/手机号均可 |
| `password` | string | 是 | 密码 |
| `device` | string | 否 | 设备标识，"h5"、"ios"、"android"、"web" |

**响应 data**：

```json
{
  "accessToken": "eyJhbGciOi...",
  "refreshToken": "eyJhbGciOi...",
  "userId": 100,
  "username": "user001",
  "nickname": "小明",
  "tenantId": 0,
  "roles": [],
  "expiresIn": 7200
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `accessToken` | string | 访问令牌，**2小时有效** |
| `refreshToken` | string | 刷新令牌，**7天有效** |
| `userId` | long | 用户唯一ID（后续接口需要） |
| `nickname` | string | 昵称 |
| `roles` | string[] | C端用户为空数组 |
| `expiresIn` | long | 令牌有效秒数（7200） |

### 3.3 刷新令牌

```
POST /auth/refresh
```

> **游客可访问**

```json
{
  "refreshToken": "eyJhbGciOi..."
}
```

返回格式同登录。前端应在 accessToken 过期前 5 分钟自动调用此接口续期。

### 3.4 注销

```
POST /auth/logout
```

请求头携带 `Authorization: Bearer <accessToken>`。

### 3.5 前端 Token 管理建议

```typescript
// 存储
localStorage.setItem('accessToken', result.accessToken)
localStorage.setItem('refreshToken', result.refreshToken)
localStorage.setItem('userId', result.userId)
localStorage.setItem('nickname', result.nickname)

// 请求拦截器
request.interceptors.request.use(config => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
    config.headers['X-User-Id'] = localStorage.getItem('userId')
  }
  return config
})

// 响应拦截器：401自动刷新或跳转登录
request.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem('refreshToken')
      if (refreshToken) {
        try {
          const { data } = await authApi.refresh(refreshToken)
          localStorage.setItem('accessToken', data.accessToken)
          error.config.headers.Authorization = `Bearer ${data.accessToken}`
          return request(error.config) // 重试原请求
        } catch {
          clearAuthData()
          router.push('/login')
        }
      } else {
        clearAuthData()
        router.push('/login')
      }
    }
    return Promise.reject(error)
  }
)
```

---

## 4. 灵感内容浏览

### 4.1 内容列表（首页 Feed 流）

```
GET /content/list?pageNum=1&pageSize=10&tenantId=&status=2&keyword=&sortBy=newest
```

> **游客可访问**（仅返回审核通过的内容）

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `pageNum` | int | 否 | 页码 |
| `pageSize` | int | 否 | 条数 |
| `tenantId` | long | 否 | 按店铺筛选（不传=全平台） |
| `status` | int | 否 | C端固定传 `2`（审核通过），不传则返回当前用户所有权限内的 |
| `keyword` | string | 否 | 标题搜索 |
| `sortBy` | string | 否 | `newest`=最新，`hottest`=最热（推荐） |

**请求头**（可选）：
| 头名称 | 说明 |
|--------|------|
| `X-User-Id` | 已登录用户传，用于返回点赞/收藏状态 |

**响应 data** = PageResult\<ContentVO\>：

```json
{
  "records": [
    {
      "id": 1,
      "tenantId": 1,
      "title": "夏季穿搭推荐 | 这5件单品闭眼入",
      "coverImage": "https://img.example.com/cover.jpg",
      "creatorName": "时尚博主小A",
      "viewCount": 12340,
      "likeCount": 567,
      "collectCount": 234,
      "commentCount": 89,
      "isLiked": false,
      "isCollected": true,
      "createTime": "2026-06-13 12:00:00"
    }
  ],
  "total": 150,
  "pages": 15,
  "current": 1,
  "size": 10
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | long | 内容 ID |
| `title` | string | 标题 |
| `coverImage` | string | 封面图 |
| `creatorName` | string | 创作者昵称 |
| `viewCount` | int | 浏览量 |
| `likeCount` | int | 点赞数 |
| `collectCount` | int | 收藏数 |
| `commentCount` | int | 评论数 |
| `isLiked` | boolean | **当前用户**是否已点赞（需传 X-User-Id） |
| `isCollected` | boolean | **当前用户**是否已收藏 |

### 4.2 内容详情

```
GET /content/detail/{id}
```

> **游客可访问**

**请求头**：`X-User-Id`（可选）

**响应 data** = ContentVO（含完整 `contentText` 富文本正文 + `images` 图片列表 + `goodsId` 关联商品ID）。自动增加浏览量。

### 4.3 点赞/取消点赞

```
POST /content/like/{contentId}
```

> **需登录**

**请求头**：`X-User-Id`

**幂等设计**：同一个用户对同一个内容，首次调用=点赞，再次调用=取消点赞。

### 4.4 收藏/取消收藏

```
POST /content/collect/{contentId}
```

> **需登录**

**请求头**：`X-User-Id`

**幂等设计**：同点赞逻辑，自动切换收藏/取消收藏。

### 4.5 评论

**发表评论**：
```
POST /content/comment
```
> **需登录**，**请求头** `X-User-Id`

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
| `parentId` | long | 否 | 父评论 ID，0=直接评论，非0=回复某评论 |
| `replyToUserId` | long | 否 | 被回复的用户 ID |
| `commentText` | string | 是 | 评论内容（最长 1000 字符） |

**删除评论**：
```
DELETE /content/comment/{id}
```
> **需登录**，仅评论发布人可删除。

**评论列表**：
```
GET /content/comment/list/{contentId}?pageNum=1&pageSize=10
```
> **游客可访问**。按时间正序排列（早期评论在前，支持嵌套展示）。

### 4.6 我的点赞/收藏列表

```
GET /content/list?status=2&sortBy=newest
```
加上 `X-User-Id` 请求头后，可通过 `isLiked`/`isCollected` 字段在前端本地过滤。

---

## 5. 商品浏览

### 5.1 商品列表

```
GET /goods/list?pageNum=1&pageSize=10&tenantId=&categoryId=&keyword=&priceMin=&priceMax=&sortBy=sale_count
```

> **游客可访问**（仅展示已上架、未删除的商品）

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `tenantId` | long | 否 | 按店铺筛选 |
| `categoryId` | long | 否 | 按分类筛选 |
| `keyword` | string | 否 | 商品名称搜索 |
| `priceMin` | decimal | 否 | 最低价格筛选 |
| `priceMax` | decimal | 否 | 最高价格筛选 |
| `sortBy` | string | 否 | `sale_count`=销量，`price`=价格，`create_time`=最新 |

**响应 data** = PageResult\<GoodsVO\>：

```json
{
  "records": [
    {
      "id": 10,
      "goodsName": "复古印花连衣裙",
      "mainImage": "https://img.example.com/main.jpg",
      "priceMin": 199.00,
      "priceMax": 259.00,
      "totalStock": 350,
      "saleCount": 1234,
      "categoryName": "女装",
      "tenantId": 1,
      "createTime": "2026-06-13 12:00:00"
    }
  ],
  "total": 200,
  "pages": 20,
  "current": 1,
  "size": 10
}
```

### 5.2 商品详情

```
GET /goods/detail/{id}
```

> **游客可访问**

**响应 data** = GoodsVO，含完整字段：

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | long | 商品 ID |
| `goodsName` | string | 商品名称 |
| `goodsDesc` | string | 商品描述（富文本HTML） |
| `mainImage` | string | 主图 URL |
| `images` | string | 图片列表 JSON 数组 |
| `priceMin` | decimal | 最低规格价 |
| `priceMax` | decimal | 最高规格价 |
| `categoryName` | string | 所属分类名称 |
| `totalStock` | int | 总库存 |
| `saleCount` | int | 销量 |
| `specList` | array | 规格列表（见下方） |

**specList 元素**：

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | long | 规格 ID（**加购时需要**） |
| `specName` | string | 规格展示名（"颜色:红色 / 尺寸:M"） |
| `specValue` | string | 规格值 JSON |
| `price` | decimal | **该规格价格** |
| `stock` | int | **该规格库存** |
| `image` | string | 规格图片 |

> **前端交互**：用户选择规格时，从 `specList` 中匹配对应项的 `price` 和 `stock` 实时展示。库存为 0 的规格置灰不可选。

### 5.3 商品分类树

```
GET /category/tree?tenantId=1
```

> **游客可访问**

返回树形分类，用于分类导航栏渲染。

---

## 6. 购物车

> **全部需登录**，请求头 `X-User-Id`

### 6.1 加入购物车

```
POST /cart/add
```

```json
{
  "goodsId": 10,
  "specId": 25,
  "quantity": 1
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `goodsId` | long | 是 | 商品 ID |
| `specId` | long | 是 | **规格 ID**（从商品详情 specList 获取） |
| `quantity` | int | 否 | 数量，默认 1，最小 1 |

**后端自动校验**：商品是否上架、规格库存是否充足。检验不通过返回错误码 6002/6003。

**幂等设计**：同一用户+同一商品+同一规格重复添加时，自动**合并数量**而非新增一行。

### 6.2 购物车列表

```
GET /cart/list
```

**响应 data** = CartVO[]（数组，非分页）：

```json
[
  {
    "id": 1,
    "goodsId": 10,
    "specId": 25,
    "goodsName": "复古印花连衣裙",
    "specDesc": "颜色:红色 / 尺寸:M",
    "mainImage": "https://img.example.com/main.jpg",
    "price": 199.00,
    "quantity": 2,
    "selected": 1,
    "tenantId": 1,
    "isValid": true,
    "invalidReason": null
  }
]
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `isValid` | boolean | 商品是否仍有效（上架+有库存） |
| `invalidReason` | string | 无效原因，如"商品已下架"、"库存不足" |
| `selected` | int | 1=已选中，0=未选中（用于结算） |

> **前端交互**：`isValid=false` 的商品置灰，不可选中不可结算，展示 `invalidReason`。

### 6.3 修改数量/规格

```
PUT /cart/update
```

```json
{
  "id": 1,
  "quantity": 3,
  "specId": 26
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | long | 是 | 购物车条目 ID |
| `quantity` | int | 否 | 新数量 |
| `specId` | long | 否 | 切换的规格 ID |

### 6.4 选中/取消选中

```
PUT /cart/select?selected=1
```

请求体：`[1, 2, 3]`（购物车条目 ID 数组）

`selected`：1=选中，0=取消选中

### 6.5 删除

```
DELETE /cart/delete
```

请求体：`[1, 2, 3]`（ID 数组，支持批量删除）

### 6.6 清空购物车

```
DELETE /cart/clear
```

### 6.7 结算（去下单）

```
GET /cart/settle
```

> **调用时机**：用户点击"去结算"按钮时，获取最终结算数据。

**响应 data** = CartSettleVO[]（按租户/店铺分组）：

```json
[
  {
    "tenantId": 1,
    "items": [
      {
        "id": 1,
        "goodsName": "复古印花连衣裙",
        "specDesc": "颜色:红色 / 尺寸:M",
        "price": 199.00,
        "quantity": 2,
        "mainImage": "https://img.example.com/main.jpg"
      }
    ],
    "totalAmount": 398.00
  }
]
```

> **注意**：结算接口会实时校验商品价格和库存，与购物车列表数据可能有差异。前端应以结算返回的价格为准。

---

## 7. 订单

> **全部需登录**

### 7.1 创建订单

```
POST /order/create
```

> **建议加上按钮防重**（2 秒内禁止重复点击）

**请求头**：`X-User-Id`

```json
{
  "items": [
    {
      "goodsId": 10,
      "specId": 25,
      "quantity": 2
    }
  ],
  "receiverName": "李先生",
  "receiverPhone": "13900001111",
  "receiverAddress": "广东省广州市天河区xx路xx号",
  "remark": "请发顺丰"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `items` | array | 是 | 购买商品列表 |
| `items[].goodsId` | long | 是 | 商品 ID |
| `items[].specId` | long | 是 | 规格 ID |
| `items[].quantity` | int | 是 | 购买数量 |
| `receiverName` | string | 是 | 收货人 |
| `receiverPhone` | string | 是 | 收货电话 |
| `receiverAddress` | string | 是 | 收货地址 |
| `remark` | string | 否 | 订单备注 |

**后端处理**：
1. 实时校验商品状态和库存
2. 锁定库存（防止超卖）
3. 生成唯一订单号
4. 保存订单快照（商品价格/图片）
5. 清空购物车中已下单的商品

**响应 data** = OrderVO（包含 `orderNo`、`totalAmount`、`payAmount`、`status=0` 待支付）。

### 7.2 我的订单列表

```
GET /order/list?pageNum=1&pageSize=10&status=0&keyword=
```

**请求头**：`X-User-Id`

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `status` | int | 否 | 状态筛选，不传=全部 |
| `keyword` | string | 否 | 订单号搜索 |

**响应 data** = PageResult\<OrderVO\>：

```json
{
  "id": 1000,
  "orderNo": "2026061312000000010001",
  "totalAmount": 398.00,
  "payAmount": 398.00,
  "discountAmount": 0.00,
  "status": 0,
  "statusDesc": "待支付",
  "receiverName": "李先生",
  "receiverPhone": "139****0000",
  "receiverAddress": "广东省广州市天河区xx路xx号",
  "payTime": null,
  "deliverTime": null,
  "expireTime": "2026-06-13 12:30:00",
  "createTime": "2026-06-13 12:00:00",
  "items": [
    {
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

### 7.3 订单详情

```
GET /order/detail/{id}
```

### 7.4 取消订单

```
POST /order/cancel/{id}
```

> 仅 `status=0`（待支付）可取消。取消后释放库存。**需登录**，仅订单所属用户可操作。

### 7.5 确认收货

```
POST /order/confirm/{id}
```

> 仅 `status=3`（已发货）可确认。确认后订单完成。

### 7.6 订单状态流转（C端视角）

```
下单 → 待支付(0) → 已支付(1) → 已发货(3) → 确认收货 → 已完成(5)
                    ↓
                已取消(6)（仅待支付状态可取消）
                    
已收货后 → 申请售后 → 已退款(7)
```

### 7.7 订单按钮规则

| 当前状态 | 可用操作 | 说明 |
|----------|---------|------|
| 待支付(0) | **去支付**、**取消订单** | 超时 30 分钟自动取消 |
| 已支付(1) | - | 等待商家发货 |
| 已发货(3) | **确认收货** | 用户点击确认 |
| 已完成(5) | **申请售后** | 跳转售后页面 |
| 已取消(6) | - | 仅查看 |
| 已退款(7) | - | 仅查看 |

---

## 8. 支付

> **全部需登录**

### 8.1 发起支付

```
POST /pay/create
```

```json
{
  "orderId": 1000,
  "orderNo": "2026061312000000010001",
  "payAmount": 398.00,
  "payMethod": "WECHAT",
  "userId": 100,
  "tenantId": 1
}
```

**响应 data**：

```json
{
  "payId": 1,
  "orderNo": "2026061312000000010001",
  "payUrl": "/mock-pay?orderId=1000&amount=398.00",
  "payStatus": 0,
  "payAmount": 398.00,
  "tradeNo": null
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `payId` | long | 支付流水 ID |
| `payUrl` | string | 开发环境为模拟支付链接；生产环境为第三方支付链接/二维码数据 |
| `payStatus` | int | 0=待支付，1=成功，2=失败 |

### 8.2 开发环境支付

开发环境下，调用 `/pay/create` 后系统会**自动模拟支付成功**（约 2 秒后），订单状态自动变为"已支付"。前端调用后等待 2-3 秒刷新订单状态即可。

### 8.3 生产环境支付流程

```
1. POST /pay/create → 获取支付 URL / 二维码
   ↓
2. 前端拉起支付（微信/支付宝）
   ↓
3. 第三方回调 POST /pay/callback → 后端更新订单状态
   ↓
4. 前端轮询 GET /order/detail/{id} → 检查 status 是否变为 1
```

### 8.4 支付流水查询

```
GET /pay/log/list?userId=100&pageNum=1&pageSize=10
```

---

## 9. 售后

> **全部需登录**

### 9.1 申请售后

```
POST /aftersale/apply?userId=100&tenantId=1
```

```json
{
  "orderId": 1000,
  "orderNo": "2026061312000000010001",
  "orderItemId": 1,
  "type": 2,
  "reason": "尺码不合适，需要换小一号",
  "refundAmount": 199.00,
  "applyRemark": "吊牌未拆，包装完好"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `orderId` | long | 是 | 订单 ID |
| `orderNo` | string | 是 | 订单号 |
| `orderItemId` | long | 否 | 订单明细ID（部分退款时指定） |
| `type` | int | 是 | **1=仅退款**，**2=退货退款** |
| `reason` | string | 是 | 申请原因 |
| `refundAmount` | decimal | 是 | 退款金额（≤ 订单实付金额） |
| `applyRemark` | string | 否 | 补充说明 |

**限制**：仅 `status=1`（已支付）及之后的订单可发起售后。

### 9.2 我的售后列表

```
GET /aftersale/list?userId=100&pageNum=1&pageSize=10&status=
```

### 9.3 售后详情

```
GET /aftersale/detail/{id}
```

响应含 `logisticsInfo` 物流信息（退货退款类型时）。

### 9.4 提交退货物流

```
POST /aftersale/logistics
```

> 仅 `status=1`（审核通过）且 `type=2`（退货退款）时可操作

```json
{
  "aftersaleId": 1,
  "logisticsCompany": "顺丰速运",
  "logisticsNo": "SF1234567890",
  "senderName": "李先生",
  "senderPhone": "13900001111"
}
```

### 9.5 售后状态流转（C端视角）

```
用户申请 → 待审核(0) → 审核通过(1) → [退货中(3)] → 退款中(4) → 完成(5)
                ↓
            审核驳回(2)
```

| 类型 | 流程 | 用户操作 |
|------|------|---------|
| 仅退款(1) | 0→1→(自动)→4→5 | 仅提交申请，等待退款 |
| 退货退款(2) | 0→1→3→4→5 | 提交申请 → 审核通过后**填写退货物流** → 等商家收货退款 |

### 9.6 售后按钮规则

| 当前状态 | 可用操作 | 说明 |
|----------|---------|------|
| 待审核(0) | - | 等待商家处理 |
| 审核通过(1) | **填写物流**（仅退货退款类型） | 寄回商品 |
| 退货中(3) | - | 等待商家收货 |
| 退款中(4) | - | 等待系统退款 |
| 完成(5) | - | 仅查看 |
| 审核驳回(2) | - | 查看驳回原因 |

---

## 10. 个人中心

> **全部需登录**

### 10.1 查看个人信息

```
GET /ums/member/{id}
```

`{id}` 为用户 ID（登录时返回的 `userId`）。

**响应 data**：

```json
{
  "id": 100,
  "username": "user001",
  "nickname": "小明",
  "phone": "138****8000",
  "avatar": "https://img.example.com/avatar.jpg",
  "gender": 0,
  "status": 1,
  "registerTime": "2026-06-01 12:00:00",
  "lastLoginTime": "2026-06-13 10:00:00"
}
```

### 10.2 修改个人信息

```
PUT /ums/member/update
```

```json
{
  "id": 100,
  "nickname": "小明爱购物",
  "avatar": "https://img.example.com/avatar2.jpg",
  "gender": 1
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | long | 是 | 用户 ID |
| `nickname` | string | 否 | 新昵称 |
| `avatar` | string | 否 | 头像 URL |
| `gender` | int | 否 | 0=未知，1=男，2=女 |

---

## 11. 游客白名单接口

以下接口**无需登录**即可访问，网关自动放行：

| 接口 | 方法 | 说明 |
|------|------|------|
| `/auth/login` | POST | 登录 |
| `/auth/refresh` | POST | 刷新令牌 |
| `/ums/member/register` | POST | 注册 |
| `/content/list` | GET | 内容列表 |
| `/content/detail/{id}` | GET | 内容详情 |
| `/content/comment/list/{contentId}` | GET | 评论列表 |
| `/goods/list` | GET | 商品列表 |
| `/goods/detail/{id}` | GET | 商品详情 |
| `/category/tree` | GET | 商品分类树 |

> 其他所有接口（购物车、订单、支付、售后、个人中心、点赞收藏评论等）均需登录后携带有效 token 访问。

---

## 12. 状态枚举参考

### 12.1 商品状态

| Code | 含义 | 前端交互 |
|------|------|---------|
| 0 | 下架 | 用户不可见 |
| 1 | 上架 | 正常展示，可加购 |

### 12.2 订单全状态

| Code | 含义 | 标签色 | 用户可操作 |
|------|------|--------|-----------|
| 0 | 待支付 | 橙色 | 去支付 / 取消订单 |
| 1 | 已支付 | 蓝色 | - |
| 2 | 待发货 | 蓝色 | - |
| 3 | 已发货 | 青色 | 确认收货 |
| 4 | 待收货 | 青色 | - |
| 5 | 已完成 | 绿色 | 申请售后 |
| 6 | 已取消 | 灰色 | 仅查看 |
| 7 | 已退款 | 灰色 | 仅查看 |

### 12.3 售后全状态

| Code | 含义 | 标签色 | 用户可操作 |
|------|------|--------|-----------|
| 0 | 待审核 | 橙色 | 等待商家 |
| 1 | 审核通过 | 蓝色 | 填写退货物流（仅退货退款） |
| 2 | 审核驳回 | 红色 | 查看驳回原因 |
| 3 | 退货中 | 青色 | 等待商家收货 |
| 4 | 退款中 | 蓝色 | 等待到账 |
| 5 | 已完成 | 绿色 | 仅查看 |

### 12.4 售后类型

| Code | 含义 | 说明 |
|------|------|------|
| 1 | 仅退款 | 审核通过后自动退款，无需退货 |
| 2 | 退货退款 | 需用户寄回商品后商家确认退款 |

### 12.5 支付状态

| Code | 含义 | 前端交互 |
|------|------|---------|
| 0 | 待支付 | 显示支付中 loading |
| 1 | 支付成功 | 跳转订单详情 |
| 2 | 支付失败 | 提示重试 |

### 12.6 内容审核状态

| Code | 含义 |
|------|------|
| 2 | 审核通过（前台仅可见此状态的内容） |

---

## 13. 测试账号

| 属性 | 值 |
|------|-----|
| 用户名/手机号 | `user001` / `13800138000` |
| 密码 | `123456` |
| 角色 | 普通消费者（roles 为空数组） |
| 权限范围 | 浏览内容/商品、加购、下单、支付、查看个人订单、申请售后 |

**使用场景**：

| 场景 | 操作路径 |
|------|---------|
| 首次使用 | 注册 → 登录 → 浏览 → 加购 |
| 购物流程 | 登录 → 浏览商品 → 加入购物车 → 结算 → 下单 → 支付 |
| 订单管理 | 我的订单 → 查看详情 → 确认收货 |
| 售后维权 | 我的订单 → 已完成 → 申请售后 → 填写退货物流 |

---

## 14. 核心业务流程

### 14.1 完整购物流程（浏览→下单→支付→收货）

```
1. 游客进入首页
   GET /content/list?sortBy=hottest          → 灵感Feed流
   GET /goods/list?sortBy=sale_count         → 热门商品
   ↓
2. 点击内容/商品详情
   GET /content/detail/{id}                  → 内容详情（含关联商品链接）
   GET /goods/detail/{id}                    → 商品详情（含规格选择）
   ↓
3. 游客点击"加入购物车" → 未登录 → 跳转登录页
   POST /auth/login                          → 获取 token
   ↓
4. 加入购物车
   POST /cart/add  { goodsId, specId, quantity }
   ↓
5. 进入购物车页面
   GET /cart/list                            → 查看购物车（含商品有效性校验）
   ↓
6. 选中商品 → 点击"去结算"
   PUT /cart/select?selected=1              → 选中商品
   GET /cart/settle                          → 结算页数据（按店铺分组+总价）
   ↓
7. 填写收货地址 → 提交订单
   POST /order/create  { items, receiverName, receiverPhone, receiverAddress }
   ↓
8. 去支付
   POST /pay/create  { orderId, orderNo, payAmount }
   开发环境：等待 2-3 秒自动完成支付
   生产环境：拉起第三方支付
   ↓
9. 支付成功 → 订单 status=1（已支付）
   GET /order/detail/{id}                   → 查看订单详情
   ↓
10. 等待商家发货 → status 变为 3（已发货）
    ↓
11. 收到商品 → 确认收货
    POST /order/confirm/{id}                 → 订单完成 status=5
```

### 14.2 售后流程

```
1. 在"我的订单"中找到已完成订单
   ↓
2. 点击"申请售后"
   POST /aftersale/apply  { orderId, type, reason, refundAmount }
   ↓
3. 等待商家审核
   ↓
4a. 仅退款：审核通过 → 自动退款 → 完成
4b. 退货退款：审核通过 → 填写物流 → 商家收货 → 退款 → 完成
   POST /aftersale/logistics  { aftersaleId, logisticsCompany, logisticsNo }
```

### 14.3 内容互动流程

```
1. 浏览内容列表
   GET /content/list（游客可见）
   ↓
2. 点击内容 → 详情页
   GET /content/detail/{id}（自动+1浏览量）
   ↓
3. 点赞 / 收藏
   POST /content/like/{contentId}（需登录，幂等切换）
   POST /content/collect/{contentId}
   ↓
4. 查看评论 / 发表评论
   GET /content/comment/list/{contentId}
   POST /content/comment { contentId, parentId, commentText }
```

---

## 15. 特殊注意事项

### 15.1 安全与认证

1. **Token 自动续期**：accessToken 有效期 2 小时。前端应在每次请求前检查 token 是否临近过期（剩余 < 5 分钟），自动调用 `/auth/refresh` 续期。
2. **401 处理**：响应拦截器捕获 401，先尝试 refreshToken 续期，失败则清除本地存储并跳转登录页。**注意**：此时应保留用户当前浏览的 URL，登录成功后跳回。
3. **Token 存储**：H5/Web 端使用 `localStorage`；App 端使用安全存储（Keychain/Keystore）。

### 15.2 按钮防重

4. **提交类接口必须防重**：以下接口前端必须增加 loading + disabled 防重，建议 2 秒内禁止重复点击：
   - `POST /order/create`（下单）
   - `POST /pay/create`（支付）
   - `POST /aftersale/apply`（售后申请）
   - `POST /cart/add`（加购）

```typescript
const [submitting, setSubmitting] = useState(false)

async function handleSubmit() {
  if (submitting) return
  setSubmitting(true)
  try {
    await api.createOrder(data)
  } finally {
    setTimeout(() => setSubmitting(false), 2000)
  }
}
```

### 15.3 数据格式

5. **日期时间**：所有接口返回格式为 `yyyy-MM-dd HH:mm:ss`（字符串）。
6. **金额单位**：所有价格字段为 `BigDecimal`（如 `199.00`），前端展示保留 2 位小数，即 `¥199.00`。
7. **JSON 命名**：约定使用 `snake_case`（如 `order_no`、`create_time`），Jackson 自动转换，前端可直接使用。
8. **空值字段**：`data` 为 null 时 JSON 中该字段省略（`@JsonInclude(NON_NULL)`），前端判空使用 `if (response.data)` 而非 `if (response.data !== null)`。

### 15.4 交互体验

9. **图片懒加载**：内容列表和商品列表的封面图/主图应使用懒加载（`loading="lazy"` 或 Intersection Observer）。
10. **列表滚动加载**：Feed 流建议使用 `pageNum` 递增方式实现无限滚动，每次请求追加 `records` 到已有列表。
11. **购物车实时校验**：购物车列表返回的 `isValid` 字段标识商品是否仍可购买，前端应对失效商品置灰并展示 `invalidReason`。
12. **订单倒计时**：待支付订单的 `expireTime` 字段为支付超时时间，前端应展示倒计时组件（30 分钟），超时提示"订单已自动取消"。
13. **错误提示**：统一从响应 `message` 字段提取错误信息展示，不要在前端硬编码错误文案。
14. **支付模拟**：开发环境下系统自动模拟支付完成（~2秒），前端调用 `/pay/create` 后等待 2-3 秒轮询订单状态即可。

### 15.5 图片与富文本

15. **图片处理**：后端返回的是完整图片 URL 字符串，前端直接使用。列表页建议使用缩略图参数（如 `?x-oss-process=image/resize,m_fill,w_400` 等 OSS 参数），详情页使用原图。
16. **富文本渲染**：`contentText`（内容正文）和 `goodsDesc`（商品描述）为 HTML 字符串，前端使用 `v-html` / `dangerouslySetInnerHTML` 渲染，**必须做 XSS 过滤**。

### 15.6 页面状态

17. **加载态**：内容/商品列表首次加载显示骨架屏（Skeleton）。
18. **空状态**：列表无数据时展示 Empty 组件 + 文案（"暂无内容，去看看别的吧~"）。
19. **网络异常**：请求超时或网络断开时展示"网络开小差了，点击重试"，并绑定重新请求的点击事件。
20. **未登录引导**：游客浏览时，加购/点赞/收藏按钮点击弹出登录弹窗或跳转登录页，登录成功后回到当前页面。

---

> **文档维护**：本对接文档随 API 变更同步更新。完整字段说明以 Knife4j 在线文档 (`http://localhost:8080/doc.html`) 为准。
