<template>
    <div>
        <button @click="getStudent">获取学生数据</button>
        <button @click="getCar">获取汽车数据</button>
    </div>
</template>

<script>
import axios from 'axios'
    export default {
        name:'App',
        methods:{
            getStudent(){
                axios.get('/Students/getStudents')
                .then(res=>{
                    console.log(res.data)
                })
                .catch(err=>{
                    console.log(err)
                })
            },
            getCar(){
                axios.get('/Cars/getCars')
                .then(res=>{
                    console.log(res.data)
                })
                .catch(err=>{
                    console.log(err)
                })
            }
        }
    }
</script>

<style>

</style>