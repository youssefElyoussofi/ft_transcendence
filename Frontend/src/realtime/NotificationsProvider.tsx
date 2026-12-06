import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, isMock } from '../api'
import { useAuth } from '../auth/useAuth'
import { connectRealtime, disconnectRealtime } from './socket'
import { BellContext } from './useBell'
import type { Notification } from '../api/types'

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { user, needsTwoFactorSetup } = useAuth()
  const [items, setItems] = useState<Notification[]>([])
  const [unread, setUnread] = useState(0)
  const live = !!user && !needsTwoFactorSetup

  useEffect(() => {
    if (!live) return
    Promise.all([api.notifications.list(), api.notifications.unread()])
      .then(([list, count]) => { setItems(list ?? []); setUnread(count?.count ?? 0) })
      .catch(() => {})
    if (!isMock) connectRealtime(n => {
      setItems(prev => [n, ...prev].slice(0, 30))
      setUnread(c => c + 1)
    })
    return () => { disconnectRealtime(); setItems([]); setUnread(0) }
  }, [live])

  const markRead = useCallback(async (id: string) => {
    await api.notifications.read(id)
    setItems(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)))
    setUnread(c => Math.max(0, c - 1))
  }, [])
  const markAllRead = useCallback(async () => {
    await api.notifications.readAll()
    setItems(prev => prev.map(n => ({ ...n, read: true }))); setUnread(0)
  }, [])

  const value = useMemo(() => ({ items, unread, markRead, markAllRead }), [items, unread, markRead, markAllRead])
  return <BellContext.Provider value={value}>{children}</BellContext.Provider>
}