import {  RouterProvider } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AuthProvider } from './auth/AuthProvider'
import { useAuth } from './auth/useAuth'
import { router } from './routes/router'
import { NotificationsProvider } from './realtime/NotificationsProvider'

function Gate() {
  const { ready } = useAuth()
  const { t } = useTranslation()
  if (!ready) return <div className="min-h-screen grid place-items-center text-slate-400">{t('common.loading')}</div>
  return <RouterProvider router={router} />
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationsProvider>
        <Gate />
      </NotificationsProvider>
    </AuthProvider>
  )
}