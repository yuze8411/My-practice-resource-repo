<template>
    <div>
        <div>{{name}}</div>
        <div>{{age}}</div>
        <button @click="sendStudentName">点我发送学生姓名</button>
        <button @click="jie">点我解绑事件</button>
        <button @click="sendStudentNameBybus">点我发送学生姓名</button>
    </div>
</template>

<script>
export default {
    name: 'StudentComponent',
    data() {
        return {
            name: 'John Doe',
            age: 18
        }
    },
    methods:{
        sendStudentName(){
            this.$emit('stuName',this.name)
        },
        jie(){
            this.$off(['stuName'])      // 解绑事件
        },
        sendStudentNameBybus(){
            this.$bus.$emit('stuName2',this.name)
        }
    }
}
</script>

<style>

</style>