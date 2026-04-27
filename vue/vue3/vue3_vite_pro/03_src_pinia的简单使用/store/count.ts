import {defineStore} from 'pinia'

export const useCountStore = defineStore('count',{
  state:function(){
    return {
      sum:0,
      copySum:0
    }
  },
  actions:{
    increment(value:number){    // 这里可以加一些逻辑判断
      if(this.sum<10){
        this.sum += value       // 这里可以使用this来获取state里面的数据
      }
    }
  },
  getters:{
    bigSum:function():number{
      return this.sum * 10
    }
  }
})
