import { Client, type IMessage, type StompSubscription } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { ensureSession } from '../api/http'
import type { Notification } from '../api/types'

let client: Client | null = null

let connected = false
const listeners = new Set<() => void>()
const setConnected = (v: boolean) => { connected = v; listeners.forEach(l => l()) }
export const isConnected = () => connected
export const onConnectedChange = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }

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
      setConnected(true)
    },
    onWebSocketClose: () => setConnected(false),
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
  setConnected(false)
}