import { useEffect, useRef } from 'react'
import { subscribe, useConnected } from './socket'


export function useTopic(destination: string | null, onMessage: () => void): void {
  const connected = useConnected(s=>s.connected)
  const handler = useRef(onMessage)
  useEffect(() => { handler.current = onMessage })
  useEffect(() => {
    if (!destination || !connected) return
    return subscribe(destination, () => handler.current())
  }, [destination, connected])
}