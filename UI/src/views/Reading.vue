<script setup lang="ts">
import {onMounted } from 'vue'
import NovelCard from '../components/NovelCard.vue'
import {useNovels} from '../composables/useNovels'

const { items, loading,error,fetchNovels, toggleFavorite, toggleArchive } = useNovels()

onMounted(() => {
    fetchNovels()
})
</script>

<template>
    <div>
        <h1>読書中</h1>
        <div v-if="loading">Loading...</div>
        <div v-if="error" class="error">{{ error }}</div>
        <div class="novel-list">
            <NovelCard
                v-for="novel in items"
                :key="novel.ncode"
                :novel="novel"
                @toggle-favorite="toggleFavorite"
                @toggle-archive="toggleArchive"
            />
        </div>
    </div>
</template>