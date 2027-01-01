import {ref} from 'vue'
import {getReadingNovels,postReadingNovel} from '../api/reading'
import {putFavoriteNovel} from '../api/favorite'
import {putArchiveNovel} from '../api/archive'
import type {novelsResponse,novelResponse} from '../types/novelResponse'
import type {novel} from '../types/novel'

const items = ref<novel[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export function useNovels() {

    async function fetchNovels() {
        if (loading.value) return

        loading.value = true
        error.value = null

        try {
            const response: novelsResponse = await getReadingNovels()
            items.value = response.novels
        } catch (err) {
            error.value = (err as Error).message
        } finally {
            loading.value = false
        }
    }

    async function toggleFavorite(ncode: string) {
        if (loading.value) return

        loading.value = true
        error.value = null

        try {
            const response: novelResponse = await putFavoriteNovel({ ncode })
            items.value = updateNovelInList(items.value, response)
        } catch (err) {
            error.value = (err as Error).message
        } finally {
            loading.value = false
        }
    }

    async function toggleArchive(ncode: string) {
        if (loading.value) return

        loading.value = true
        error.value = null

        try {
            const response: novelResponse = await putArchiveNovel({ ncode })
            items.value = updateNovelInList(items.value, response)
        } catch (err) {
            error.value = (err as Error).message
        } finally {
            loading.value = false
        }
    }

    async function addNovel(ncode: string) {
        if (loading.value) return
        loading.value = true
        error.value = null
        try {
            const created: novelResponse = await postReadingNovel({ ncode })
            items.value = [...items.value, created]
        } catch (err) {
            error.value = (err as Error).message
        } finally {
            loading.value = false
        }
    }

    return {
        items,
        loading,
        error,
        fetchNovels,
        toggleFavorite,
        toggleArchive,
        addNovel
    }
}
function updateNovelInList(items: novel[], novel: novel) {
    return items.map((item) => (item.ncode === novel.ncode ? novel : item))
}