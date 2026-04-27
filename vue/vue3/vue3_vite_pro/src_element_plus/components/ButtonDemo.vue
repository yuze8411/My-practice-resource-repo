<template>
  <div class="btn-container">
    <h1>element-plus:按钮组件</h1>
    <div class="btn-items">
      <el-button>Default</el-button>
      <el-button type="primary">Primary</el-button>
      <el-button type="success">Success</el-button>
      <el-button type="info">Info</el-button>
      <el-button type="warning">Warning</el-button>
      <el-button type="danger">Danger</el-button>
    </div>
    <div class="btn-items">
      <el-button plain>Plain</el-button>
      <el-button type="primary" plain>Primary</el-button>
      <el-button type="success" plain>Success</el-button>
      <el-button type="info" plain>Info</el-button>
      <el-button type="warning" plain>Warning</el-button>
      <el-button type="danger" plain>Danger</el-button>
    </div>
    <div class="btn-items">
      <el-button round>Round</el-button>
      <el-button type="primary" round>Primary</el-button>
      <el-button type="success" round>Success</el-button>
      <el-button type="info" round>Info</el-button>
      <el-button type="warning" round>Warning</el-button>
      <el-button type="danger" round>Danger</el-button>
    </div>
    <div class="btn-items">
      <el-button :icon="Search" circle />
      <el-button type="primary" :icon="Edit" circle />
      <el-button type="success" :icon="Check" circle />
      <el-button type="info" :icon="Message" circle />
      <el-button type="warning" :icon="Star" circle />
      <el-button type="danger" :icon="Delete" circle />
    </div>
    <!-- 禁用按钮 -->
    <div class="btn-items">
      <span>按钮禁用，设置disabled为true：</span>
      <el-button type="primary" disabled>Primary</el-button>
      <el-button type="success" disabled>Success</el-button>
      <el-button type="info" disabled>Info</el-button>
      <el-button type="warning" disabled>Warning</el-button>
      <el-button type="danger" disabled>Danger</el-button>
    </div>
    <!-- 按钮组 -->
    <div class="btn-items">
      <span>按钮组：</span>
      <el-button-group>
        <el-button type="primary">Primary</el-button>
        <el-button type="success">Success</el-button>
        <el-button type="info">Info</el-button>
        <el-button type="warning">Warning</el-button>
        <el-button type="danger">Danger</el-button>
      </el-button-group>
    </div>
    <!-- 按钮的加载动画 -->
    <div class="btn-items">
      <span>加载按钮：设置loading属性为true</span>
      <el-button type="primary" loading>Loading</el-button>
      <el-button type="primary" :loading-icon="Eleme" loading>Loading</el-button>
    </div>
    <!-- 按钮的大小 -->
    <div class="btn-items">
      <span>大小：size:large/small/default</span>
      <el-button type="primary">按钮</el-button>
      <el-button type="primary" size="large">大按钮</el-button>
      <el-button type="primary" size="small">小按钮</el-button>
    </div>
    <!-- 按钮的标签 -->
    <div class="btn-items">
      <span>标签：默认为button,可以自定义</span>
      <el-button type="primary" tag="div">div按钮</el-button>
      <el-button type="primary" tag="span">span按钮</el-button>
      <el-button type="primary" tag="a" target="_blank" href="https://www.doubao.com/chat/27160906528896258">a按钮</el-button>
    </div>
    
  </div>

</template>

<script setup lang="ts" name="ButtonDemo">
  import {
    Check,
    Delete,
    Edit,
    Message,
    Search,
    Star,
    Eleme
  } from '@element-plus/icons-vue'
</script>

<style scoped lang="scss">
  .btn-container{
    display: flex;
    flex-direction: column;
    gap:20px;
    margin: 30px 50px;
    padding: 20px;
    box-shadow: 0 0 10px #529FFD;
    border-radius: 10px;
    h1{
      font-size: 25px;
      font-weight: 600;
      text-align: center;
    }
    .btn-items{
      display: flex;
      gap: 20px;
      justify-content: center;
    }
  }
</style>
