<template>
    <div>
        <SchoolComponent :getSchoolName="getSchoolName"></SchoolComponent>
        <StudentComponent @stuName="getStudentName"></StudentComponent>
        <StudentComponent ref="student"></StudentComponent>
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
            getSchoolName(Name){
                console.log('学校的名称：',Name)
            },
            getStudentName(Name){
                console.log('学生的名称：',Name)
            }
        },
        mounted(){
            this.$bus.$on('stuName2',this.getStudentName)
            setTimeout(()=>{
                this.$refs.student.$on('stuName',this.getStudentName)   // 这里getStudentName回调不能直接把完整函数写道括号里，this指向的是student组件，有些地方会出错
            },2000)
        }
    }
</script>

<style>

</style>