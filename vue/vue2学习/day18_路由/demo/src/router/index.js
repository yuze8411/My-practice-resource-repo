import VueRouter from 'vue-router'
import AboutComponent from '../components/AboutComponent.vue' 
import HomeComponent  from '../components/HomeComponent.vue'

export default new VueRouter({
    routes:[
        {
            path:'/about',
            component:AboutComponent
        },
        {
            name:'home',
            path:'/home',
            component:HomeComponent
        }
    ]
})
