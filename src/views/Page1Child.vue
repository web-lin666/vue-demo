<template>
    <div>
        我是page1的子组件 公司账户余额{{ msg }}{{ a }}

        <button @click="changeA">改a</button>
    </div>
</template>

<script>
    export default {
    computed:{
    //   ouyuan(){
        // return this.$store.state.msg
        // return this.$store.state.gender==1?"男":"女"
        // return this.$store.getters.change(0.1)
        msg(){
            return this.$store.state.msg
        },
        a(){
            return this.$store.state.a
        }
    },
    methods:{
        changeA(){
            this.$store.commit("changeA")
        }
    },
    
    // },
}  
    
</script>

<style scoped>

</style>