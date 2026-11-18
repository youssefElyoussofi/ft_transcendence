// TODO(i18n): uncomment when react-i18next is installed
// import { useTranslation } from 'react-i18next'
import { isMock } from '../api'
import { useSocketConnected } from '../realtime/useTopic'

/** Green and pulsing while the socket is connected, grey otherwise. */
export default function LiveDot() {
  // TODO(i18n): TEMPORARY English stand-in for t(). When i18n is in,
  // delete this block and uncomment the useTranslation() line below.
  const t = (key: string) => ({
    'header.live': 'Live updates connected',
    'header.offline': 'Live updates disconnected',
  } as Record<string, string>)[key] ?? key
  // const { t } = useTranslation()
  const connected = useSocketConnected()
  if (isMock) return <span />                 // fake data: nothing to connect to
  return (
    <span className={`flex items-center gap-1.5 text-sm ${connected ? 'text-green-700' : 'text-slate-400'}`}>
      <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-600 animate-pulse' : 'bg-slate-300'}`} />
      {connected ? t('header.live') : t('header.offline')}
    </span>
  )
}
