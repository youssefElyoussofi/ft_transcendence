import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Table from '../../shared_components/base/Table'
import Button from '../../shared_components/base/Button'
import StatusBadge from '../../shared_components/base/StatusBadge'
import CancelAppointmentDialog from '../../dialog/dialog_msg/CancelAppointment'
import type { AppointmentStatus } from '../../api/types'

interface MockAppointment {
  id: string
  time: string
  centerName: string
  status: AppointmentStatus
}

const INITIAL_APPOINTMENTS: MockAppointment[] = [
  {
    id: '1',
    time: 'Oct 15, 2026, 09:00',
    centerName: 'Centre de Transfusion Sanguine Rabat',
    status: 'PENDING_WAITING_FOR_DONOR',
  },
  {
    id: '2',
    time: 'Jul 10, 2026, 10:30',
    centerName: 'Centre Régional de Transfusion de Casablanca',
    status: 'COMPLETED_AND_VALIDATED',
  },
]

export default function AppointmentsPage() {
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState<MockAppointment[]>(INITIAL_APPOINTMENTS)
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null)

  function handleConfirmCancel() {
    if (!cancelTargetId) return
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === cancelTargetId ? { ...a, status: 'CANCELLED_BY_DONOR' } : a
      )
    )
    setCancelTargetId(null)
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-slate-900">My appointments</h1>
          <span className="text-sm text-slate-500 mt-1">
            Everything you have booked, past and future.
          </span>
        </div>
        <Button version="primary" className="gap-2" onClick={() => navigate('/centers')}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v6m-3-3h6" />
          </svg>
          Book a donation
        </Button>
      </div>

      <div className="mt-6">
        <Table headers={['TIME', 'CENTER', 'STATUS', 'ACTIONS']}>
          {appointments.map((apt) => (
            <tr key={apt.id} className="bg-white border-b border-slate-200">
              <td className="text-xs py-4 px-6 font-medium text-slate-700">{apt.time}</td>
              <td className="text-xs py-4 px-6 text-slate-800">{apt.centerName}</td>
              <td className="text-xs py-4 px-6">
                <StatusBadge status={apt.status} />
              </td>
              <td className="text-xs py-4 px-6">
                {apt.status === 'PENDING_WAITING_FOR_DONOR' && (
                  <Button version="secondary" v_size="sm" onClick={() => setCancelTargetId(apt.id)}>
                    Cancel
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </Table>
      </div>

      <CancelAppointmentDialog isOpen={cancelTargetId !== null} onClose={() => setCancelTargetId(null)} onConfirm={handleConfirmCancel}/>
    </>
  )
}