import type { BloodType, Locale, Questionnaire, AppointmentStatus } from '../api/types'
import type { Option } from '../shared_components/base/Select'

export const BLOOD_TYPES: BloodType[] = ['A_POS', 'A_NEG', 'B_POS', 'B_NEG', 'AB_POS', 'AB_NEG', 'O_POS', 'O_NEG']
export const BLOOD_LABEL: Record<BloodType, string> = {
  A_POS: 'A+', A_NEG: 'A-', B_POS: 'B+', B_NEG: 'B-', AB_POS: 'AB+', AB_NEG: 'AB-', O_POS: 'O+', O_NEG: 'O-'
}
export const BLOOD_TYPE_OPTIONS: Option<BloodType>[] = BLOOD_TYPES.map(b => ({ value: b, label: BLOOD_LABEL[b] }))

export const LOCALE_OPTIONS: Option<Locale>[] = [
  { value: 'en', label: 'English' }, { value: 'fr', label: 'Français' }, { value: 'ar', label: 'العربية' }
]

export const STATUS: Record<AppointmentStatus, {className: string }> = {
  PENDING_WAITING_FOR_DONOR: { className: 'bg-amber-100 text-amber-800' },
  COMPLETED_AND_VALIDATED:   { className: 'bg-green-100 text-green-800' },
  CANCELLED_BY_DONOR:        { className: 'bg-slate-100 text-slate-600' },
  DONOR_DID_NOT_SHOW_UP:     { className: 'bg-brand-100 text-brand-700' }
}