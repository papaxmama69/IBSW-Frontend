import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { useAuth } from '@ibsw/shared'

import '@/styles/reset.scss'
import '@/styles/global.scss'
import '@/styles/transition.scss'

const app = createApp(App)

// Pinia — 必须在 router 之前注册
app.use(createPinia())

// Router
app.use(router)

// 恢复登录态
const { restoreLoginState } = useAuth()
restoreLoginState()

app.mount('#app')
