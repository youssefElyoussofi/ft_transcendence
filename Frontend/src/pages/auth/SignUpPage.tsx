import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthCard from './AuthCard'
import Button from '../../shared_components/base/Button'
import Select, { type Option } from '../../shared_components/base/Select'
import { Field, inputClass } from '../../shared_components/base/Field'
import { BLOOD_TYPE_OPTIONS, LOCALE_OPTIONS } from '../../lib/constants'
import { rules, validate } from '../../lib/validate'
import type { BloodType, Locale } from '../../api/types'

type BloodChoice = BloodType | 'UNKNOWN'

const SIGNUP_BLOOD_OPTIONS: Option<BloodChoice>[] = [
  ...BLOOD_TYPE_OPTIONS,
  { value: 'UNKNOWN', label: "I don't know" },
]

export default function SignUpPage() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    fullName: '',
    dateOfBirth: '',
    city: '',
    phoneNumber: '',
  })
  const [bloodType, setBloodType] = useState<BloodChoice>('UNKNOWN')
  const [preferredLocale, setPreferredLocale] = useState<Locale>('en')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate(form, {
      email: [rules.required(), rules.email(), rules.length(3, 255)],
      password: [rules.required(), rules.password()],
      fullName: [rules.required(), rules.length(2, 120)],
      dateOfBirth: [rules.required(), rules.past()],
      city: [rules.required(), rules.length(2, 120)],
      phoneNumber: [rules.phone()],
    })
    setErrors(found as Record<string, string>)
  }

  return (
    <AuthCard title="Create your RedDrop account" subtitle="It takes less than 1 min">
      <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="signup-email" label="E-mail address" error={errors.email}>
          <input id="signup-email" type="email" placeholder="exemple@gmail.com" value={form.email} onChange={set('email')} className={inputClass}/>
        </Field>

        <Field id="signup-password" label="Password" error={errors.password}>
          <input id="signup-password" type="password" placeholder="********" value={form.password} onChange={set('password')} className={inputClass} />
        </Field>

        <Field id="signup-full-name" label="Full name" error={errors.fullName}>
          <input id="signup-full-name" type="text" placeholder="Your name" value={form.fullName} onChange={set('fullName')} className={inputClass}/>
        </Field>

        <Field id="signup-dob" label="Date of birth" error={errors.dateOfBirth}>
          <input id="signup-dob" type="date" value={form.dateOfBirth} onChange={set('dateOfBirth')} className={inputClass}/>
        </Field>

        <Field id="signup-city" label="City" error={errors.city}>
          <input id="signup-city" type="text" placeholder="Your city" value={form.city} onChange={set('city')} className={inputClass}/>
        </Field>

        <Field id="signup-phone" label="Phone number" error={errors.phoneNumber}>
          <input id="signup-phone" type="tel" placeholder="+212 6 00 00 00 00" value={form.phoneNumber} onChange={set('phoneNumber')} className={inputClass}/>
        </Field>

        <Field id="signup-blood" label="Blood type">
          <Select id="signup-blood" options={SIGNUP_BLOOD_OPTIONS} value={bloodType} onChange={setBloodType}/>
        </Field>

        <Field id="signup-lang" label="Preferred language">
          <Select id="signup-lang" options={LOCALE_OPTIONS} value={preferredLocale} onChange={setPreferredLocale}/>
        </Field>

        <Button type="submit" version="primary" className="w-full mt-3 md:col-span-2">
          Create account
        </Button>
      </form>

      <div className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-brand-500 font-semibold hover:underline">
          Sign in
        </Link>
      </div>
    </AuthCard>
  )
}