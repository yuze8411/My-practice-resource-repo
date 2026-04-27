<script setup lang="ts" name="App">
  import { ref } from 'vue'
  import {type personInter,type persons} from '@/types/index'
  let a = ref(1)
  function b() {
    a.value++
  }

  let person:personInter = {    // ts类型定义
    name: '张三',
    age: 18,
    sex: '男'
  }
  let persons:persons = [
    {
      name: '张三',
      age: 18,
      sex: '男'
    },
    {
      name: '张三',
      age: 18,
      sex: '男'
    }
  ]
</script>

<template>
  <h1>{{ a }}</h1>
  <button @click="b">a++</button>
</template>

<style scoped></style>
