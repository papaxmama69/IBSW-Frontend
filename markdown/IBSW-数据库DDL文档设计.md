# 第三部分：数据库DDL文档（MySQL ）

设计规范：一服务一独立数据库，所有表携带租户ID实现隔离；采用MySQL8.0.32标准语法；所有字段标注类型、约束、注释、索引；逻辑外键关联，无物理外键约束；附带初始化基础数据脚本。

## 1. JWT认证服务数据库（ibsw_auth_db）

### 1.1 令牌记录表 sys_token

```Plain
CREATE TABLE `sys_token` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `tenant_id` bigint NOT NULL DEFAULT 0 COMMENT '租户ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `access_token` varchar(500) NOT NULL COMMENT '访问令牌',
  `refresh_token` varchar(500) NOT NULL COMMENT '刷新令牌',
  `expire_time` datetime NOT NULL COMMENT '过期时间',
  `device` varchar(100) DEFAULT '' COMMENT '登录设备',
  `status` tinyint NOT NULL DEFAULT 1 COMMENT '状态：0-失效，1-有效',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  INDEX idx_tenant_user (`tenant_id`,`user_id`),
  INDEX idx_expire_time (`expire_time`),
  INDEX idx_status (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户令牌记录表';
```

## 2. 组织服务数据库（ibsw_organization_db）

### 2.1 租户表 (入驻商家)sys_tenant

1. 每一条租户数据 = **一个独立开店的商家 / 品牌店铺**
2. 所有租户数据隔离：A 商家的商品、订单、灵感内容、员工等信息，B 商家完全看不到
3. 对应电商业务：平台入驻商户、店铺主体

```Plain
CREATE TABLE `sys_tenant` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '租户主键ID',
  `tenant_name` varchar(100) NOT NULL COMMENT '租户名称',
  `tenant_code` varchar(50) NOT NULL COMMENT '租户唯一编码',
  `contact_name` varchar(50) NOT NULL COMMENT '联系人姓名',
  `contact_phone` varchar(20) NOT NULL COMMENT '联系人手机号',
  `status` tinyint NOT NULL DEFAULT 1 COMMENT '状态：0-禁用，1-正常',
  `audit_status` tinyint NOT NULL DEFAULT 0 COMMENT '审核状态：0-待审核，1-审核通过，2-审核驳回',
  `expire_time` datetime DEFAULT NULL COMMENT '租户到期时间',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE INDEX uk_tenant_code (`tenant_code`),
  INDEX idx_status (`status`),
  INDEX idx_audit_status (`audit_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='租户信息表';
```

### 2.2 部门表 sys_dept

部门表，单个商家内部的组织架构，专门服务于入驻商家（租户）内部员工管理：

归属：**只属于某一个租户 / 某一个商家**，跨租户不通用

业务场景：一个大商家入驻后，有多个岗位员工，需要分部门管控

- 运营部：负责发灵感内容、上下架商品
- 客服部：负责售后、咨询回复
- 仓储部：负责发货、库存管理

核心作用：

1. 给商家内部员工做部门归类
2. 支持**部门级数据权限**（客服看不到财务数据，运营看不到售后私密数据）
3. 适配企业型商家的团队协作模式，个人小店可默认一个根部门

```Plain
CREATE TABLE `sys_dept` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '部门主键ID',
  `tenant_id` bigint NOT NULL COMMENT '租户ID',
  `parent_id` bigint NOT NULL DEFAULT 0 COMMENT '父部门ID，0为顶级部门',
  `dept_name` varchar(100) NOT NULL COMMENT '部门名称',
  `sort` int NOT NULL DEFAULT 0 COMMENT '排序序号',
  `status` tinyint NOT NULL DEFAULT 1 COMMENT '状态：0-禁用，1-正常',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  INDEX idx_tenant_parent (`tenant_id`,`parent_id`),
  INDEX idx_status (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='租户部门表';
```

## 3. 用户权限服务数据库（ibsw_user_db）

**核心释义**：区分后台员工表与前台消费者表，彻底解耦。

### 3.1 后台员工用户表 sys_user

```Plain
CREATE TABLE `sys_user` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '后台员工主键ID',
  `tenant_id` bigint NOT NULL DEFAULT 0 COMMENT '所属商家租户ID，平台管理员为0',
  `dept_id` bigint DEFAULT 0 COMMENT '所属店铺部门ID',
  `username` varchar(50) NOT NULL COMMENT '员工登录账号',
  `password` varchar(100) NOT NULL COMMENT '加密密码',
  `nickname` varchar(50) NOT NULL COMMENT '员工昵称',
  `phone` varchar(20) DEFAULT '' COMMENT '员工手机号',
  `email` varchar(100) DEFAULT '' COMMENT '员工邮箱',
  `avatar` varchar(255) DEFAULT '' COMMENT '头像地址',
  `status` tinyint NOT NULL DEFAULT 1 COMMENT '状态：0-禁用，1-正常',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE INDEX uk_username (`username`),
  INDEX idx_tenant_dept (`tenant_id`,`dept_id`),
  INDEX idx_status (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='平台/商家后台员工账号表（非消费者）';
```

### 3.2 前台消费者用户表 ums_member（新增核心表）

```Plain
CREATE TABLE `ums_member` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '前台消费者主键ID',
  `username` varchar(50) DEFAULT '' COMMENT '消费者登录账号',
  `password` varchar(100) DEFAULT '' COMMENT '加密登录密码',
  `nickname` varchar(50) NOT NULL COMMENT '用户昵称',
  `phone` varchar(20) DEFAULT '' COMMENT '手机号',
  `avatar` varchar(255) DEFAULT '' COMMENT '用户头像',
  `gender` tinyint DEFAULT 0 COMMENT '性别：0-未知，1-男，2-女',
  `status` tinyint NOT NULL DEFAULT 1 COMMENT '状态：0-禁用，1-正常',
  `register_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间',
  `last_login_time` datetime DEFAULT NULL COMMENT '最后登录时间',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE INDEX uk_phone (`phone`),
  INDEX idx_status (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='前台购物消费者用户表';
```

### 3.3 角色表 sys_role、用户角色关联、权限关联表

```Plain
CREATE TABLE `sys_role` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '角色ID',
  `tenant_id` bigint NOT NULL DEFAULT 0 COMMENT '所属租户ID，0为平台全局角色',
  `role_name` varchar(50) NOT NULL COMMENT '角色名称',
  `role_code` varchar(50) NOT NULL COMMENT '角色唯一标识',
  `sort` int NOT NULL DEFAULT 0 COMMENT '排序',
  `status` tinyint NOT NULL DEFAULT 1 COMMENT '状态：0-禁用，1-正常',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE INDEX uk_role_code (`role_code`),
  INDEX idx_tenant (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='后台员工角色表';
CREATE TABLE `sys_user_role` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` bigint NOT NULL COMMENT '后台员工ID',
  `role_id` bigint NOT NULL COMMENT '角色ID',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE INDEX uk_user_role (`user_id`,`role_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='员工角色关联表';
CREATE TABLE `sys_role_permission` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `role_id` bigint NOT NULL COMMENT '角色ID',
  `menu_id` bigint NOT NULL COMMENT '菜单权限ID
```