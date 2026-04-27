<template>
    <div>
        <input type="text" v-model="name">
        <button @click="addStudent">添加</button>
        <p>学生列表：</p>
        <ul>
            <li v-for="stu in studentList" :key="stu.id"> 
                {{ stu.name }}
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts" name='StudentComponent'>
    import { nanoid } from 'nanoid'
    import { reactive,ref } from 'vue';
    let name = ref('')
    let studentList = reactive([
      {
        id:nanoid(),
        name:'张三'
      },
      {
        id:nanoid(),
        name:'李四'
      },
      {
        id:nanoid(),
        name:'王五'
      }
    ])
    function addStudent(){
      studentList.push({
        id:nanoid(),
        name:name.value
      })
      name.value = ''
    }
</script>

<style>

</style>
