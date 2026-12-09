import { Client, type IMessage, type StompSubscription } from '@stomp/stompjs'
import { ensureSession } from '../api/http'
import type { Notification } from '../api/types'
import {create} from 'zustand'


let client: Client | null = null
export const useConnected = create<{ connected: boolean }>(()=>({connected: false}))

export function connectRealtime(onNotification: (n: Notification) => void): void {
  if (client) return
  const brokerUrl = new URL('/ws', window.location.href)
  brokerUrl.protocol = brokerUrl.protocol === 'https:' ? 'wss:' : 'ws:'

  client = new Client({
    brokerURL: brokerUrl.toString(),
    reconnectDelay: 5000,
    beforeConnect: async () => { await ensureSession() },
    onConnect: () => {
      client?.subscribe('/user/queue/notifications', (m: IMessage) => {
        try { onNotification(JSON.parse(m.body) as Notification) } catch { /* bad frame */ }
      })
      useConnected.setState({ connected: true })
    },
    onWebSocketClose: () => useConnected.setState({ connected: false })
    })
  client.activate()
}

export function subscribe(destination: string, handler: (m: IMessage) => void): () => void {
  if (!client?.connected) return () => {}
  const sub: StompSubscription = client.subscribe(destination, handler)
  return () => { try { sub.unsubscribe() } catch { /* already closed */ } }
}

export function disconnectRealtime(): void {
  void client?.deactivate()
  client = null
  useConnected.setState({ connected: false })
}