import { createRouter, createWebHistory } from 'vue-router'

import HelloWorld from '../views/HelloWorld.vue'
import Reading from '../views/Reading.vue'
import Archive from '../views/Archive.vue'
import Favorite from '../views/Favorite.vue'


//import OdaiPage from '../views/GrammarPage.vue'

const routes = [
  { path: '/', component: Reading },
  { path: '/archived', component: Archive },
  { path: '/favorites', component: Favorite },
  { path: '/hello', component: HelloWorld },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router