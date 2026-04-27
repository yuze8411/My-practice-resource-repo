<template>
    <div>
        <SchoolComponent name="河南科技学院" address="新乡"></SchoolComponent>
        <CheckComponent></CheckComponent>
    </div>
</template>

<script>
    import SchoolComponent from './components/SchoolComponent'
    import CheckComponent from './components/CheckComponent'
    export default {
        name:'App',
        components:{
            SchoolComponent,
            CheckComponent
        }
    }
</script>

<style>

</style>