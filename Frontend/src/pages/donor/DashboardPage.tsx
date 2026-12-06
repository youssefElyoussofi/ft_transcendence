import { useNavigate } from 'react-router-dom'
import { formatDate, formatDateTime } from '../../lib/format'
import Button from '../../shared_components/base/Button'
import Card from '../../shared_components/base/Card'
import StatusBadge from '../../shared_components/base/StatusBadge'
import { useEffect, useState } from 'react'
import { api } from '../../api'
import type { Appointment, Badge } from '../../api/types'
import { useAuth } from '../../auth/useAuth'
import { useTranslation } from 'react-i18next'
import { translateError } from '../../i18n/translateError'

export default function DashboardPage() {
  const { user , setUser} = useAuth()
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [nextAppointment, setNextAppointment] = useState<Appointment | null>(null)
  const [badges, setBadges] = useState<Badge[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [pending, badges, me] = await Promise.all([
          api.appointments.pending(),
          api.badges.mine(),
          api.auth.me()
        ])
        if (!cancelled) {
          setNextAppointment(pending)
          setBadges(badges)
          setError(null)
          if (me)
            setUser(me)
        }
      }
      catch (err) {
        if (!cancelled) {
          setError(translateError(err))
        }
      }
      finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [reloadKey, setUser])

  const isEligible = user?.eligibleNow ?? true

  const unlockedCount = badges.filter((b) => b.unlocked).length

  const nextDate = user?.nextEligibleDate ? new Date(user.nextEligibleDate) : null
  const formattedEligibleDate = user?.nextEligibleDate ? formatDate(user.nextEligibleDate) : ''
  const [now] = useState(() => Date.now())
  const daysRemaining = nextDate
    ? Math.max(1, Math.ceil((nextDate.getTime() - now) / 86_400_000))
    : 0
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-slate-900">{t('donor.dashboardTitle', { name: user?.name ?? '' })}</h1>
          <span className="text-sm text-slate-500 mt-1">{user && t(`roles.${user.role}`)}</span>
        </div>
        <Button onClick={() => navigate('/donor/centers')}>{t('donor.bookOne')}</Button>
      </div>
      {error && (
        <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 flex items-center justify-between gap-4">
          <span>{error}</span>
          <Button version="secondary" v_size="sm" onClick={() => { setLoading(true); setError(null); setReloadKey((k) => k + 1) }}>
            {t('common.retry')}
          </Button>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8">
        {
          isEligible ? (<Card version="default" className="p-5 flex flex-col bg-green-50!">
            <div className="flex items-center justify-center h-9 w-9 bg-green-600 text-white rounded-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="font-bold text-slate-900 mt-3">{t('donor.eligibleNow')}</span>
            <span className="text-sm text-slate-500 mt-0.5">
              {t('donor.eligibleNowText')}
            </span>
          </Card>) :
            <Card version="default" className="p-5 flex flex-col bg-amber-50!">
              <div className="flex items-center justify-between">
                <div className="flex items-center justify-center h-9 w-9 bg-amber-500 text-white rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                  {t('donor.daysRemaining', { days: daysRemaining })}
                </span>
              </div>
              <span className="font-bold text-slate-900 mt-3">
                {t('donor.inCooldown', { date: formattedEligibleDate })}
              </span>
              <span className="text-sm text-slate-500 mt-0.5">{t('donor.inCooldownText')}</span>
            </Card>
        }

        <Card version="default" className="p-5 flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-slate-400">{t('donor.donationsCount')}</span>
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-bold text-slate-900 mt-3">{user?.donationsCount ?? 0}</span>
        </Card>

        <Card version="default" className="p-5 flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-slate-400">{t('nav.badges')}</span>
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7.21 15L2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
                <circle cx="12" cy="17" r="5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-3xl font-bold text-slate-900">{unlockedCount}</span>
            <button type="button" onClick={() => navigate('/donor/badges')} className="text-sm font-semibold text-brand-600 hover:underline">
              {t('donor.viewAll')}
            </button>
          </div>
        </Card>
      </div>

      <div>
        <h2 className="font-bold text-xl text-slate-900">{t('donor.nextAppointment')}</h2>
        {loading ? (
          <Card version="default" className="p-6 mt-4 text-sm text-slate-400">
            {t('common.loading')}
          </Card>
        ) : nextAppointment ? (
          <Card version="default" className="p-5 md:p-6 mt-4 flex flex-col md:flex-row justify-between gap-4">
            <div className="flex gap-4 items-start">
              <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-slate-900">{nextAppointment.centerName}</span>
                <span className="text-sm text-slate-600">{formatDateTime(nextAppointment.scheduledDateAndTime)}</span>
                <div className="flex items-center gap-1.5 text-slate-400 text-sm">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{nextAppointment.centerAddress}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 items-center self-start md:self-center">
              <StatusBadge status="PENDING_WAITING_FOR_DONOR" />
              <Button version="secondary" v_size="sm" onClick={() => navigate('/donor/appointments')}>
                {t('donor.viewAll')}
              </Button>
            </div>
          </Card>) :
          (
            <Card version="default" className="p-6 mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-sm text-slate-500">{t('donor.noAppointment')}</span>
              <Button version="secondary" v_size="sm" onClick={() => navigate('/donor/centers')}>
                {t('donor.bookOne')}
              </Button>
            </Card>)}
      </div>
    </>
  )
}