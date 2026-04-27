import {reactive,onMounted,onUnmounted} from 'vue'
export default function(){
    //数据
    let point = reactive({
        x:0,
        y:0
    })
    //方法
    function umdatePoint(e){
        point.x = e.pageX
        point.y = e.pageY
    }
    //生命周期
    onMounted(()=>{
        window.addEventListener('click',umdatePoint)
    })
    onUnmounted(()=>{
        window.removeEventListener('click',umdatePoint)
    })
    return {
        point
    }
}