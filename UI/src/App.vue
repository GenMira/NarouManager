<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useNovels } from './composables/useNovels'
import Header from './views/Header.vue'
import AddNovel from './components/AddNovel.vue'

const { fetchNovels, addNovel } = useNovels()
const isAddModalOpen = ref(false)

onMounted(() => fetchNovels())

async function handleAddNovel(ncode: string) {
  await addNovel(ncode)
  isAddModalOpen.value = false
}
</script>

<template>
  <div id="app">
    <header>
      <Header />
    </header>
    <main>
      <RouterView />
    </main>

    <button class="fab" @click="isAddModalOpen = true">+</button>
    <AddNovel
      v-if="isAddModalOpen"
      @close="isAddModalOpen = false"
      @submit="handleAddNovel"
    />
  </div>
</template>

<style scoped>
main {
  padding-bottom: 100px;
}

.fab {
  position: fixed;
  right: 28px;
  bottom: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  padding: 0;
  border-radius: 50%;
  border: none;
  background: var(--narou-theme);
  color: #ffffff;
  font-size: 32px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 4px 12px rgb(0 0 0 / 18%);
  transition: background-color 150ms ease, box-shadow 150ms ease, transform 150ms ease;
}

.fab:hover {
  background: var(--narou-theme-hover);
  box-shadow: 0 6px 16px rgb(0 0 0 / 22%);
  transform: scale(1.04);
}

@media (max-width: 599px) {
  .fab {
    right: 16px;
    bottom: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fab {
    transition: none;
  }

  .fab:hover {
    transform: none;
  }
}
</style>
