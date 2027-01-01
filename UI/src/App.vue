<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useNovels } from './composables/useNovels'
import Header from './views/Header.vue'

const { fetchNovels } = useNovels()

onMounted(() => fetchNovels())  
</script>

<template>
  <div id="app">
    <header>
      <Header />
    </header>
    <main>
      <RouterView />
    </main>
</div>
</template>
