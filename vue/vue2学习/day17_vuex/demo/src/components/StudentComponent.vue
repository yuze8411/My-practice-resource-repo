<template>
    <div>
        <h1>count的sum为：{{ sum }}</h1>
        <input type="text" v-model="name">
        <button @click="addStudent">添加</button>
        <p>学生人数：{{ stuNum }}</p>
        <p>学生列表：</p>
        <ul>
            <li v-for="stu in studentList" :key="stu.id"> 
                {{ stu.name }}
            </li>
        </ul>
    </div>
</template>

<script>
    import { nanoid } from 'nanoid'
    export default {
        data(){
            return{
                name:''
            }
        },
        name:'StudentComponent',
        computed:{
            sum(){
                return this.$store.state.countModule.sum        // 自己读取使用了模块的vuex中的数据时，必须加上模块名
            },
            studentList(){
                return this.$store.state.studentModule.studentList
            },
            stuNum(){
                return this.$store.getters['studentModule/getStudentLength']            // 获取模块的getters,注意加上模块名
            }
        },
        methods:{
            addStudent(){
                let stuObj = {id:nanoid(),name:this.name}
                this.$store.commit('studentModule/ADD_STUDENT',stuObj)           // 当使用了模块化时，使用dispatch和commit时，必须加上 模块名/方法名'
                this.name = ''
            }
        }
    }
</script>

<style>

</style>