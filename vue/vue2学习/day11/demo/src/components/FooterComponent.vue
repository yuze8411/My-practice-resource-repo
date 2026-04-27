<template>
    <div class="footer" v-show="todoCount">
        <input type="checkbox" class="footer-checkbox" :checked="isAll" @change="checkAll">
        <div>已完成{{ completedCount }} / 全部{{ todoCount }}</div>
        <button class="clean-all-completed" @click="deleteAll">清除已完成任务</button>
    </div>
</template>

<script>
    export default {
        name: 'FooterComponent',
        props:['TodoList','checkAllTodo','deleteAllTodo'],
        computed:{
            todoCount(){
                return this.TodoList.length
            },
            completedCount(){
                return this.TodoList.filter(item=>item.done).length
            },
            isAll(){
                return this.completedCount === this.todoCount && this.todoCount > 0
            }
        },
        methods:{
            checkAll(e){
                this.checkAllTodo(e.target.checked)
            },
            deleteAll(){
                this.deleteAllTodo()
            }
        }
    }
</script>

<style scoped>
    .footer{
        border: 1px solid rgba(186, 186, 186,0.7);
        height: 50px;
        display: flex;
        align-items: center;
    }
    .footer-checkbox{
        margin: 0 20px;
        color: #666;
    }
    .clean-all-completed{
        width: 120px;
        height: 28px;
        background-color: #CF5441;
        color: white;
        border: none;
        margin-left: 180px;
        border-radius: 4px;
        cursor: pointer;
    }
</style>