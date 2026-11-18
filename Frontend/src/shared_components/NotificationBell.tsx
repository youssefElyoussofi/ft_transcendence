import { useState } from 'react'
// TODO(i18n): uncomment when react-i18next is installed
// import { useTranslation } from 'react-i18next'
import { useBell } from '../realtime/useBell'
// TODO(i18n): uncomment when formatDateTime is added to lib/format.ts
// import { formatDateTime } from '../lib/format'

/** The bell in the top bar: unread count, the 30 newest notifications, mark as read. */
export default function NotificationBell() {
  // TODO(i18n): TEMPORARY English stand-in for t(). When i18n is in,
  // delete this block and uncomment the useTranslation() line below.
  const t = (key: string) => ({
    'notifications.title': 'Notifications',
    'notifications.markAllRead': 'Mark all as read',
    'notifications.empty': 'No notifications yet',
  } as Record<string, string>)[key] ?? key
  // const { t } = useTranslation()
  const { items, unread, markRead, markAllRead } = useBell()
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen(o => !o)} aria-label={t('notifications.title')} aria-expanded={open}
              className="relative px-3 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
        <span aria-hidden>🔔</span>
        {unread > 0 && (
          <span className="absolute -top-1 -end-1 min-w-5 h-5 px-1 rounded-full bg-brand-600 text-white text-xs font-bold grid place-items-center">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute end-0 top-full z-20 mt-1 w-72 max-h-80 overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200">
          <div className="h-14 px-5 border-b border-slate-200 flex items-center justify-between">
            <span className="font-bold text-sm">{t('notifications.title')}</span>
            {unread > 0 && (
              <button type="button" onClick={() => void markAllRead()} className="text-xs text-brand-600">{t('notifications.markAllRead')}</button>
            )}
          </div>
          {items.length === 0 && <p className="p-5 text-sm text-slate-400">{t('notifications.empty')}</p>}
          <ul className="p-2 flex flex-col gap-1">
            {items.map(n => (
              <li key={n.id}>
                <button type="button" onClick={() => { if (!n.read) void markRead(n.id) }}
                        className={`w-full text-start flex gap-2 p-2 rounded-2xl ${n.read ? '' : 'bg-slate-100'}`}>
                  <span className={`mt-2 h-2 w-2 rounded-full shrink-0 ${n.read ? 'bg-transparent' : 'bg-brand-600'}`} />
                  <span className="flex flex-col">
                    <span className="text-sm">{n.message}</span>
                    {/* TODO(i18n): TEMPORARY, change back to {formatDateTime(n.sentAt)} */}
                    <span className="text-xs text-slate-400">{new Date(n.sentAt).toLocaleString()}</span>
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
