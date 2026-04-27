<template>
    <div class="item">
        <div class="item-le">
            <input type="checkbox" class="item-checkbox" :checked="todoObj.done" @change="update(todoObj.id)">
        </div>
        <div class="item-ri">
            <p>{{ todoObj.title }}</p>
            <button class="deleteBtn" @click="deleteTodo(todoObj.id)">删除</button>
        </div>
    </div>
</template>

<script>
    export default {
        name:'ItemComponent',
        props:['todoObj','updataCheck','deleteTodoById'],
        methods:{
            update(id){
                this.updataCheck(id)
            },
            deleteTodo(id){
                this.deleteTodoById(id)
            }
        }
    }
</script>

<style scoped lang="scss">
    .item{
        widows: 100%;
        min-height: 35px;
        border-bottom: 1px solid rgba(186, 186, 186,0.7);
        display: flex;
        
        .item-checkbox{
            position: relative;
            top: 5px;
        }
        .item-ri{
            display: flex;
            align-items: start;
            padding: 5px;
            flex: 1;
            p{
                margin: 0;
                font-size:15px;
                color:#666;
                max-width: 100%;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }
            .deleteBtn{
                width: 50px;
                height: 25px;
                background-color: #CF5441;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                margin-left: auto;
                margin-right: 20px;
                display: none;
            }
        }
        &:hover{
            background-color: rgba(186, 186, 186,0.3);
            .deleteBtn{
                display: block;
            }
        }
    }
</style>