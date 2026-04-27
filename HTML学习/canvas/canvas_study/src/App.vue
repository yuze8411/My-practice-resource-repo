<script setup lang="ts">
let canvasList = [
  {
    name: "初始",
    path: "/initDemo1",
  },
  {
    name: "矩形",
    path: "/rectDemo2",
  },
  {
    name: "路径",
    path: "/pathDemo3",
  },
  {
    name: "线",
    path: "/lineDemo4",
  },
  {
    name: "圆",
    path: "/articleDemo5",
  },
  {
    name: "贝塞尔曲线",
    path: "/quadraticCurveTo6",
  },
  {
    name: "新的一轮学习1",
    path: "/OOO1origin",
  },
];
</script>

<template>
  <header>
    <ul>
      <li v-for="item in canvasList" :key="item.name">
        <router-link :to="item.path">{{ item.name }}</router-link>
      </li>
    </ul>
  </header>
  <div class="container">
    <router-view></router-view>
  </div>
</template>

<style scoped>
header {
  margin: 20px 100px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(20, 204, 245, 0.5);
  height: 66px;
  background-color: rgb(241, 248, 255);
  padding: 15px 20px;
}
ul {
  max-width: calc(100% - 40px);
  overflow-x: auto;
  overflow-y: hidden;
  display: flex;
}
li {
  display: inline-block;
  margin: 0 10px;
  font-size: 16px;
  height: 36px;
  min-width: 80px;
  border-radius: 8px;
  line-height: 36px;
  text-align: center;
  border: 1.5px solid rgb(110, 179, 247);
  box-shadow: 0 0 10px rgba(131, 225, 247, 0.5);
  background-color: rgb(166, 226, 248);
  color: white;
  transition: all 0.3s;
  cursor: pointer;
}
a {
  text-decoration: none;
  color: black;
  display: block;
  width: 100%;
  height: 100%;
}
li:hover {
  background-color: rgb(98, 173, 248);
  scale: 1.05;
}
li:active {
  background-color: rgb(91, 156, 247);
  scale: 0.95;
}
.container {
  margin: 20px auto;
}
</style>
