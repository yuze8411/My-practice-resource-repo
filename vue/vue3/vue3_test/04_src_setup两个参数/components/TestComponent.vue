<template>
  <h1>个人信息</h1>
  <h2>姓名：{{ name }}</h2>
  <h2>年龄：{{ age }}</h2>
  <button @click="chufa">点我触发自定义事件</button>
</template>

<script>
  import {ref} from 'vue'
  export default {
    name: 'TestComponent',
    props:['n'],      // 接收父组件传递的参数,便于模板使用和setup函数使用
    emits:['myevent'],    // 相较于vue2，子组件触发自定义事件，需要设置emits，告诉子组件它的父组件哪些事件可以触发
    setup(props,context){            
      let name = ref('张三')    // 使用ref加工数据
      let age = ref(18)
      console.log(props)      // 本质是一个proxy对象
      console.log(context)    // 本质是一个对象，包含组件实例，attrs，emit，slots。类似vue2中的$attrs,$emit,$slots
      //函数
      function chufa(){
        context.emit('myevent',666)  // 使用context上的emit触发自定义事件
      }
      return {
        name,
        age,
        chufa
      }
    }
  }
</script>

<style>
</style>
