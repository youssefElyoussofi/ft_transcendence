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

export const QUESTIONS: { key: Exclude<keyof Questionnaire, 'weightKg'>; label: string }[] = [
  { key: 'recentTattooOrPiercing',        label: 'I had a tattoo or piercing in the last 4 months' },
  { key: 'currentIllnessOrFever',         label: 'I am ill or have a fever today' },
  { key: 'pregnantOrRecentChildbirth',    label: 'I am pregnant or gave birth in the last 6 months' },
  { key: 'takingDisqualifyingMedication', label: 'I take antibiotics or blood thinners' },
  { key: 'surgeryInLastSixMonths',        label: 'I had surgery in the last 6 months' }
]

export const STATUS: Record<AppointmentStatus, { label: string; className: string }> = {
  PENDING_WAITING_FOR_DONOR: { label: 'Waiting for donor', className: 'bg-amber-100 text-amber-800' },
  COMPLETED_AND_VALIDATED:   { label: 'Donated',           className: 'bg-green-100 text-green-800' },
  CANCELLED_BY_DONOR:        { label: 'Cancelled',         className: 'bg-slate-100 text-slate-600' },
  DONOR_DID_NOT_SHOW_UP:     { label: 'Missed',            className: 'bg-brand-100 text-brand-700' }
}