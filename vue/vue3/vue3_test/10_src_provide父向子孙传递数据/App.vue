<template>
    <div class="parent-container">
        <h1>这是祖先组件____ {{ name }} -- {{ price }}</h1>
        <ChildComponent></ChildComponent> 
    </div>
</template>

<script>
  import {reactive, toRefs,provide} from 'vue'
  import ChildComponent from './components/ChildComponent'
  export default {
    name: 'App',
    components: {
      ChildComponent
    },
    setup(){     
      let car = reactive({
        name:'奔驰',
        price:'100万'
      })    
      provide('car',car)
      return {
        ...toRefs(car),     // 把car对象中的属性，变成响应式数据
      }
    }
  }
</script>

<style scoped>
  .parent-container{
    padding: 10px;
    margin: 10px;
    background-color: lightgreen;
  }
</style>
