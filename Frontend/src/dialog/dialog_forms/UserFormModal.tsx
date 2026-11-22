import { useEffect, useState, type FormEvent } from 'react'
import{ Modal} from '../../shared_components/base/Modal'
import Button from '../../shared_components/base/Button'
import Dropdown from '../../shared_components/base/Select'
import { Field, inputClass } from '../../shared_components/base/Field'
import {  BLOOD_TYPE_OPTIONS, LOCALE_OPTIONS } from '../../lib/constants'
import type { BloodType, Locale, SystemRole } from '../../api/types'

export interface UserFormValues {
  email: string
  fullName: string
  dateOfBirth: string
  city: string
  phone: string
  bloodType: BloodType | ''
  preferredLanguage: Locale
  role: SystemRole
  centerId: string
}

const ROLE_OPTIONS = [
  { value: 'DONOR_USER', label: 'Donor' },
  { value: 'CENTER_STAFF', label: 'Staff' },
  { value: 'SYSTEM_ADMIN', label: 'Admin' },
]

const CENTERS_OPTIONS = [
  { value: '1', label: 'Centre de Transfusion Sanguine Rabat' },
  { value: '2', label: 'Centre Régional de Transfusion de Casablanca' },
]

export default function UserFormModal({
  isOpen,
  initial,
  onClose,
}: {
  isOpen: boolean
  initial: UserFormValues | null
  onClose: () => void
}) {
  const isEdit = initial !== null
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [bloodType, setBloodType] = useState<string>('')
  const [preferredLanguage, setPreferredLanguage] = useState<Locale>('en')
    const [role, setRole] = useState<SystemRole>('DONOR_USER')
  const [centerId, setCenterId] = useState('1')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (!isOpen) return
    setEmail(initial?.email ?? '')
    setFullName(initial?.fullName ?? '')
    setDateOfBirth(initial?.dateOfBirth ?? '')
    setCity(initial?.city ?? '')
    setPhone(initial?.phone ?? '')
    setBloodType(initial?.bloodType ?? '')
    setPreferredLanguage(initial?.preferredLanguage ?? 'en')
    setRole(initial?.role ?? 'DONOR_USER')
    setCenterId(initial?.centerId ?? '1')
    setPassword('')
  }, [isOpen, initial])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit user' : 'Add a user'}>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="user-email" label="Email address">
          <input
            id="user-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@reddrop.ma"
            className={inputClass}
          />
        </Field>

        <Field id="user-fullname" label="Full name">
          <input
            id="user-fullname"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name"
            className={inputClass}
          />
        </Field>

        {!isEdit && (
          <div className="md:col-span-2">
            <Field id="user-password" label="Temporary password">
              <input
                id="user-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className={inputClass}
              />
            </Field>
          </div>
        )}

        <Field id="user-dob" label="Date of birth">
          <input
            id="user-dob"
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field id="user-city" label="City">
          <input
            id="user-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Rabat"
            className={inputClass}
          />
        </Field>

        <Field id="user-phone" label="Phone number">
          <input
            id="user-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+212600000000"
            className={inputClass}
          />
        </Field>

        <Field id="user-blood" label="Blood type">
          <Dropdown
            options={[{ value: '', label: 'Not specified' }, ...BLOOD_TYPE_OPTIONS]}
            value={bloodType}
            onChange={setBloodType}
            className="w-full"
          />
        </Field>

        <Field id="user-lang" label="Preferred language">
          <Dropdown
            options={LOCALE_OPTIONS}
            value={preferredLanguage}
            onChange={(v) => setPreferredLanguage(v as Locale)}
            className="w-full"
          />
        </Field>

        <Field id="user-role" label="Role">
          <Dropdown
            options={ROLE_OPTIONS}
            value={role}
            onChange={(v) => setRole(v as SystemRole)}
            className="w-full"
          />
        </Field>

        {role === 'CENTER_STAFF' && (
          <div className="md:col-span-2">
            <Field id="user-center" label="Center" hint="Choose the center this staff member works at">
              <Dropdown
                options={CENTERS_OPTIONS}
                value={centerId}
                onChange={setCenterId}
                className="w-full"
              />
            </Field>
          </div>
        )}

        <div className="flex justify-end gap-3 md:col-span-2 mt-2">
          <Button type="button" version="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" version="primary">
            {isEdit ? 'Save changes' : 'Create user'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}