import axios, {AxiosError, type InternalAxiosRequestConfig} from 'axios'
import {ApiError} from './errors'
import type {ApiErrorBody} from './types'


export const http = axios.create({
    baseURL: '/api/v1',
    withCredentials: true
})

const NO_RETRY = ['/auth/login', '/auth/register', '/auth/2fa/verify', '/auth/oauth/complete', '/auth/refresh', '/auth/logout']

let refreshing: Promise<boolean> | null = null;
export function refreshSession(): Promise<boolean> {
    if(!refreshing) {
        refreshing = http.post('/auth/refresh')
                            .then(res => res.status === 200)
                            .catch(()=>false)
                            .finally(()=>{refreshing = null})
    }
    return refreshing;
}

let onSessionLost = () => {}
export const setSessionLostHandler = (fn: () => void) => {onSessionLost = fn}

type RetryConfig = InternalAxiosRequestConfig & {_retried?: boolean}


http.interceptors.response.use(
    response=>response,
    async(error: AxiosError<ApiErrorBody>) => {
        const config = error.config as RetryConfig | undefined
        const status = error.response?.status ?? 0

        if(status === 401 && config && !config._retried && !NO_RETRY.some(path => config.url?.startsWith(path))) {
            config._retried = true;
            if(await refreshSession())
                return http(config)
            onSessionLost()
        }

        const body = error.response?.data;
        return Promise.reject(new ApiError(
            status,
            body?.code ?? (status === 0 ? 'NETWORK' : 'INTERNAL_ERROR'),
            body?.message ?? error.message,
            body?.details ?? null
        ))
    }

)

export async function ensureSession(): Promise<boolean> {
    try {
        const {status} = await http.get('/auth/me')
        return status === 200 || (status === 204 && await refreshSession())
    } catch {
        return false;
    }
}
