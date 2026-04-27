<template>
  <span>姓：</span><input type="text" v-model="person.firstName">
  <br>
  <span>名：</span><input type="text" v-model="person.lastName">
  <br>
  <span>全名：{{ person.fullName }}</span>
  <br>
  <span>全名：<input type="text" v-model="person.fullName"></span>
</template>

<script>
  import {reactive,computed} from 'vue'
  export default {
    name: 'TestComponent',
    setup(){      
      //数据
      let person = reactive({
        firstName:'张',
        lastName:'三'
      })
      // 计算属性
      // person.fullName = computed(()=>{        // 简写形式，未考虑计算属性被修改
      //   return person.firstName +'-'+ person.lastName
      // })
      person.fullName = computed({
        get(){ 
          return person.firstName +'-'+ person.lastName
        },
        set(value){
          let names = value.split('-')
          person.firstName = names[0]
          person.lastName = names[1]
        }
      })
      //返回值
      return {person}
    }
  }
</script>

<style>
</style>
