import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig(({ mode }) => {
  // eslint-disable-next-line no-undef
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [
      vue(),
      viteStaticCopy({
        targets: [
          {
            src: 'node_modules/cesium/Build/Cesium/Assets/**/*',
            dest: 'cesium',
            rename: { stripBase: 4 }
          },
          {
            src: 'node_modules/cesium/Build/Cesium/Workers/**/*',
            dest: 'cesium',
            rename: { stripBase: 4 }
          },
          {
            src: 'node_modules/cesium/Build/Cesium/ThirdParty/**/*',
            dest: 'cesium',
            rename: { stripBase: 4 }
          }
        ]
      })
    ],
    define: {
      CESIUM_BASE_URL: JSON.stringify('/cesium')
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      proxy: {
        '^/api': {
          target: env.VITE_API_URL || 'http://api:5050',
          changeOrigin: true
        }
      },
      watch: {
        usePolling: true,
        ignored: ['**/node_modules/**', '**/dist/**'],
      },
      host: '0.0.0.0',
    }
  }
})
