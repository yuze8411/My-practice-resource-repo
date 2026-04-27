<template>
  <input type="text" v-model="customStr">
  <p>{{customStr}}</p>
</template>

<script>
  import {customRef} from 'vue'
  export default {
    name: 'TestComponent',
    setup(){      
      function myRef(value){
        let timer
        return customRef((track,trigger)=>{   // 这个return是把处理后的结果返回给调用myRef的地方
          return {
            get(){
              track()         // 在trigger告诉get重新获取值之前，先调用track进行依赖收集，即允许页面获取最新的
              return value    
            },
            set(newValue){
              value=newValue
              clearTimeout(timer)
              timer = setTimeout(()=>{
                trigger()       // 触发get调用，告诉页面重新根据新的newvalue渲染
              },1000)
            }
          }
        })
      }
      //数据
      let customStr = myRef('hello')    // 使用自定义ref 创建一个响应式数据
      console.log(customStr)    // CustomRefImpl  {__v_isRef: true, __v_isCustomRef: true, _getters: {…}, _setters: {…}}
      //返回值
      return {
        customStr
      }
    }
  }
</script>

<style>
</style>
