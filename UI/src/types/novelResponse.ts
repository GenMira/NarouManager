import type {novel} from './novel'

export type novelResponse = {
    ncode: string,
    title: string,
    allPages: number,
    readPages: number,
    isArchived: boolean,
    isFavorite: boolean,
}

export type novelsResponse = {
    novels: novel[]
}