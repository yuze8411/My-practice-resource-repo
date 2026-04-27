import Vuex from 'vuex'
import Vue from 'vue'


Vue.use(Vuex)

// 分模块进行模块管理
const countModule = {
    namespaced:true,            // 开启命名空间，允许其它组件获取模块名进行调用
    actions:{
        jiaOdd(context,value){
            if(context.state.sum % 2){
                context.commit('JIA',value)
            }
        },
        jiaWait(context,value){
            setTimeout(()=>{
                context.commit('JIA',value)
            },500)
        }
    },
    mutations:{
        JIA(state,value){
            state.sum += value
        },
        JIAN(state,value){
            state.sum -= value
        },
    },
    state:{
        sum : 0,
        school : '上海交通大学',
        subject : '软件工程'
    },
    getters:{
        bigSum(state){
            return state.sum * 10
        }
    }
}

const studentModule = {
    namespaced:true,
    actions:{
        addStudentWang(context,value){
            if(value.name.startsWith('王')){
                context.commit('ADD_STUDENT',value)
            }else{
                alert('学生名字必须以“王”开头')
            }
        },
    },
    mutations:{
        ADD_STUDENT(state,value){
            state.studentList.unshift(value)
        },
    },
    state:{
        studentList:[
            {id:'001',name:'张三'},
            {id:'002',name:'张三'},
            {id:'003',name:'张三'},
            {id:'004',name:'张三'},
        ]
    },
    getters:{
        getStudentLength(state){
            return state.studentList.length
        },
        getStartStudent(state){
            return state.studentList[0].name
        }
    }
}

export default new Vuex.Store({
    modules:{
        countModule,
        studentModule
    }
})

/**
 * 当使用模块化处理时
 * $store分为$store.countModule类和其它类
 */