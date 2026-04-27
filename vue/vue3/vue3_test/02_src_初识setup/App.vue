<template>
  <h1>姓名:{{ name }}</h1>
  <h1>年龄:{{ age }}</h1>
  <button @click="sayHello">点击</button>
</template>

<script>
  export default {
    name: 'App',
    setup(){            // setup函数里面可以直接写正常代码，只要结果返回一个对象即可
      let name = '张三'     // 这里的数据并不具有响应式
      let age = 18
      let sayHello = function(){
        console.log('hello world')
      }
      return{
        name,
        age,
        sayHello
      }
    }
  }
</script>

<style>
</style>
