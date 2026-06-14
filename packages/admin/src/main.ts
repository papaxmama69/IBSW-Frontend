import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import App from './App.vue'
import router from './router'
import { useAuth } from '@ibsw/shared'

import '@/styles/reset.scss'
import '@/styles/global.scss'
import '@/styles/transition.scss'

const app = createApp(App)

// Pinia — 必须在 router 之前注册，否则守卫中的 store 无法使用
app.use(createPinia())

// Router
app.use(router)

// Element Plus
app.use(ElementPlus)

// 注册所有 Element Plus 图标（全局可用）
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 恢复登录态
const { restoreLoginState } = useAuth()
restoreLoginState()

app.mount('#app')
