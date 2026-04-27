<template>
  <h2>姓名:{{name}}</h2>
  <h2>年龄:{{age}}</h2>
  <h2>工资:{{job.j1.salary}}k</h2>
  <button @click="name+='~'">修改姓名</button>
  <button @click="age+=1">修改年龄</button>
  <button @click="job.j1.salary+=1">增加工资</button>
  {{ person }}
</template>

<script>
  import {reactive,toRefs} from 'vue'
  export default {
    name: 'TestComponent',
    setup(){      
      //数据
      let person = reactive({
        name:'张三',
        age:18,
        job:{
          j1:{
            salary:200
          }
        }
      })
      //返回值
      return {
        ...toRefs(person),
        person
      }
    }
  }
</script>

<style>
</style>
