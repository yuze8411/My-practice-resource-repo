<template>
  <h1>个人信息</h1>
  <h2>姓名：{{ name }}</h2>
  <h2>年龄：{{ age }}</h2>
  <h2>工资：{{ work.salary }}</h2>
  <h2>工作时间：{{ work.time }}</h2>
  <button @click="updateInfo">修改信息</button>
</template>

<script>
  import {ref,reactive} from 'vue'
  export default {
    name: 'App',
    setup(){            
      let name = ref('张三')    // 使用ref加工数据
      let age = ref(18)
      let work = reactive({
        salary:8888,
        time:'8h/D'
      })
      let updateInfo = function(){
        name.value = '李四'     // 修改数据
        age.value = 19
        work.salary = 10000     // 使用reactive加工的对象的属性可以直接修改，无需添加value
        work.time = '5h/D'      
      }
      return {
        name,
        age,
        updateInfo,
        work
      }
    }
  }
</script>

<style>
</style>
