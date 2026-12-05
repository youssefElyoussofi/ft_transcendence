import type { SystemRole } from '../api/types'

export const ALL: SystemRole[]   = ['DONOR_USER', 'CENTER_STAFF', 'SYSTEM_ADMIN']
export const DONOR: SystemRole[] = ['DONOR_USER']
export const STAFF: SystemRole[] = ['CENTER_STAFF', 'SYSTEM_ADMIN']
export const ADMIN: SystemRole[] = ['SYSTEM_ADMIN']

export const redirect = (role: SystemRole): string => (role === 'DONOR_USER' ? '/donor/dashboard' : '/analytics')

export const safeNext = (next: string | null, role: SystemRole) =>
  next && next.startsWith('/') && !next.startsWith('//') ? next : redirect(role)