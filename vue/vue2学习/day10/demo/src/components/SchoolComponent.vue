<template>
    <div>
        <!-- <h2>学校名称：{{name}}</h2>             无法修改 -->
        <!-- <h2>学校地址：{{address}}</h2> --> 
         <h2>学校名称：{{myname}}</h2>              <!-- 复制一份传进来的数据到data里面，就可以实现修改了 -->
         <h2>学校地址：{{myaddress}}</h2>
         <button @click="updateAddress">地址变为北京</button>
    </div>
</template>

<script>
    export default {
        name:'SchoolComponent',
        data(){
            return{
                myname:this.name,
                myaddress:this.address
            }
        },
        methods:{
            updateAddress(){
                this.myaddress = '北京'
            }
        },
        props:{
            name:{
                type:String,
                required:true
            },
            address:{
                type:String,
                default: '新乡'
            }
        }
    }
</script>

<style>

</style>