<script setup lang="ts">
import { RouterView } from 'vue-router'
import Header from './views/Header.vue'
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
