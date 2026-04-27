<template>
    <h2>x:{{point.x}}</h2>
    <h2>y:{{point.y}}</h2>
</template>

<script>
  import usePoint from '../hooks/usePoint'
  export default {
    name: 'TestComponent',
    setup(){      
      //数据
      let {point} = usePoint()
      //返回值
      return {
        point
      }
    }
  }
</script>

<style>
</style>
