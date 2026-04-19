<template>
  <div>
    <!-- 我是Page1{{ this.$store.state.msg }} -->
     我是page1
     <h1>{{ aa }}</h1>
     <h1>模块A{{ txtA }}</h1>
     <h1>模块B{{ txtB }}</h1>
     <!-- <button @click="buyKeyBord">买键盘</button>
     <button @click="buyScreen">买显示器</button> -->
    <button @click="cost(50,'键盘')">买键盘</button>
     <button @click="cost(500,'显示器')">买显示器</button>
     <h1>公司账户余额{{msg}}{{ a }}</h1>
    <!-- <h1>欧元{{ ou }}</h1> -->
     <!-- <h1>美元{{  meiyuan  }}</h1> -->
     <page-1-child></page-1-child>
     <button @click="changeTxt">改txt</button>
  </div>
</template>
<script>
import{COST} from "@/store/mutation-type"
import Page1Child from './Page1Child.vue';
export default {
    // created(){
    //  console.log(this.$store.state.msg) 
    // }
    // data(){
    //   return{
    //     aa:123,
    //     bb:this.aa
    //   }
    // },
    computed:{
      // meiyuan(){
        // return this.$store.state.msg
        // return this.$store.getters.change(0.7)
        msg(){
          return this.$store.state.msg
        },
        a(){
          return this.$store.state.a
        },
        txtA(){
          // return this.$store.state.txt
          return this.$store.state.moduleA.moduleAa.txt
        },
         txtB(){
          // return this.$store.state.txt
          return this.$store.state.moduleB.txt
        },
        aa(){
          return this.$store.getters["moduleA/aa"]
        }
      
      
    },
    //   ou(){
    //   // return this.$store.getters.ou
    //     return this.$store.state.money
    // }
    // a(){
    //   return 5
    // }
// created(){
//   // this.fn()
//   console.log(888)
// },
methods:{
  // fn(){
  //   this.fn2()
  // },
  // fn2(){
  //   alert(1)
  // }
  // buyKeyBord(){
  //   this.$store.commit("buyKeyBord")
  // },
  // buyScreen(){
  //   this.$store.commit("buyScreen")
  // }
  // }

  cost(money){
    this.$store.commit(COST,{money})
  },
  changeTxt(){
    // this.$store.dispatch("changeAysnc")
    // this.$store.commit("moduleA/changeTxt")
    this.$store.commit("moduleA/changeTxt")
  }
},
components:{
      Page1Child
    }
}
</script>
<style scoped>
</style>