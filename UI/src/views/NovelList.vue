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
  return []
})
</script>

<template>
  <div class="novel-page">
    <h1>{{ pageTitle }}</h1>
    <div v-if="loading" class="list-status">Loading...</div>
    <div v-if="error" class="list-status error">{{ error }}</div>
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

<style scoped>
.novel-page {
  max-width: 860px;
  margin: 0 auto;
  padding: 24px 24px 0;
}

h1 {
  margin: 0 0 28px;
  font-size: 20px;
  font-weight: 500;
  line-height: 1.5;
}

.novel-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-left: 24px;
}

.list-status {
  margin: 0 0 16px;
  color: var(--narou-muted);
  font-size: 14px;
  line-height: 1.5;
}

.list-status.error {
  color: #9b3030;
}

@media (max-width: 599px) {
  .novel-page {
    padding: 20px 16px 0;
  }

  h1 {
    margin-bottom: 20px;
    font-size: 18px;
  }

  .novel-list {
    gap: 16px;
    padding-left: 0;
  }
}
</style>
