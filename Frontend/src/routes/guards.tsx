import type { ReactNode } from 'react'
import { Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { safeNext } from './roles'
import type { SystemRole } from '../api/types'

interface roleProps {
  roles: SystemRole[]
  children: ReactNode
}

export function RequireRole({ roles, children }: roleProps) {
  const { user, ready, needsTwoFactorSetup } = useAuth()
  const location = useLocation()

  if (!ready) {
    return null
  }
  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/auth/login?next=${next}`} replace />
  }
  if (!roles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  if (needsTwoFactorSetup && location.pathname !== '/donor/profile') {
    return <Navigate to="/donor/profile" replace />
  }
  return children
}

export function GuestOnly({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth()
    const [params] = useSearchParams()

  if (!ready) 
    return null

  return user ? <Navigate to={safeNext(params.get('next'), user.role)} replace /> : children
}