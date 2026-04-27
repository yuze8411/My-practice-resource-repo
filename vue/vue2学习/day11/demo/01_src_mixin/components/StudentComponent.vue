<template>
    <div>
         <h2 @click="hey">学生姓名：{{name}}</h2>              
         <h2>学生年龄{{age}}</h2>
    </div>
</template>

<script>
    import {hunru} from '../minru.js'
    export default {
        name:'StudentComponent',
        data(){
            return{
                name:'张三',
                age:18
            }
        },
        mixins:[hunru]
    }
</script>

<style>

</style>