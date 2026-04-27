import {createApp} from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'    // 引入element-plus
import 'element-plus/dist/index.css'      // 完整引入样式，这里还可以自动导入和手动导入，但现在为示例，直接全部导入

let app = createApp(App)
app.use(ElementPlus)      // 使用element-plus
app.mount('#app')
