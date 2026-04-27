<template>
  <TestComponent :n="1" @myevent="myfun"></TestComponent>
</template>

<script>
  //import {ref,reactive} from 'vue'
  import TestComponent from './components/TestComponent'
  export default {
    name: 'App',
    components: {
      TestComponent
    },
    setup(){            
      function myfun(n){
        console.log(`自定义事件接收到的值为：${n}`)
      }
      return {
        myfun
      }
    }
  }
</script>

<style>
</style>
