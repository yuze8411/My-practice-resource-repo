<template>
    <div>
        <h1>纯vue版求和计算</h1>
        <h1>当前的和为：{{ sum }}</h1>     <!-- {{ $store.state.sum太长了，可以使用计算属性简写 }} -->
        <h1>sum乘十等于：{{ bigSum }}</h1>
        <h1>学校：{{ school }}</h1>
        <h1>学科：{{ subject }}</h1>
        <select v-model.number="n">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
        </select>
        <button @click="increment(n)">+</button>
        <button @click="decrement(n)">-</button>
        <button @click="incrementOdd(n)">当前和为奇数时加</button>
        <button @click="incrementWait(n)">等一等再加</button>
        <p>学生列表第一个学生是：{{ getStartStudent }}</p>
    </div>
</template>

<script>
    import {mapState,mapGetters,mapActions,mapMutations} from 'vuex'
    export default {
        name:'CountComponent',
        data(){
            return{
                n:1
            }
        },
        computed:{
            // sum(){
            //     return this.$store.state.sum         // 太长了，可以使用mapState和mapGetters简写
            // },
            // school(){
            //     return this.$store.state.school
            // },
            // subject(){
            //     return this.$store.state.subject
            // },
            // bigSum(){
            //     return this.$store.getters.bigSum
            // }
            ...mapState('countModule',{sum:'sum',school:'school',subject:'subject'}),         // 映射多个state,前面的是模块名，后面的是state名，模块名表示去该模块的actions、state、getters、mutations去寻找数据
            ...mapGetters('countModule',['bigSum']),
            ...mapGetters('studentModule',['getStartStudent'])
        },
        methods:{
            // increment(){
            //     // this.sum += this.n
            //     this.$store.commit('JIA',this.n)
            // },
            // decrement(){
            //     // this.sum -= this.n
            //     this.$store.commit('JIAN',this.n)
            // },
            // incrementOdd(){
            //     // if(this.sum % 2){
            //     //     this.sum += this.n
            //     // }
            //     this.$store.dispatch('jiaOdd',this.n)
            // },
            // incrementWait(){
            //     // setTimeout(()=>{
            //     //     this.sum += this.n
            //     // },500)
            //     this.$store.dispatch('jiaWait',this.n)
            // }
            ...mapMutations('countModule',{increment:'JIA',decrement:'JIAN'}),                // 映射多个mutations
            ...mapActions('countModule',{incrementOdd:'jiaOdd',incrementWait:'jiaWait'})
        }
    }
</script>

<style scoped>
    button{
        margin-left: 5px;
    }
</style>