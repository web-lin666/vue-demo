import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/MyPage1'
  },
  {
    path: '/MyPage1',
    component: () => import('@/views/MyPage1')
  }
]

const router = new VueRouter({
  routes
})

export default router
