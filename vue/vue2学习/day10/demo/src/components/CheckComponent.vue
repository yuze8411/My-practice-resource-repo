<template>
  <div class="btn-con">
    <input type="checkbox" class="btn" v-model="isChecked">
    <div 
      class="btn-box" 
      :class="{ noChecked: !isChecked, checked: isChecked }"
      @click="toggle"
    >
      <div 
        class="btn-circle" 
        :class="{ 'btn-nochecked': !isChecked, 'btn-checked': isChecked }"
      ></div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isChecked: false
    };
  },
  methods: {
    toggle() {
      this.isChecked = !this.isChecked;
    }
  }
};
</script>

<style>
.btn-con{
  width: 100px;
  height: 40px;
  margin: 200px auto;
}
.btn{
  display: none;
}
.btn-box{
  width: 100%;
  height: 100%;
  border-radius: 20px;
  position: relative;
  box-sizing: border-box;
  padding: 3px 5px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all .3s;
}
.noChecked{
  background-color: #e8e8e8;
  border: 1px solid #d7d7d7;
}
.checked{
  background-color: #2FB96D;
  border: 1px solid #26ab62;
}
.btn-circle{
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: #fff;
  position: absolute;
  transition: all .3s;
}
.btn-nochecked{
  translate: 0px;
}
.btn-checked{
  translate: 56px;
}
</style>
