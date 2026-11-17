import { mockApi } from './mock/mockApi'
// later: import { httpApi } from './httpApi'
//        export const api: Api = import.meta.env.VITE_API === 'http' ? httpApi : mockApi

export const api = mockApi
export type Api = typeof mockApi       // httpApi must satisfy this type: TypeScript tells you what is missing
export { ApiError } from './errors'