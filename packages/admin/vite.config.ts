import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ mode }) => {
  const rootEnv = loadEnv(mode, path.resolve(__dirname, '../../'))
  const localEnv = loadEnv(mode, __dirname)
  const env = { ...rootEnv, ...localEnv }

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@ibsw/shared': path.resolve(__dirname, '../shared/src'),
      },
    },
    server: {
      port: Number(env.VITE_ADMIN_PORT) || 5173,
      host: true,
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/styles/variables.scss" as *;`,
        },
      },
    },
  }
})
