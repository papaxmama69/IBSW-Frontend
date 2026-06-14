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
