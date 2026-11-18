import {createContext, useContext} from 'react'
import type {LoginResponse, User} from '../api/types'


export interface Auth {
    user: User | null
    ready: boolean
    needsTwoFactorSetup: boolean
    login: (email: string, password: string) => Promise<LoginResponse>
    verify2fa: (challengeToken: string, code: string) => Promise<void>
    logout: ()=>Promise<void>
    setUser: (u: User | null) => void
}

export const AuthContext = createContext<Auth | null>(null)

export function useAuth(): Auth {
    const auth = useContext(AuthContext)
    if(!auth) throw new Error('useAuth must be used inside AuthProvider')
    return auth
}
