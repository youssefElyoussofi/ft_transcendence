import { useTranslation } from 'react-i18next'
import { isMock } from '../api'
import { useConnected } from '../realtime/socket'

export default function LiveDot() {
  const { t } = useTranslation()
  const connected = useConnected(s=>s.connected)
  if (isMock) return <span />
  return (
    <span className={`flex items-center gap-1.5 text-sm ${connected ? 'text-green-700' : 'text-slate-400'}`}>
      <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-600 animate-pulse' : 'bg-slate-300'}`} />
      {connected ? t('header.live') : t('header.offline')}
    </span>
  )
}
