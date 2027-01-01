import { apiGet, apiPost } from './client'
import type { novelsResponse, novelResponse } from '../types/novelResponse'
import type { novelRequest } from '../types/novelRequest'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function getReadingNovels(): Promise<novelsResponse> {
  if (USE_MOCK) {
    const { getMockNovelsStore } = await import('./mockStore')
    return structuredClone(await getMockNovelsStore())
  }

  return apiGet<novelsResponse>('/novels/reading')
}

export async function postReadingNovel(request: novelRequest): Promise<novelResponse> {
  if (USE_MOCK) {
    const { getMockNovelsStore } = await import('./mockStore')
    const novel: novelResponse = {
      ncode: request.ncode,
      title: `test (Ncode: ${request.ncode})`,
      allPages: 10,
      readPages: 0,
      isArchived: false,
      isFavorite: false,
    }
    const store = await getMockNovelsStore()
    store.novels.push(structuredClone(novel))
    return novel
  }
  return apiPost<novelResponse>('/novels/reading', request)
}
