<template>
    <div class="child-containre">
        <h1>这是儿子组件</h1>
        <SonComponent></SonComponent>
    </div>
</template>

<script>
    import SonComponent from './SonComponent.vue'
    export default {
        name: 'ChildComponent',
        components: {
            SonComponent
        }   
    }
</script>

<style scoped>
    .child-containre{
        padding: 10px;
        margin: 10px;
        background-color: skyblue;
    }
</style>