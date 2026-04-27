<template>
  <canvas id="can" ref="can" width="300px" height="300px"></canvas>
</template>

<script setup lang="ts">
  import { ref,onMounted} from 'vue'
  let can = ref(null);
  onMounted(()=>{
    let ctx = can.value.getContext('2d');
    ctx.fillStyle = 'skyblue'
    ctx.fillRect(30,30,50,50)
    ctx.fillStyle = 'rgba(249,192, 31,0.5)'
    ctx.fillRect(50,50,50,50)
  })
</script>

<style scoped>
  body{
      background-color: aliceblue;
  }
  #can{
      box-shadow: 0px 0px 12px rgba(0, 0, 0, .12);
      margin:auto;
      display: block;
      border-radius: 6px;
      background-color: white;
  }
</style>
