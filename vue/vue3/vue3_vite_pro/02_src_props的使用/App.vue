
<template>
  <PropsTest :personList="persons" a="a"></PropsTest>
</template>

<script setup lang="ts" name="App">
  import {type personInter,type persons} from '@/types/index'
  import PropsTest from './components/PropsTest.vue'
  
  let persons:persons = [
    {
      name: '张三',
      age: 18,
      id:'dawd01'
    },
    {
      name: '李四',
      age: 18,
      id:'dawd02'
    },
    {
      name: '王五',
      age: 18,
      id:'dawd03'
    },
  ]

</script>

<style scoped></style>
