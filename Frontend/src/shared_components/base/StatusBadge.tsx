import type { AppointmentStatus } from '../../api/types'
import { STATUS } from '../../lib/constants'

export default function StatusBadge({ status }: { status: AppointmentStatus }) {
  const s = STATUS[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 ${s.className}`}>
      {s.label}
    </span>
  )
}