import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api } from '../api'
import type { User } from '../api/types'
import { AuthContext } from './useAuth'
import { setSessionLostHandler } from '../api/http'
import { setLocale } from '../i18n'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {

    setSessionLostHandler(() => setUser(null))
    api.auth.me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setReady(true))
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.auth.login({ email, password })
    if (!res.twoFactorRequired){
      setUser(res.user)
      if(res.user)
        setLocale(res.user.preferredLocale)
    }
    return res                                   // the page shows the 2FA step when needed
  }, [])

  const verify2fa = useCallback(async (challengeToken: string, code: string) => {
    const res = await api.auth.verify2fa(challengeToken, code)
    setUser(res.user)
    if(res.user)
      setLocale(res.user.preferredLocale)
  }, [])

  const logout = useCallback(async () => {
    try { await api.auth.logout() } finally { setUser(null) }
  }, [])

  const needsTwoFactorSetup = !!user && user.role !== 'DONOR_USER' && !user.twoFactorEnabled
  const value = useMemo(() => ({ user, ready, needsTwoFactorSetup, login, verify2fa, logout, setUser }),
                        [user, ready, needsTwoFactorSetup, login, verify2fa, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}