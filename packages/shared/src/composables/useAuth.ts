import { ref, computed } from 'vue'
import { storage } from '../utils/storage'
import { TOKEN_KEY, REFRESH_TOKEN_KEY, USER_ID_KEY } from '../api/request'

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

  function setLoginState(data: {
    accessToken: string
    refreshToken: string
    userId: number
    username: string
    nickname: string
  }) {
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
