import { createRouter, createWebHistory } from 'vue-router'

import HelloWorld from '../views/HelloWorld.vue'
import NovelListView from '../views/NovelList.vue'


//import OdaiPage from '../views/GrammarPage.vue'

const routes = [
  { path: '/', component: NovelListView, props: { mode: 'reading' } },
  { path: '/archived', component: NovelListView, props: { mode: 'archived' } },
  { path: '/favorites', component: NovelListView, props: { mode: 'favorites' } },
  { path: '/hello', component: HelloWorld },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
