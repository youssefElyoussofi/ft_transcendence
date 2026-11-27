import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Table from '../../shared_components/base/Table'
import Button from '../../shared_components/base/Button'
import StatusBadge from '../../shared_components/base/StatusBadge'
import CancelAppointmentDialog from '../../dialog/dialog_msg/CancelAppointment'
import { useTranslation } from 'react-i18next'
import { api, ApiError } from '../../api'
import type { Appointment } from '../../api/types'

export default function AppointmentsPage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null)
  const [cancelling, setCancelling] = useState(false)
  const CANCEL_CUTOFF_MS = 2 * 60 * 60 * 1000

  useEffect(() => {
    let cancelled = false
    async function loadAppointments() {
      try {
        setLoading(true)
        setError(null)
        const data = await api.appointments.mine()
        if (!cancelled) {
          setAppointments(data)
        }
      } catch (err) {
        if (!cancelled) {
          const code = err instanceof ApiError ? err.code : 'NETWORK'
          setError(t(`errors.${code}`))
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }
    loadAppointments()
    return () => {
      cancelled = true
    }
  }, [t])

  const formatAppointmentDate = (iso: string) =>
    new Intl.DateTimeFormat(i18n.language, {
      timeZone: 'Africa/Casablanca',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso))

  async function handleConfirmCancel() {
    if (!cancelTargetId || cancelling) {
      return
    }
    try {
      setCancelling(true)
      setError(null)
      await api.appointments.cancel(cancelTargetId)
      setAppointments((prev) => prev.map((a) =>
        a.id === cancelTargetId ? { ...a, currentDonationStatus: 'CANCELLED_BY_DONOR' } : a
      )
      )
      setCancelTargetId(null)
    } catch (err) {
      const code = err instanceof ApiError ? err.code : 'NETWORK'
      setError(t(`errors.${code}`))
      setCancelTargetId(null)
    } finally {
      setCancelling(false)
    }
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-slate-900">
            {t('donor.appointmentsTitle', 'My appointments')}
          </h1>
          <span className="text-sm text-slate-500 mt-1">
            {t('donor.appointmentsSubtitle', 'Everything you have booked, past and future.')}
          </span>
        </div>
        <Button version="primary" className="gap-2" onClick={() => navigate('/donor/centers')}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v6m-3-3h6" />
          </svg>
          {t('donor.bookDonation', 'Book a donation')}
        </Button>
      </div>

      {error && (
        <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-6">
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-sm text-slate-400">
            {t('common.loading', 'Loading...')}
          </div>
        ) : appointments.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-sm text-slate-500">
            {t('donor.noAppointments', 'You have no appointments yet.')}
          </div>
        ) : (
          <Table
            headers={[
              t('donor.colTime', 'TIME'),
              t('donor.colCenter', 'CENTER'),
              t('donor.colStatus', 'STATUS'),
              t('donor.colActions', 'ACTIONS'),
            ]} >
            {appointments.map((apt) => {
              const tooLate = Date.parse(apt.scheduledDateAndTime) - Date.now() < CANCEL_CUTOFF_MS

              return (
                <tr key={apt.id} className="bg-white border-b border-slate-200">
                  <td className="text-xs py-4 px-6 font-medium text-slate-700">
                    {formatAppointmentDate(apt.scheduledDateAndTime)}
                  </td>
                  <td className="text-xs py-4 px-6 text-slate-800">{apt.centerName}</td>
                  <td className="text-xs py-4 px-6">
                    <StatusBadge status={apt.currentDonationStatus} />
                  </td>
                  <td className="text-xs py-4 px-6">
                    {apt.currentDonationStatus === 'PENDING_WAITING_FOR_DONOR' && (
                      <Button version="secondary" v_size="sm"
                        // disabled={cancelling && cancelTargetId === apt.id}
                        disabled={tooLate || (cancelling && cancelTargetId === apt.id)}
                        title={tooLate ? t('errors.CANCELLATION_TOO_LATE') : undefined}
                        onClick={() => setCancelTargetId(apt.id)}>
                        {t('common.cancel', 'Cancel')}
                      </Button>
                    )}
                  </td>
                </tr>
              )})}
          </Table>
        )}
      </div>

      <CancelAppointmentDialog
        isOpen={cancelTargetId !== null}
        onClose={() => {
          if (!cancelling) {
            setCancelTargetId(null)
          }
        }}
        onConfirm={handleConfirmCancel}
      />
    </>
  )
}