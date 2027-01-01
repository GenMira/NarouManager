<script setup lang="ts">
import { computed } from 'vue'
import type { novel } from '../types/novel'

const { novel } = defineProps<{
  novel: novel,
}>()

const emit = defineEmits<{
    toggleFavorite: [ncode: string]
    toggleArchive: [ncode: string]
}>()

const novelURL = computed(()=>{
    const baseURL = `https://ncode.syosetu.com/${novel.ncode}/`
    return novel.readPages > 0 ? `${baseURL}${novel.readPages}/` : baseURL

})
</script>

<template>
    <div class="novel-card">
        <div class = "novel_info">
            <div class = "novel_detail">
                <div 
                    class="novel-card_favorite"
                    @click="emit('toggleFavorite',novel.ncode)"
                >{{ novel.isFavorite ? '★' : '☆' }}</div>
                <button 
                    class="novel-card__button" 
                    @click="emit('toggleArchive',novel.ncode)"
                >↩︎</button>
            </div>
            <div class="novel-card__progress">
                {{ novel.readPages }}/{{ novel.allPages }}
            </div>
        </div>
        <a
            class="novel-card_title" 
            :href = "novelURL"
            target="_blank"
            rel="noopener noreferrer"
        >
            {{ novel.title }}
        </a>
    </div>
</template>

<style scoped>
.novel_detail {
    display: flex;
    flex-direction: column;
    align-items: center; 
    gap: 12px;
}
.novel_info{
    display: flex;
    align-items: center;
    gap: 12px;
}
.novel-card{
    display: flex;
    align-items: center;
    gap: 12px;
}
</style>