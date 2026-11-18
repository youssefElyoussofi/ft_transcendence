import { useEffect, useRef, useSyncExternalStore } from 'react'
import { isConnected, onConnectedChange, subscribe } from './socket'

export const useSocketConnected = () => useSyncExternalStore(onConnectedChange, isConnected)

export function useTopic(destination: string | null, onMessage: () => void): void {
  const connected = useSocketConnected()
  const handler = useRef(onMessage)
  useEffect(() => { handler.current = onMessage })
  useEffect(() => {
    if (!destination || !connected) return
    return subscribe(destination, () => handler.current())
  }, [destination, connected])
}