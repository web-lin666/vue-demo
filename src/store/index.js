import Vue from 'vue'
import Vuex from 'vuex'
import moduleA from './moduleA'
import moduleB from './moduleB'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
  },
  getters: {
  },
  mutations: {
    /*
    mutation不允许包含异步操作
    */
  //  [COST](state,payload){
  //   console.log(payload)
  //   state.msg-=money
  //  },
  //  changeA(state,payload){
  //   console.log("mutation触发了")
  //   state.a=payload
  //  }
  },
  actions: {
    changeAysnc({commit}){
      console.log("action触发了")
      setTimeout(()=>{
        commit("changeA","我是异步请求回来的数据")
    },3000)
    }
  },
  modules: {
    /**
       1.访问模块中的额数据 this.$store.state.模块名.数据名
       2.如果子模块中还有子模块  this.$store.state.m模块名.子模块名.数据名
       3.模块中的action mutation getters都是默认注册在全局（根模块）的
       4.如果希望以上三个属于自己模块互不干扰，可以开启命名空间
       5.提交开启命名空间内模块内的mutation commit(模块名/mutation名)
     */
  
    moduleA,moduleB
  }
})