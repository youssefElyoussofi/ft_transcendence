import { useState, type ChangeEvent, type FormEvent } from 'react'
import Button from '../../shared_components/base/Button'
import Card from '../../shared_components/base/Card'
import Dropdown, { type Option } from '../../shared_components/base/Select'
import { Field, inputClass } from '../../shared_components/base/Field'
import { BLOOD_TYPE_OPTIONS, LOCALE_OPTIONS } from '../../lib/constants'
import type { BloodType, IsoDate, Locale, ProfileRequest, User } from '../../api/types'
import { useTranslation } from 'react-i18next'
import { rules, validate } from '../../lib/validate'
import { api, ApiError } from '../../api'
import { useAuth } from '../../auth/useAuth'
import { translateError } from '../../i18n/translateError'
import Notice from '../../shared_components/base/Notice'
import { Navigate, useLocation } from 'react-router-dom'
import { setLocale } from '../../i18n'

type BloodChoice = BloodType | 'UNKNOWN'

type profileFormType = {
  name: string,
  dateOfBirth: IsoDate,
  city: string,
  phoneNumber: string
}

function toProfileRequest(form: profileFormType, bloodType: BloodChoice , preferredLocale: Locale) : ProfileRequest{
  const name = form.name.trim()
  const dateOfBirth = form.dateOfBirth
  const city = form.city.trim()
  const phoneNumber = form.phoneNumber.trim() || null
  return {
    name: name,
    dateOfBirth: dateOfBirth,
    city: city,
    phoneNumber: phoneNumber,
    bloodType: bloodType === 'UNKNOWN' ? null : bloodType,
    preferredLocale: preferredLocale
  }
}


function AccountCard({user}: {user: User}) {

  const {t} = useTranslation()
  const {setUser} = useAuth()


  const [busy, setBusy] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  const [form, setForm] = useState({
    name: user.name,
    dateOfBirth: user.dateOfBirth,
    city: user.city,
    phoneNumber: user.phoneNumber ?? '',
  })
  const [bloodType, setBloodType] = useState<BloodChoice>(user.bloodType === null ? "UNKNOWN" : user.bloodType)
  const [preferredLocale, setPreferredLocale] = useState<Locale>(user.preferredLocale)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }))

  const isEmpty = (obj: Record<string, string>) => Object.keys(obj).length === 0;

  const bloodOptions: Option<BloodChoice>[] = [
      ...BLOOD_TYPE_OPTIONS,
      { value: 'UNKNOWN', label: t('auth.bloodTypeUnknown') },
    ]

  async function onSubmit(e: FormEvent) {
      e.preventDefault()
      const found = validate(form, {
        name: [rules.required(), rules.length(2, 120)],
        dateOfBirth: [rules.required(), rules.past()],
        city: [rules.required(), rules.length(2, 120)],
        phoneNumber: [rules.phone()],
      })
      setErrors(found)
      setServerError(null)
      setSaved(false)
      if(!isEmpty(found))
        return;
      try {
        setBusy(true)
        const userResponse = await api.me.update(toProfileRequest(form, bloodType, preferredLocale))
        setUser(userResponse)
        setLocale(userResponse.preferredLocale)
        setSaved(true)
      } catch(err) {
        if(err instanceof ApiError && err.code === "VALIDATION_FAILED") {
          let error: Record<string, string>= {}
          err.details?.forEach(line => {
            const [key, msg] = line.split(": ");
            if(!error[key.trim()] && msg && msg.trim())
              error = {...error, [key.trim()]: msg.trim()}
          })
          if(isEmpty(error))
            setServerError(translateError(err))
          else
            setErrors(error); 
        }
        else
          setServerError(translateError(err))
      } finally {
        setBusy(false)
      }
  
    }

  return (
    <Card className="mt-7 p-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-brand-50 rounded-xl text-brand-600 shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-900">{t('donor.accountTitle')}</span>
        </div>

        <form onSubmit={onSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Field id="account-full-name" label={t('auth.name')} error={errors.name}>
              <input id="account-full-name" type="text" placeholder={t('auth.namePlaceholder')} autoComplete="name" className={inputClass} value={form.name} onChange={set('name')}/>
            </Field>
            <Field id="account-dob" label={t('auth.dateOfBirth')} error={errors.dateOfBirth}>
              <input id="account-dob" type="date" autoComplete="bday" className={inputClass} value={form.dateOfBirth} onChange={set('dateOfBirth')}/>
            </Field>
            <Field id="account-city" label={t('auth.city')} error={errors.city}>
              <input id="account-city" type="text" placeholder={t('auth.cityPlaceholder')} autoComplete="address-level2" className={inputClass} value={form.city} onChange={set('city')} />
            </Field>
            <Field id="account-phone" label={t('auth.phoneNumber')} error={errors.phoneNumber}>
              <input id="account-phone" type="tel" placeholder={t('auth.phonePlaceholder')} autoComplete="tel" dir="ltr" className={inputClass} value={form.phoneNumber} onChange={set('phoneNumber')} />
            </Field>
            <Field id="account-blood" label={t('auth.bloodType')} error={errors.bloodType}>
              <Dropdown options={bloodOptions} value={bloodType} onChange={setBloodType} className="w-full"/>
            </Field>
            <Field id="account-lang" label={t('auth.preferredLanguage')} error={errors.preferredLocale}>
              <Dropdown options={LOCALE_OPTIONS} value={preferredLocale} onChange={setPreferredLocale} className="w-full"/>
            </Field>
          </div>

          <Notice kind="error" >{serverError}</Notice>
          {saved && <Notice kind="ok"> {t('donor.profileSaved')} </Notice>}

          <Button busy={busy} type="submit" version="primary" className="mt-5">
            {t('common.save')}
          </Button>
        </form>
      </Card>
  )
}


function PasswordCard() {
  return (
      <Card className="mt-6 p-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-900">Password</span>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-4">
          <Field id="current-password" label="Current password">
            <input id="current-password" type="password" className={inputClass} />
          </Field>

          <Field id="new-password" label="New password" hint="Must be at least 8 characters">
            <input id="new-password" type="password" className={inputClass} />
          </Field>
          <div className="md:col-span-2">
            <Button type="submit" version="secondary" className="text-slate-800 w-max">
              Change Password
            </Button>
          </div>
        </form>
      </Card>
  )
}

function TwoFactorCard() {
  return (
      <Card className="p-6 mt-6 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-900">Two-step verification</span>
        </div>
        <span className="text-sm text-slate-500">
          Add a second step at sign-in with an authenticator app.
        </span>
        <Button className="w-max">Turn on</Button>
      </Card>
  )
}

export default function ProfilePage() {

  const {t} = useTranslation()
  const {user} = useAuth()
  const location = useLocation()
    if(!user)
      return <Navigate to={"/auth/login" +  location.search} replace />

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-slate-900">{t('donor.profileTitle')}</h1>
        <span className="text-sm text-slate-500 mt-1">{user.email}</span>
      </div>
      <AccountCard user={user}/>
      <PasswordCard />
      <TwoFactorCard />
    </div>
  )
}