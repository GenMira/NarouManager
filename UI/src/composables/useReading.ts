import {ref} from 'vue'
import {getReadingNovels} from '../api/reading'
import type {novelsResponse} from '../types/novelResponse'
import type {novel} from '../types/novel'

export function useReading() {
    const items = ref<novel[]>([])
    const loading = ref(false)
    const error = ref<string | null>(null)

    async function fetchReadingNovels() {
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

    function toggleFavorite(ncode: string) {
    const target = items.value.find((item) => item.ncode === ncode)
        if (target) {
            target.isFavorite = !target.isFavorite
        }
    }

    function toggleArchive(ncode: string) {
        items.value = items.value.filter((item) => item.ncode !== ncode)
    }

    return {
        items,
        loading,
        error,
        fetchReadingNovels,
        toggleFavorite,
        toggleArchive,
    }
}