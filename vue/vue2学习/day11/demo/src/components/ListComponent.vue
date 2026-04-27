<template>
    <div class="List">
        <ItemComponent 
            v-for="todoObj in TodoList" 
            :key="todoObj.id" :todoObj="todoObj" 
            :updataCheck="updataCheck"
            :deleteTodoById="deleteTodoById"
        >
        </ItemComponent>
    </div>
</template>

<script>
    import ItemComponent from './ItemComponent.vue'
    export default {
        name:'ListComponent',
        components:{
            ItemComponent
        },
        props:['TodoList','updataCheck','deleteTodoById']
    }
</script>

<style scoped>
    .List{
        border: 1px solid rgba(186, 186, 186,0.7);
        margin-bottom: 10px;
    }
</style>