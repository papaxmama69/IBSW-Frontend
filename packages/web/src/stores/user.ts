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
