import { createContext, useContext } from 'react'
import type { Notification } from '../api/types'

export interface Bell {
  items: Notification[]
  unread: number
  markRead: (id: string) => Promise<void>
  markAllRead: () => Promise<void>
}

export const BellContext = createContext<Bell | null>(null)

export function useBell(): Bell {
  const bell = useContext(BellContext)
  if (!bell) throw new Error('useBell must be used inside NotificationsProvider')
  return bell
}