<template>
    <button @click="getBottomContext">点我获取下面元素的文本内容</button>
    <h1 ref="H">awd</h1>
    <PropsTest data="hhha"></PropsTest>
</template>

<script>
  import {ref} from 'vue'
  import {PropsTest} from './components/propsTest.vue'
  export default {
    name: 'App',
    setup(){     
      let H = ref(null)
      function getBottomContext(){
        console.log(H.value.innerText)
      }
      return {
        getBottomContext,
        H
      }
    }
  }
</script>

<style scoped>
  
</style>
