<script setup lang="ts">
import {onMounted } from 'vue'
import NovelCard from '../components/NovelCard.vue'
import {useReading} from '../composables/useReading'

const { items, fetchReadingNovels, toggleFavorite, toggleArchive } = useReading()

onMounted(() => {
    fetchReadingNovels()
})
</script>

<template>
    <div>
        <h1>読書中</h1>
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