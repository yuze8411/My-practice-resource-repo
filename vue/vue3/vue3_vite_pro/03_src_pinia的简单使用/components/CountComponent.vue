<template>
    <div>
        <h1>当前的和为：{{ sum }}</h1>     
        <h1>sum的拷贝为：{{ copySum }}</h1>
        <h1>bigSum为：{{ bigSum }}</h1>
        <select v-model.number="n">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
        </select>
        <button @click="add">+</button>
        <button @click="countStore.sum-=n">-</button>
    </div>
</template>

<script setup lang="ts">
    import {ref, toRefs} from 'vue'
    import { useCountStore  }  from '../store/count'
    import { storeToRefs } from 'pinia'
    let countStore = useCountStore()
    let n = ref(1)
    let {sum,copySum,bigSum} = storeToRefs(countStore)
    countStore.$subscribe((mutation,state)=>{
      console.log('@@@@@',mutation,state)
    })
    // 方法
      // 第一种：直接修改
    // function add(){
    //   countStore.sum += n.value
    // }
      // 第二种：使用$patch修改
    // function add(){
    //   countStore.$patch({
    //     sum: countStore.sum + n.value,
    //     copySum:countStore.sum
    //   })
    // }
      // 第三种：使用actions定义好的动作进行修改
    function add(){
      countStore.increment(n.value)
    }
</script>

<style scoped>
    button{
        margin-left: 5px;
    }
</style>
