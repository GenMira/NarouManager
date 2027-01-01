import {ref} from 'vue'
import {getReadingNovels} from '../api/reading'
import {postFavoriteNovel} from '../api/favorite'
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
            const response: novelResponse = await postFavoriteNovel({ ncode })
            items.value = updateNovelInList(items.value, response)
        } catch (err) {
            error.value = (err as Error).message
        } finally {
            loading.value = false
        }
    }

    function toggleArchive(ncode: string) {
        items.value = items.value.filter((item) => item.ncode !== ncode)
    }

    return {
        items,
        loading,
        error,
        fetchNovels,
        toggleFavorite,
        toggleArchive,
    }
}
function updateNovelInList(items: novel[], novel: novel) {
    return items.map((item) => (item.ncode === novel.ncode ? novel : item))
}