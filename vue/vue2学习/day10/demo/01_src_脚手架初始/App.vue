<template>
    <div>
        <SchoolComponent />
        <StudentComponent />
    </div>
</template>

<script>
    // 引入组件
    import SchoolComponent from './components/SchoolComponent'
    import StudentComponent from './components/StudentComponent'
    export default {
        name: 'App',
        data() {
            return {
                name: 'Greenwood High',
                address: '北京'
            }
        },
        components: {
            SchoolComponent,
            StudentComponent
        },
    }
</script>

<style>

</style>