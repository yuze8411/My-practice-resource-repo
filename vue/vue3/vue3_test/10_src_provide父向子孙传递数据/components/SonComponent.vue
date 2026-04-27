<template>
    <div class="son-containre">
        <h1>这是孙子组件_____ {{ car.name }} -- {{ car.price }}</h1>
    </div>
</template>

<script>
    import {inject} from 'vue'
    export default {
        name: 'SonComponent',
        setup(){
            let car = inject('car')
            return {
                car
            }
        }
    }
</script>

<style scoped>
    .son-containre{
        padding: 10px;
        margin: 10px;
        background-color: orange;
    }
</style>