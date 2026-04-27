<template>
    <div>
         <h2 class="title">学校名称：{{name}}</h2>              
         <h2 class="demo">学校地址：{{address}}</h2>
    </div>
</template>

<script>
    export default {
        name:'SchoolComponent',
        data(){
            return{
                name:'HIST',
                address:'新乡'
            }
        }
    }
</script>

<style scoped>
    .title{
        color: red;
    }
    .demo{
        background-color:skyblue;
    }
</style>