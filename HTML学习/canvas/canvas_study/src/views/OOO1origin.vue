<template>
  <canvas id="can" ref="can" width="600" height="400px"></canvas>
</template>

<script setup>
import { ref, onMounted } from "vue";
let can = ref(null);
onMounted(() => {
  let ctx = can.value.getContext("2d");
  ctx.fillRect(100, 100, 100, 100);
});
</script>

<style scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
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
</style>
