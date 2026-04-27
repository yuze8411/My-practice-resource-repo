<!-- src/components/DarkModeToggle.vue -->
<template>
  <ChinaRegion></ChinaRegion>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import ChinaRegion from '@/components/ChinaRegion/index.vue'

// 响应式变量：当前是否为暗黑模式
const isDark = ref(false)

// 初始化：从 localStorage 读取状态，默认跟随系统
onMounted(() => {
  const savedMode = localStorage.getItem('darkMode')
  if (savedMode === 'true') {
    enableDarkMode()
  } else if (savedMode === 'false') {
    disableDarkMode()
  } else {
    // 首次加载：跟随系统偏好
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    prefersDark ? enableDarkMode() : disableDarkMode()
  }
})

// 启用暗黑模式
const enableDarkMode = () => {
  document.documentElement.classList.add('dark') // 给 <html> 加 dark 类
  isDark.value = true
  localStorage.setItem('darkMode', 'true')
}

// 禁用暗黑模式（切换到亮色）
const disableDarkMode = () => {
  document.documentElement.classList.remove('dark')
  isDark.value = false
  localStorage.setItem('darkMode', 'false')
}

// 切换模式
const toggleDarkMode = () => {
  isDark.value ? disableDarkMode() : enableDarkMode()
}
</script>
