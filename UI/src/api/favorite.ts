import { apiPost } from './client'
import type { novelResponse } from '../types/novelResponse'
import type { novelRequest } from '../types/novelRequest'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function putFavoriteNovel(request: novelRequest): Promise<novelResponse> {
  if (USE_MOCK) {
    const { getMockNovelsStore } = await import('./mockStore')
    const store = await getMockNovelsStore()
    const target = store.novels.find((novel) => novel.ncode === request.ncode)
    if (target) {
      target.isFavorite = !target.isFavorite
      return {
        ncode: target.ncode,
        title: target.title,
        allPages: target.allPages,
        readPages: target.readPages,
        isArchived: target.isArchived,
        isFavorite: target.isFavorite,
      }
    }
  }
  return apiPost<novelResponse>('/novels/favorite', request)
}
