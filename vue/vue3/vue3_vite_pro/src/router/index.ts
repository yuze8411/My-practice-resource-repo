import { createRouter, createWebHistory } from 'vue-router'
// 导入自动生成的路由（由 unplugin-vue-router 生成）
import { routes } from "vue-router/auto-routes"

const router = createRouter({
  history: createWebHistory(),
  routes, // 直接使用自动生成的路由
})

export default router
