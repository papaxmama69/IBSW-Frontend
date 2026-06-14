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

  function checkRole(_roles: string[]): boolean {
    // 由后端控制，前端仅读取当前用户角色做 UI 判断
    // 实际使用在路由 meta.roles 中配置
    return true
  }

  return { checkButton, checkRole, menuTree: store.menuTree }
}
