import { NavLink, useNavigate } from 'react-router-dom'
import { getNavSections } from './navigation'
import type { SystemRole } from '../../api/types'
import { useAuth } from '../../auth/useAuth'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'

interface SidebarProps {
  isOpen: boolean
  toggleSidebar: () => void
  role?: SystemRole
}

export default function Sidebar({
  isOpen,
  toggleSidebar,
}: SidebarProps) {
  const {logout, user} = useAuth()
  const sections = getNavSections(user?.role ?? "DONOR_USER")
  const navigate = useNavigate()
  const {t} = useTranslation()
  const [busy, setBusy] = useState(false)

  async function onClick() {
    try {
      setBusy(true)
      await logout();
    }
    catch { /* */ }
    finally {
      setBusy(false)
      navigate('/auth/login', {replace: true})
    }
  }

  return (
    <aside
      className={`flex flex-col justify-between z-20 bg-white w-64 h-screen border-e border-slate-200 fixed top-0 start-0 transition-transform duration-200 ${
        isOpen ? 'translate-x-0' : '-translate-x-full  rtl:translate-x-full rtl:md:translate-x-0 md:translate-x-0'
      }`}
    >
      <div className="px-3 overflow-y-auto flex-1">
        <div className="flex items-center px-6 py-6 justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-lg bg-brand-500 w-8 h-8 text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
              </svg>
            </div>
            <span className="font-bold text-lg text-slate-900">RedDrop</span>
          </div>
          <button type="button" onClick={toggleSidebar} className="md:hidden flex items-center justify-center w-8 h-8 text-slate-400 rounded-md hover:bg-slate-100 hover:text-slate-700 transition-colors" aria-label={t('a11y.closeMenu')}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {sections.map((section, idx) => (
          <div key={section.heading ?? idx}>
            {section.heading && (
              <div className="px-6 pt-5 pb-1">
                <span className="text-xs font-bold tracking-wider text-slate-400">
                  {t(section.heading)}
                </span>
              </div>
            )}
            <nav className="flex flex-col gap-1">
              {section.items.map((item) => (
                <NavLink key={item.to} to={item.to} onClick={() => {
                    if (isOpen) toggleSidebar()
                  }}
                  className={({ isActive }) =>
                    `w-full flex items-center px-6 py-3 text-sm font-medium rounded-xl transition-colors gap-2.5 ${
                      isActive
                        ? 'text-brand-700 bg-red-50/70 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`
                  }>
                  {({ isActive }) => (
                    <>
                      <span className={isActive ? 'text-brand-600' : 'text-slate-400'}>
                        {item.icon}
                      </span>
                      {t(item.title)}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between px-6 w-full h-20 border-t border-slate-200 gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-600 shrink-0">
            <span className="text-white font-bold">{user?.name[0]}</span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-bold text-sm text-slate-900 truncate">{user?.name}</span>
            <span className="text-xs text-slate-500 truncate">{user && t(`roles.${user.role}`)}</span>
          </div>
        </div>
        <button disabled={busy} onClick={onClick} type="button" aria-label={t('header.signOut')} className="p-2 text-slate-400 hover:text-slate-700 transition-colors rounded-lg border border-slate-200 shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </aside>
  )
}