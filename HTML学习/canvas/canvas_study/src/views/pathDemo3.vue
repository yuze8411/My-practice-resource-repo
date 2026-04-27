<template>
  <canvas id="can" ref="can" width="300px" height="300px"></canvas>
</template>

<script setup lang="ts">
  import { ref,onMounted} from 'vue'
  let can = ref(null);
  onMounted(()=>{
    let ctx = can.value.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(75, 50);
    ctx.lineTo(100, 75);
    ctx.lineTo(100, 25);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(75, 75, 50, 0, Math.PI * 2, true); // 绘制
    ctx.moveTo(110, 75);
    ctx.arc(75, 75, 35, 0, Math.PI, false); // 口 (顺时针)
    ctx.moveTo(65, 65);
    ctx.arc(60, 65, 5, 0, Math.PI * 2, true); // 左眼
    ctx.moveTo(95, 65);
    ctx.arc(90, 65, 5, 0, Math.PI * 2, true); // 右眼
    ctx.stroke();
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
