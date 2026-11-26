import { useTranslation } from 'react-i18next'
import type { AppointmentStatus } from '../../api/types'
import { STATUS } from '../../lib/constants'

export default function StatusBadge({ status }: { status: AppointmentStatus }) {
  const { t } = useTranslation()
  const s = STATUS[status]
  return (
    <span className={`whitespace-nowrap inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 ${s.className}`}>
      {t(`status.${status}`, s.label)}
    </span>
  )
}
