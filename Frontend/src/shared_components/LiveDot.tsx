import { useTranslation } from 'react-i18next'
import { isMock } from '../api'
import { useSocketConnected } from '../realtime/useTopic'

/** Green and pulsing while the socket is connected, grey otherwise. */
export default function LiveDot() {
  const { t } = useTranslation()
  const connected = useSocketConnected()
  if (isMock) return <span />                 // fake data: nothing to connect to
  return (
    <span className={`flex items-center gap-1.5 text-sm ${connected ? 'text-green-700' : 'text-slate-400'}`}>
      <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-600 animate-pulse' : 'bg-slate-300'}`} />
      {connected ? t('header.live') : t('header.offline')}
    </span>
  )
}
