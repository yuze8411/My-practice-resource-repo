import App from './App.vue'
import Vue from 'vue'
import router from './router/index.js'
import VueRouter from 'vue-router'
Vue.use(VueRouter)
Vue.config.productionTip = false
new Vue({
    el:'#app',
    render:h=>h(App),
    router:router
})
