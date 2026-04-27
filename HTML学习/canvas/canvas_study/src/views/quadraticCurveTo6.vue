
<template>
  <canvas id="can" ref="can" width="300px" height="300px"></canvas>
  <div class="introce">
    <p></p>
  </div>
</template>

<script setup lang="ts">
  import { ref,onMounted} from 'vue'
  let can = ref(null);
  onMounted(()=>{
    let ctx = can.value.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(75, 25);
    ctx.quadraticCurveTo(25, 25, 25, 62.5);
    ctx.quadraticCurveTo(25, 100, 50, 100);
    ctx.quadraticCurveTo(50, 120, 30, 125);
    ctx.quadraticCurveTo(60, 120, 65, 100);
    ctx.quadraticCurveTo(125, 100, 125, 62.5);
    ctx.quadraticCurveTo(125, 25, 75, 25);
    ctx.stroke();
    // ctx.beginPath();
    // ctx.moveTo(75, 40);
    // ctx.bezierCurveTo(75, 37, 70, 25, 50, 25);
    // ctx.bezierCurveTo(20, 25, 20, 62.5, 20, 62.5);
    // ctx.bezierCurveTo(20, 80, 40, 102, 75, 120);
    // ctx.bezierCurveTo(110, 102, 130, 80, 130, 62.5);
    // ctx.bezierCurveTo(130, 62.5, 130, 25, 100, 25);
    // ctx.bezierCurveTo(85, 25, 75, 37, 75, 40);
    // ctx.fill();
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
  .introce{
      margin: 30px auto;
      widows: 800px;
  }
</style>
