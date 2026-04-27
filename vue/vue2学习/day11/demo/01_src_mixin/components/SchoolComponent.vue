<template>
    <div>
         <h2 @click="hey">学校名称：{{name}}</h2>              
         <h2>学校地址：{{address}}</h2>
    </div>
</template>

<script>
    import {hunru} from '../minru.js'
    export default {
        name:'SchoolComponent',
        data(){
            return{
                name:'HIST',
                address:'新乡'
            }
        },
        mixins:[hunru]
    }
</script>

<style>

</style>