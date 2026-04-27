<template>
    <div>
        <ListComponent>
            <ul class="list-ul">
                <h3>{{ gemes.title }}</h3>
                <li v-for="(game,index) in gemes.list" :key="index">{{ game }}</li>
            </ul>
        </ListComponent>
    </div>
</template>

<script>
    import ListComponent from './components/ListComponent.vue'
    export default {
        name:'App',
        data(){
            return{
                gemes:{
                    title:'游戏',
                    list:['英雄联盟','我的世界','cs2']
                }
            }
        },
        components:{ListComponent}
    }
</script>

<style scoped>
    *{
        margin: 0;
        padding: 0;
    }
    .list-ul{
        background-color: skyblue;
        padding: 20px;
    }
    h3{
        background-color: orange;
        text-align: center;
    }
</style>