import Vue from 'vue'
import App from './App'     // 不是完整版的vue,没有模板解析器，故需要使用render函数

Vue.config.productionTip = false

new Vue({
  render: h => h(App),
}).$mount('#app')
