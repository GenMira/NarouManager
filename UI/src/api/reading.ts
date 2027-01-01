import { apiGet,apiPost } from './client'
import type {novelsResponse,novelResponse} from '../types/novelResponse'
import type {novelRequest} from '../types/novelRequest'

import mockReading from '../mocks/reading.json'
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'


export async function getReadingNovels(): Promise<novelsResponse> {
  if (USE_MOCK) {
    return structuredClone(mockReading) as novelsResponse
  }

  return apiGet<novelsResponse>('/novels/reading')
}

export async function postReadingNovel(request: novelRequest): Promise<novelResponse> {
  if (USE_MOCK) {
    return {
      ncode: request.ncode,
      title: `test (Ncode: ${request.ncode})`,
      allPages: 10,
      readPages: 0,
      isArchived: false,
      isFavorite: false,
    }
  }
  return apiPost<novelResponse>('/novels/reading', request)
}