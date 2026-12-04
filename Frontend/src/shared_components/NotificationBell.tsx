import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useBell } from '../realtime/useBell'
import { formatDateTime } from '../lib/format'

/** The bell in the top bar: unread count, the 30 newest notifications, mark as read. */
export default function NotificationBell() {
  const { t } = useTranslation()
  const { items, unread, markRead, markAllRead } = useBell()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
  if (!open) return
  const onDown = (e: MouseEvent) => {
    if (box.current && !box.current.contains(e.target as Node)) setOpen(false)
  }
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
  document.addEventListener('mousedown', onDown)
  document.addEventListener('keydown', onKey)
  return () => {
    document.removeEventListener('mousedown', onDown)
    document.removeEventListener('keydown', onKey)
  }
}, [open])

  return (
    <div className="relative" ref={box}>
      <button type="button" onClick={() => setOpen(o => !o)} aria-label={unread > 0 ? t('header.notificationsWithCount', { count: unread }) : t('header.notifications')} aria-expanded={open}
              className="relative px-3 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
        <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unread > 0 && (
          <span className="absolute -top-1 -end-1 min-w-5 h-5 px-1 rounded-full bg-brand-600 text-white text-xs font-bold grid place-items-center">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute end-0 top-full z-20 mt-1 w-72 max-h-80 overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200">
          <div className="h-14 px-5 border-b border-slate-200 flex items-center justify-between">
            <span className="font-bold text-sm">{t('header.notifications')}</span>
            {unread > 0 && (
              <button type="button" onClick={() => { markAllRead().catch(() => {}) }} className="text-xs text-brand-600">{t('notifications.markAllRead')}</button>
            )}
          </div>
          {items.length === 0 && <p className="p-5 text-sm text-slate-400">{t('notifications.empty')}</p>}
          <ul className="p-2 flex flex-col gap-1">
            {items.map(n => (
              <li key={n.id}>
                <button type="button" onClick={() => { if (!n.read) markRead(n.id).catch(() => {}) }}
                        className={`w-full text-start flex gap-2 p-2 rounded-2xl ${n.read ? '' : 'bg-slate-100'}`}>
                  <span className={`mt-2 h-2 w-2 rounded-full shrink-0 ${n.read ? 'bg-transparent' : 'bg-brand-600'}`} />
                  <span className="flex flex-col">
                    <span dir="auto" className="text-sm">{n.message}</span>
                    <span className="text-xs text-slate-400">{formatDateTime(n.sentAt)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
