import { apiPost } from './client'
import type {novelsResponse,novelResponse} from '../types/novelResponse'
import type {novelRequest} from '../types/novelRequest'

import mockNovels from '../mocks/novels.json'
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function postFavoriteNovel(request: novelRequest): Promise<novelResponse> {
  if (USE_MOCK) {
    const target = (mockNovels as novelsResponse).novels.find((novel) => novel.ncode === request.ncode)
    if(target){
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