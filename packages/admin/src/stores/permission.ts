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
