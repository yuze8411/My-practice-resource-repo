import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'
import tailwindcss from '@tailwindcss/vite'
import pages from 'vite-plugin-pages'
import VueRouter from 'unplugin-vue-router/vite'
export default defineConfig({
  plugins: [
    VueRouter({
      // 路由文件所在目录（默认 src/pages）
      routesFolder: 'src/views',
      // 生成的路由类型声明文件路径（方便 TS 类型提示）
      dts: 'src/typed-router.d.ts',
    }),
    vue(),
    vueDevTools(),
    VueSetupExtend(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // 配置 @ 指向 src
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
})

// 类似vue2的vue.config.js
