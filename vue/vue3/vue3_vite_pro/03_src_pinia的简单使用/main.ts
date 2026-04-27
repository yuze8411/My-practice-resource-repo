
import { createApp } from 'vue'
import App from './App.vue'
// 引入pinia
import {createPinia} from 'pinia'
// 创建pinia实例
let pinia = createPinia()
const app = createApp(App)
// 使用pinia
app.use(pinia)
app.mount('#app')
