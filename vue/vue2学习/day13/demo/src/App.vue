<template>
    <div>
        <SchoolComponent></SchoolComponent>
        <StudentComponent></StudentComponent>
    </div>
</template>

<script>
import SchoolComponent from './components/SchoolComponent'
    import StudentComponent from './components/StudentComponent'
    export default {
        name:'App',
        components:{
            SchoolComponent,
            StudentComponent
        },
        methods:{
            
        }
    }
</script>

<style>

</style>