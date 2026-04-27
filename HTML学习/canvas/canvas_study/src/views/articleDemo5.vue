<template>
  <canvas id="can" ref="can" width="300px" height="300px"></canvas>
  <div class="introce">
    <p></p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
let can = ref(null);
onMounted(() => {
  let ctx = can.value.getContext("2d");
  for (var i = 0; i < 4; i++) {
    for (var j = 0; j < 3; j++) {
      ctx.beginPath();
      var x = 25 + j * 50; // x 坐标值
      var y = 25 + i * 50; // y 坐标值
      var radius = 20; // 圆弧半径
      var startAngle = 0; // 开始点
      var endAngle = Math.PI + (Math.PI * j) / 2; // 结束点
      var anticlockwise = i % 2 == 0 ? false : true; // 顺时针或逆时针,true 逆时针,false 顺时针

      ctx.arc(x, y, radius, startAngle, endAngle, anticlockwise);

      if (i > 1) {
        ctx.fill();
      } else {
        ctx.stroke();
      }
    }
  }
  ctx.beginPath();
  ctx.arc(250, 250, 15, (Math.PI / 180) * 50, (Math.PI / 180) * 200, false);
  ctx.stroke();
});
</script>

<style scoped>
body {
  background-color: aliceblue;
}
#can {
  box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.12);
  margin: auto;
  display: block;
  border-radius: 6px;
  background-color: white;
}
.introce {
  margin: 30px auto;
  widows: 800px;
}
</style>
