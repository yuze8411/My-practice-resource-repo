<template>
    <div class="header">
        <input type="text" class="input" placeholder="请输入你要代办的事项" @keyup.enter="add" v-model="title">
    </div>
</template>

<script>
    export default {
        name: 'HeaderComponent',
        props:['addTodo'],
        methods:{
            add(e){
                if(!this.title.trim()) return
                this.addTodo(e.target.value)
                this.title = ''
            }
        },
        data(){
            return{
                title:''
            }
        }
        
    }
</script>

<style scoped lang="scss">
    .header{
        height: 30px;
        margin-bottom: 10px;
        .input{
            outline: none;
            width:97%;
            height: 100%;
            margin: 0;
            border: 1px solid rgba(186, 186, 186,0.7);
            padding: 0;
            padding-left: 10px;
        }
    }
</style>