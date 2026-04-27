<template>
    <div>
        <h1 ref="msg">{{ msg }}</h1>
        <button @click='getDOM'>点我获取上方元素</button>
        <SchoolComponent></SchoolComponent>
    </div>
</template>

<script>
    import SchoolComponent from './components/SchoolComponent'
    export default {
        name:'App',
        components:{
            SchoolComponent
        },
        data(){
            return{
                msg:'你好'
            }
        },
        methods:{
            getDOM(){
                console.log(this)
                console.log(this.$refs.msg)
            }
        }
    }
</script>

<style>

</style>