import { mockApi } from './mock/mockApi'
import { httpApi } from './httpApi'

export type Api = typeof mockApi


const choice = import.meta.env.VITE_API ?? (import.meta.env.DEV ? 'mock' : 'http')

export const isMock = choice !== 'http'

export const api: Api = isMock ? mockApi : httpApi
export { ApiError } from './errors'
