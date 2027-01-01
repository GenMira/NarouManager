<script setup lang="ts">
import { computed } from 'vue'
import NovelCard from '../components/NovelCard.vue'
import { useNovels } from '../composables/useNovels'

type FilterMode = 'reading' | 'archived' | 'favorites'

const { mode } = defineProps<{
  mode: FilterMode
}>()

const { items, loading, error, toggleFavorite, toggleArchive } = useNovels()

const titleMap: Record<FilterMode, string> = {
  reading: '読書中',
  archived: 'アーカイブ',
  favorites: 'お気に入り',
}

const pageTitle = computed(() => titleMap[mode])

const filteredItems = computed(() => {
  switch (mode) {
    case 'reading':
      return items.value.filter((n) => !n.isArchived)
    case 'archived':
      return items.value.filter((n) => n.isArchived)
    case 'favorites':
      return items.value.filter((n) => n.isFavorite)
  }
})
</script>

<template>
  <div>
    <h1>{{ pageTitle }}</h1>
    <div v-if="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <div class="novel-list">
      <NovelCard
        v-for="novel in filteredItems"
        :key="novel.ncode"
        :novel="novel"
        @toggle-favorite="toggleFavorite"
        @toggle-archive="toggleArchive"
      />
    </div>
  </div>
</template>