<template>
  <div>
    我是Page2 日元{{ 日元 }}
  </div>
</template>

<script>
export default {
    //  created(){
    //  console.log(this.$store.state.msg) 
    computed:{
      riyuan(){
        return this.$store.getters.change(20)
      }
    }

}
</script>

<style scoped>

</style>