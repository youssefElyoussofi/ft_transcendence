import type { ReactNode } from 'react'
import { Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { safeNext } from './roles'
import type { SystemRole } from '../api/types'

export function RequireRole({ roles, children }: { roles: SystemRole[]; children: ReactNode }) {
  const { user, needsTwoFactorSetup } = useAuth()
  const location = useLocation()

  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/auth/login?next=${next}`} replace />
  }
  if (!roles.includes(user.role)) return <Navigate to="/" replace />

  //lach anmchi lprofile
  if (needsTwoFactorSetup && location.pathname !== '/donor/profile')
    return <Navigate to="/donor/profile" replace />
  return children
}

export function GuestOnly({ children }: { children: ReactNode }) {
  const {user} = useAuth()
  const [params] = useSearchParams()
  return user ? <Navigate to={safeNext(params.get('next'))} replace /> : children
}