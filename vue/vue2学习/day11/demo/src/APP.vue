<template>
  <div class="Todo-container">
    <HeaderComponent :addTodo="addTodo"></HeaderComponent>
    <ListComponent :TodoList="TodoList" :updataCheck="updataCheck" :deleteTodoById="deleteTodoById"></ListComponent>
    <FooterComponent :TodoList="TodoList" :checkAllTodo="checkAllTodo" :deleteAllTodo="deleteAllTodo"></FooterComponent>
  </div>
</template>

<script>
    import HeaderComponent from './components/HeaderComponent.vue'
    import ListComponent from './components/ListComponent.vue'
    import FooterComponent from './components/FooterComponent.vue'
    import {nanoid} from 'nanoid'           // 源码里面是分开导出的,这里接收要带上大括号
    export default {
        // 注册组件
        components:{
            HeaderComponent,
            ListComponent,
            FooterComponent
        },
        data(){
            return{
                TodoList:[
                    {id:'001',title:'抽烟',done:false},
                    {id:'002',title:'喝酒',done:true},
                    {id:'003',title:'开车',done:false},
                ]
            }
        },
        methods:{
            addTodo(title){
                let newTodo = {
                    id:nanoid(),
                    title:title,
                    done:false
                }
                this.TodoList.unshift(newTodo)
            },
            updataCheck(id){
                this.TodoList.forEach((item) => { 
                    if(item.id === id){
                        item.done = !item.done
                    }
                })
            },
            // 删除一个todo
            deleteTodoById(id){
                this.TodoList = this.TodoList.filter(item => item.id !== id)
            },
            // 全选
            checkAllTodo(ischeck){
                this.TodoList.forEach(item => item.done = ischeck)
            },
            // 删除所有完成的todo
            deleteAllTodo(){
                this.TodoList = this.TodoList.filter(item => !item.done)
            }
        }
    }
</script>

<style lang="scss" scoped>
    *{
        box-sizing:border-box;
        margin: 0;
        padding: 0;
    }
    body{
        background-color: rgb(233, 233, 233);
    }
    .Todo-container{
        width: 500px;
        border: 1px solid rgb(188, 188, 188);
        margin: 100px auto;
        padding: 10px;
    }
</style>