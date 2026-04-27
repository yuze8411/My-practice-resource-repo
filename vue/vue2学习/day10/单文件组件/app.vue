<template>
    <div>
        <School />
        <Student />
    </div>
</template>

<script>
    // 引入组件
    import School from '../../单文件组件/School.vue'
    import Student from '../../单文件组件/Student.vue'
    export default {
        name: 'App',
        data() {
            return {
                name: 'Greenwood High',
                address: '北京'
            }
        },
        components: {
            School,
            Student
        },
    }
</script>

<style>

</style>