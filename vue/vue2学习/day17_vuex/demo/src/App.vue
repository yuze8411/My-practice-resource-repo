<template>
    <div>
        <CountComponent/>
        <hr>
        <StudentComponent/>
    </div>
</template>

<script>
    import CountComponent from './components/CountComponent.vue'
    import StudentComponent from './components/StudentComponent.vue'
    export default {
        name:'App',
        components:{
            CountComponent,
            StudentComponent
        }
    }
</script>

<style>

</style>