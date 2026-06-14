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
