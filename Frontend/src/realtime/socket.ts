import { Client, type IMessage, type StompSubscription } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { ensureSession } from '../api/http'
import type { Notification } from '../api/types'
import {create} from 'zustand'


let client: Client | null = null
export const useConnected = create<{ connected: boolean }>(()=>({connected: false}))

export function connectRealtime(onNotification: (n: Notification) => void): void {
  if (client) return                                   
  client = new Client({
    webSocketFactory: () => new SockJS('/ws'),
    reconnectDelay: 5000,
    beforeConnect: async () => { await ensureSession() },
    onConnect: () => {
      client?.subscribe('/user/queue/notifications', (m: IMessage) => {
        try { onNotification(JSON.parse(m.body) as Notification) } catch { /* bad frame */ }
      })
      useConnected.setState({ connected: true })
    },
    onWebSocketClose: () => useConnected.setState({ connected: false }),
    onStompError: f => console.warn('[realtime]', f.headers.message)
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