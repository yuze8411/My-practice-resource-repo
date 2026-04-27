<template>
    <div>
        <div class="ul">
            <!-- 导航栏标签 -->
            <router-link active:class="active" to="/about">About</router-link>
            <router-link active:class="active" to="/home">Home</router-link>
            <router-link active:class="active" :to="{name:'home'}">Message</router-link>
            <button @click="jumpAbout">About</button>
            <button @click="$router.back()">回退</button>
        </div>
        <div>
            <!-- 组件插入位置(vue-router提供的供其实别和插入组件的位置) -->
            <router-view></router-view>
        </div>
    </div>
</template>

<script>
    export default {
        name:'App',
        methods:{
            jumpAbout(){
                this.$router.push('/about')
            }
        }
    }
</script>

<style scoped lang="scss">
    .ul{
        width: 80px;
        margin: 50px auto;
        border: 1px solid rgba(140, 140, 140, 0.2);
        a{
            display: block;
        }
    }
    .active{
        background-color: rgba(140, 140, 140, 0.2);
    }
</style>