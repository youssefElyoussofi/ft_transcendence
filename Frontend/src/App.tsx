import {  RouterProvider } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { useAuth } from './auth/useAuth'
import { router } from './routes/router'
import { NotificationsProvider } from './realtime/NotificationsProvider'

function Gate() {
  const { ready } = useAuth()
  if (!ready) return <div className="min-h-screen grid place-items-center text-slate-400">Loading…</div>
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