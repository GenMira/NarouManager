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
                    :class="{ 'is-favorite': novel.isFavorite }"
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
.novel-card {
    display: flex;
    align-items: center;
    padding: 16px 24px;
    border: 1px solid var(--narou-border);
    border-radius: 4px;
    background: #ffffff;
    transition: border-color 150ms ease, box-shadow 150ms ease;
}

.novel-card:hover,
.novel-card:focus-within {
    border-color: #d8d8d8;
    box-shadow: 0 2px 8px rgb(0 0 0 / 6%);
}

.novel_info {
    display: flex;
    align-self: stretch;
    align-items: center;
    gap: 12px;
    padding-right: 20px;
    border-right: 1px solid var(--narou-divider);
}

.novel_detail {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
}

.novel-card_favorite,
.novel-card__button {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 2px;
    border: none;
    border-radius: 3px;
    background: transparent;
    color: #222222;
    font-size: 16px;
    line-height: 1;
    cursor: pointer;
}

.novel-card_favorite:hover,
.novel-card__button:hover {
    background: var(--narou-bg);
}

.novel-card_favorite.is-favorite {
    color: #a66400;
}

.novel-card__progress {
    min-width: 68px;
    color: var(--narou-text);
    font-size: 15px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
}

.novel-card_title {
    flex: 1;
    min-width: 0;
    padding-left: 12px;
    color: var(--narou-text);
    font-size: 15px;
    font-weight: 700;
    line-height: 1.55;
    text-decoration: none;
    overflow-wrap: anywhere;
}

.novel-card_title:hover {
    text-decoration: underline;
    text-underline-offset: 0.15em;
}

@media (max-width: 599px) {
    .novel-card {
        flex-direction: column-reverse;
        align-items: stretch;
        padding: 18px 18px 14px;
    }

    .novel-card_title {
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        overflow: hidden;
        margin-bottom: 14px;
        padding-left: 0;
        font-size: 16px;
        line-height: 1.5;
    }

    .novel_info {
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        padding-top: 12px;
        padding-right: 0;
        border-top: 1px solid var(--narou-divider);
        border-right: none;
    }

    .novel_detail {
        flex-direction: row;
        gap: 16px;
    }

    .novel-card_favorite,
    .novel-card__button {
        width: 32px;
        height: 32px;
        font-size: 20px;
    }

    .novel-card__progress {
        min-width: auto;
        font-size: 16px;
        text-align: right;
    }
}
</style>
