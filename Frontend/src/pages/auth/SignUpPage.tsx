import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthCard from './AuthCard'
import Button from '../../shared_components/base/Button'
import Select, { type Option } from '../../shared_components/base/Select'
import { Field, inputClass } from '../../shared_components/base/Field'
import { BLOOD_TYPE_OPTIONS, LOCALE_OPTIONS } from '../../lib/constants'
import { isEmpty, rules, validate } from '../../lib/validate'
import type { BloodType, IsoDate, Locale, RegisterRequest } from '../../api/types'
import { api, ApiError } from '../../api'
import { translateError } from '../../i18n/translateError'
import Notice from '../../shared_components/base/Notice'
import { useTranslation } from 'react-i18next'
import { setLocale } from '../../i18n'
import { buttonClass } from '../../shared_components/base/buttonStyles'

type formType = {
  email: string,
  password: string,
  name: string,
  dateOfBirth: IsoDate,
  city: string,
  phoneNumber: string
}

type BloodChoice = BloodType | 'UNKNOWN'

function toRegisterRequest(form: formType, bloodType: BloodChoice , preferredLocale: Locale) : RegisterRequest{
  const email = form.email.trim()
  const password = form.password
  const name = form.name.trim()
  const dateOfBirth = form.dateOfBirth
  const city = form.city.trim()
  const phoneNumber = form.phoneNumber.trim() || null
  return {
    email: email,
    password: password,
    name: name,
    dateOfBirth: dateOfBirth,
    city: city,
    phoneNumber: phoneNumber,
    bloodType: bloodType === 'UNKNOWN' ? null : bloodType,
    preferredLocale: preferredLocale
  }
}

export default function SignUpPage() {
  const {t, i18n} = useTranslation()
  const [busy, setBusy] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [form, setForm] = useState({
    email: '',
    password: '',
    name: '',
    dateOfBirth: '',
    city: '',
    phoneNumber: '',
  })
  const [bloodType, setBloodType] = useState<BloodChoice>('UNKNOWN')
  const [preferredLocale, setPreferredLocale] = useState<Locale>(i18n.language as Locale)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const bloodOptions: Option<BloodChoice>[] = [
    ...BLOOD_TYPE_OPTIONS,
    { value: 'UNKNOWN', label: t('auth.bloodTypeUnknown') },
  ]

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate(form, {
      email: [rules.required(), rules.email(), rules.length(3, 255)],
      password: [rules.required(), rules.password()],
      name: [rules.required(), rules.length(2, 120)],
      dateOfBirth: [rules.required(), rules.past()],
      city: [rules.required(), rules.length(2, 120)],
      phoneNumber: [rules.phone()],
    })
    setErrors(found as Record<string, string>)
    setServerError(null)
    if(!isEmpty(found))
      return;
    try {
      setBusy(true)
      await api.auth.register(toRegisterRequest(form, bloodType, preferredLocale))
      setLocale(preferredLocale)
      setSuccess(true)
    } catch(err) {
      if(err instanceof ApiError && err.code === "EMAIL_ALREADY_USED")
        setErrors({email: translateError(err)})
      else if(err instanceof ApiError && err.code === "VALIDATION_FAILED") {
        let error: Record<string, string>= {}
        err.details?.forEach(line => {
          const [key, msg] = line.split(": ");
          if(!error[key.trim()])
          error = {...error, [key.trim()]: msg.trim()}
        })
        setErrors(error); 
      }
      else
        setServerError(translateError(err))
    } finally {
      setBusy(false)
    }

  }

  return (
    <AuthCard title={t('auth.registerTitle')} subtitle={t('auth.registerSubtitle')}>
      {
        !success
        ?
        (<div>
        <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field id="signup-email" label={t('auth.email')} error={errors.email}>
            <input id="signup-email" type="email" autoComplete="email" placeholder="exemple@gmail.com" value={form.email} onChange={set('email')} className={inputClass}/>
          </Field>

          <Field id="signup-password" label={t('auth.password')} error={errors.password}>
            <input id="signup-password" type="password" autoComplete="new-password" placeholder="********" value={form.password} onChange={set('password')} className={inputClass} />
          </Field>

          <Field id="signup-full-name" label={t('auth.name')} error={errors.name}>
            <input id="signup-full-name" type="text" autoComplete="name" placeholder={t('auth.namePlaceholder')} value={form.name} onChange={set('name')} className={inputClass}/>
          </Field>

          <Field id="signup-dob" label={t('auth.dateOfBirth')} error={errors.dateOfBirth}>
            <input id="signup-dob" type="date" value={form.dateOfBirth} onChange={set('dateOfBirth')} className={inputClass}/>
          </Field>

          <Field id="signup-city" label={t('auth.city')} error={errors.city}>
            <input id="signup-city" type="text" autoComplete="address-level2" placeholder={t('auth.cityPlaceholder')} value={form.city} onChange={set('city')} className={inputClass}/>
          </Field>

          <Field id="signup-phone" label={t('auth.phoneNumber')} error={errors.phoneNumber}>
            <input id="signup-phone" type="tel" autoComplete="tel" dir="ltr" placeholder="+212 6 00 00 00 00" value={form.phoneNumber} onChange={set('phoneNumber')} className={inputClass}/>
          </Field>

          <Field id="signup-blood" label={t('auth.bloodType')}>
            <Select id="signup-blood" options={bloodOptions} value={bloodType} onChange={setBloodType}/>
          </Field>

          <Field id="signup-lang" label={t('auth.preferredLanguage')}>
            <Select id="signup-lang" options={LOCALE_OPTIONS} value={preferredLocale} onChange={setPreferredLocale}/>
          </Field>

          <Notice kind="error">{serverError}</Notice>
          <Button busy={busy} type="submit" version="primary" className="w-full mt-3 md:col-span-2">
            {t('auth.signUp')}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          {t('auth.haveAccount')}{' '}
          <Link to="/auth/login" className="text-brand-500 font-semibold hover:underline">
            {t('auth.signIn')}
          </Link>
        </div>
      </div>)
      :
      (
        <div className="flex flex-col items-center gap-4">
          <Notice kind="ok">{t('auth.registerSuccess')}</Notice>
          <Link to="/auth/login" className={buttonClass('primary', 'md', 'mt-10')}>{t('auth.signIn')}</Link>
        </div>
      )
    }

    </AuthCard>
  )
}