import type { novelsResponse } from '../types/novelResponse'

const loadMockNovels = import.meta.glob<novelsResponse>('../mocks/novels.json', {
  import: 'default',
})['../mocks/novels.json']

let mockNovelsStore: Promise<novelsResponse> | undefined

export function getMockNovelsStore(): Promise<novelsResponse> {
  mockNovelsStore ??= loadMockNovels
    ? loadMockNovels().then((novels) => structuredClone(novels))
    : Promise.resolve({ novels: [] })

  return mockNovelsStore
}
