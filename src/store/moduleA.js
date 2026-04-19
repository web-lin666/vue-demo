  import moduleAa from "./moduleAa"
 export default{
   namespaced:true,//开启命名空间
     state:{
        txt:"我是模块A的数据"
     },
     getters:{
         aa(state,getters,rootState){
            console.log(rootState)
            return 123
         }
     },
     mutations:{
        changeTxt(state){
            state.txt="数据变化了"
        }
     },
     actions:{
         fn(context){

         }
     },
     mudules:{
        moduleAa
     }

 }
 
 
