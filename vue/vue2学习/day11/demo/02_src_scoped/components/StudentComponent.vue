<template>
    <div>
         <h2 class="title">学生姓名：{{name}}</h2>              
         <h2 class="demo">学生年龄{{age}}</h2>
    </div>
</template>

<script>
    export default {
        name:'StudentComponent',
        data(){
            return{
                name:'张三',
                age:18
            }
        }
    }
</script>

<style scoped lang="scss">
    .title{
        color: green;
    }
    .demo{
        background-color: orange;
        .a{
            color: red;
        }
    }
</style>