<template>
  <ul>
    <li v-for="item in personList" :key="item.id">{{ item.name }}--{{ item.age }}</li>
  </ul>
</template>

<script setup lang="ts">
  import {type personInter,type persons} from '@/types/index'
  import { withDefaults } from 'vue';

  // 不加以限制类型的props
  // let props = defineProps(['personList'])

  // 接收数据 + 类型限制
  // let props = defineProps<{personList:persons,a:string}>()

  //接收数据 + ；类型限制 + 是否必填 + 默认值
  let props = withDefaults(defineProps<{personList?:persons,a:string}>(),{
    a:'',
    personList:()=>[
      {
        name:'张三',
        age:18,
        id:'1'
      }
    ]
  })

  console.log(props)

</script>

<style>

</style>
