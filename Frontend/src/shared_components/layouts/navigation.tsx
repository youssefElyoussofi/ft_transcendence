import type { ReactNode } from 'react'
import type { SystemRole } from '../../api/types'

export interface NavItem {
  to: string
  title: string
  icon: ReactNode
}

export interface NavSection {
  heading?: string
  items: NavItem[]
}

const ICONS = {
  dashboard: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  centers: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  appointments: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  ),
  badges: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  profile: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  today: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  slots: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  stock: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.5 21a4.5 4.5 0 004.5-4.5c0-3.5-4.5-8.5-4.5-8.5S10 13 10 16.5a4.5 4.5 0 004.5 4.5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 14.5c0-2 2-4.5 2-4.5s-2-2.5-2-2.5-3 3-3 5.5A3.5 3.5 0 008.5 18" />
    </svg>
  ),
  analytics: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 4v15a1 1 0 001 1h15" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 16v-3m4 3v-6m4 6v-2" />
    </svg>
  ),
  users: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  adminCenters: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
}

const DONOR_SECTION: NavSection = {
  items: [
    { to: '/donor/dashboard', title: 'nav.dashboard', icon: ICONS.dashboard },
    { to: '/donor/centers', title: 'nav.findCenter', icon: ICONS.centers },
    { to: '/donor/appointments', title: 'nav.myAppointments', icon: ICONS.appointments },
    { to: '/donor/badges', title: 'nav.badges', icon: ICONS.badges },
    { to: '/donor/profile', title: 'nav.profile', icon: ICONS.profile },
  ],
}

const STAFF_SECTION: NavSection = {
  heading: 'nav.sections.staff',
  items: [
    { to: '/staff/board', title: 'nav.board', icon: ICONS.today },
    { to: '/staff/slots', title: 'nav.slots', icon: ICONS.slots },
    { to: '/staff/stock', title: 'nav.stock', icon: ICONS.stock },
    { to: '/analytics', title: 'nav.analytics', icon: ICONS.analytics },
  ],
}

const ADMIN_SECTION: NavSection = {
  heading: 'nav.sections.admin',
  items: [
    { to: '/admin/users', title: 'nav.users', icon: ICONS.users },
    { to: '/admin/centers', title: 'nav.centers', icon: ICONS.adminCenters },
  ],
}

const ALL : NavSection = {
  items : [{ to: '/donor/profile', title: 'nav.profile', icon: ICONS.profile}]
}

export function getNavSections(role: SystemRole): NavSection[] {
  if (role === 'SYSTEM_ADMIN') return [ALL, STAFF_SECTION, ADMIN_SECTION]
  if (role === 'CENTER_STAFF') return [ALL, STAFF_SECTION]
  return [DONOR_SECTION]
}