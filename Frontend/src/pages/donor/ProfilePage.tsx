import { useState, type ChangeEvent, type FormEvent } from 'react'
import Button from '../../shared_components/base/Button'
import Card from '../../shared_components/base/Card'
import Dropdown, { type Option } from '../../shared_components/base/Select'
import { Field, inputClass } from '../../shared_components/base/Field'
import { BLOOD_TYPE_OPTIONS, LOCALE_OPTIONS } from '../../lib/constants'
import type { BloodType, IsoDate, Locale, ProfileRequest, TwoFactorSetup, User } from '../../api/types'
import { useTranslation } from 'react-i18next'
import { isEmpty, rules, validate } from '../../lib/validate'
import { api, ApiError } from '../../api'
import { useAuth } from '../../auth/useAuth'
import { translateError } from '../../i18n/translateError'
import Notice from '../../shared_components/base/Notice'
import { Navigate, useLocation } from 'react-router-dom'
import { setLocale } from '../../i18n'

type BloodChoice = BloodType | 'UNKNOWN'

// The backend's validation messages are in English: show our own, chosen by field.
const FIELD_MESSAGE: Record<string, string> = {
  dateOfBirth: 'validation.pastDate',
  phoneNumber: 'validation.phone',
  name: 'validation.length',
  city: 'validation.length',
}
const SHOWN_FIELDS = ['name', 'dateOfBirth', 'city', 'phoneNumber', 'bloodType', 'preferredLocale']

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
            const field = line.split(":")[0].trim()
            if(SHOWN_FIELDS.includes(field) && !error[field])
              error = {...error, [field]: t(FIELD_MESSAGE[field] ?? 'validation.invalid')}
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
              <input id="account-dob" type="date" className={inputClass} value={form.dateOfBirth} onChange={set('dateOfBirth')}/>
            </Field>
            <Field id="account-city" label={t('auth.city')} error={errors.city}>
              <input id="account-city" type="text" placeholder={t('auth.cityPlaceholder')} autoComplete="address-level2" className={inputClass} value={form.city} onChange={set('city')} />
            </Field>
            <Field id="account-phone" label={t('auth.phoneNumber')} error={errors.phoneNumber}>
              <input id="account-phone" type="tel" placeholder={t('auth.phonePlaceholder')} autoComplete="tel" dir="ltr" className={inputClass} value={form.phoneNumber} onChange={set('phoneNumber')} />
            </Field>
            <Field id="account-blood" label={t('auth.bloodType')} error={errors.bloodType}>
              <Dropdown id="account-blood" options={bloodOptions} value={bloodType} onChange={setBloodType} className="w-full"/>
            </Field>
            <Field id="account-lang" label={t('auth.preferredLanguage')} error={errors.preferredLocale}>
              <Dropdown id="account-lang" options={LOCALE_OPTIONS} value={preferredLocale} onChange={setPreferredLocale} className="w-full"/>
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


function PasswordCard({user} : {user: User}) {

  const {t} = useTranslation()
  const {setUser} = useAuth()

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const [busy, setBusy] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  


  async function onSubmit(e: FormEvent) {
      e.preventDefault()

      setServerError(null)
      setSuccess(false)

      const found = validate({currentPassword, newPassword}, {
        currentPassword: user.hasPassword ? [rules.required()] : [],
        newPassword: [rules.required(), rules.password()]
      })

      setErrors(found)
      if(!isEmpty(found)) {
        return
      }

      setBusy(true)
      try{
        await api.auth.setPassword(user.hasPassword ? currentPassword : null, newPassword)
        setUser({...user, hasPassword: true})
        setSuccess(true)
        setCurrentPassword('')
        setNewPassword('')
      }
      catch(err) {
        if(err instanceof ApiError  && err.code === "INVALID_CREDENTIALS")
          setErrors({currentPassword: t('donor.wrongCurrentPassword')})
        else
          setServerError(translateError(err))
      }
      finally {
        setBusy(false)
      }
  }


  return (
      <Card className="mt-6 p-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-900">{t('donor.passwordTitle')}</span>
        </div>

        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-4">
          {!user.hasPassword && <p className="md:col-span-2 text-sm text-slate-500">{t('donor.oauthOnlyHint')}</p>}
          {user.hasPassword && <Field id="current-password" label={t('auth.currentPassword')} error={errors.currentPassword}>
            <input id="current-password" type="password" autoComplete="current-password" className={inputClass} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}/>
          </Field>}

          <Field id="new-password" label={t('auth.newPassword')} hint={t('auth.passwordHint')} error={errors.newPassword}>
            <input id="new-password" type="password" autoComplete="new-password" className={inputClass} value={newPassword} onChange={(e) => setNewPassword(e.target.value)}/>
          </Field>
          <div className="md:col-span-2">
            <Notice kind="error">{serverError}</Notice>
            {success && <Notice kind="ok">{t('donor.passwordSaved')}</Notice>}
            <Button busy={busy} type="submit" version="secondary" className="text-slate-800 w-max">
              {user.hasPassword ? t('donor.changePassword') : t('donor.setPassword')}
            </Button>
          </div>
        </form>
      </Card>
  )
}

function TwoFactorCard({user} : {user: User}) {

  const {t} = useTranslation()
  const {setUser} = useAuth()

  const [setup, setSetup] = useState<TwoFactorSetup | null>(null)

  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [disableCode, setDisableCode] = useState('')


  const [busy, setBusy] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const [showDisable, setShowDisable] = useState(false)

  const isOff = !user.twoFactorEnabled && !setup


  async function setup2fa() {
    setSuccess(null)
    setServerError(null)
    setBusy(true)
    try {
      const res = await api.auth.setup2fa()
      setSetup(res)
    } catch(err) {
      setServerError(translateError(err))
    } finally {
      setBusy(false)
    }
  }

  async function confirm2fa(e: FormEvent) {
    e.preventDefault()
    setServerError(null)
    setSuccess(null)
    if (!/^\d{6}$/.test(code)) {
      setServerError(t('validation.codeFormat'))
      return
    }
    setBusy(true)
    try {
      await api.auth.enable2fa(code)
      setUser({ ...user, twoFactorEnabled: true })
      setSetup(null)
      setCode('')
      setSuccess(t('auth.twoFactorEnabled'))
    } catch (err) {
      setServerError(translateError(err))   // wrong code: setup stays, the user can try again
    } finally {
      setBusy(false)
    }
  }

  function closeDisable() {
    setShowDisable(false)
    setPassword('')
    setDisableCode('')
    setServerError(null)
  }

  async function disable2fa(e: FormEvent) {
    e.preventDefault()
    setServerError(null)
    setSuccess(null)
    // 6-digit app code or 8-character backup code
    if (!password || !/^\d{6}$|^[A-Za-z0-9]{8}$/.test(disableCode)) {
      setServerError(t('validation.codeFormat'))
      return
    }
    setBusy(true)
    try {
      await api.auth.disable2fa(password, disableCode)
      setUser({ ...user, twoFactorEnabled: false })
      closeDisable()
      setSuccess(t('auth.twoFactorDisabled'))
    } catch (err) {
      setServerError(translateError(err))   // wrong password or wrong code
    } finally {
      setBusy(false)
    }
  }

  return (
      <Card className="p-6 mt-6 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-900">{t('donor.twoFactorTitle')}</span>
        </div>
        {isOff &&
          <>
            <span className="text-sm text-slate-500">
              {t('donor.twoFactorOffText')}
            </span>
            <Notice kind="ok">{success}</Notice>
            <Notice kind="error">{serverError}</Notice>
            <Button busy={busy} onClick={setup2fa} className="w-max">{t('donor.enableTwoFactor')}</Button>
          </>
        }
        {setup !== null &&
          <>
            {setup.qrDataUri && (
              <>
                <p className="text-sm text-slate-600">{t('donor.scanQr')}</p>
                <img src={setup.qrDataUri} alt="" className="w-44 h-44 rounded-xl border border-slate-200" />
              </>
            )}

            <p className="text-sm text-slate-500">
              {t('donor.orEnterSecret')}{' '}
              <code dir="ltr" className="font-mono text-slate-800 break-all">{setup.secret}</code>
            </p>

            <div>
              <p className="text-sm font-semibold text-slate-700">{t('donor.backupCodesTitle')}</p>
              <p className="text-sm text-slate-500">{t('donor.backupCodesText')}</p>
              <ul dir="ltr" className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-sm text-slate-800">
                {setup.backupCodes.map(c => (
                  <li key={c} className="rounded-lg bg-slate-100 px-2 py-1 text-center">{c}</li>
                ))}
              </ul>
            </div>

            <form onSubmit={confirm2fa} className="flex flex-col gap-3">
              <Field id="twofa-setup-code" label={t('auth.twoFactorCode')}>
                <input id="twofa-setup-code" type="text" inputMode="numeric" autoComplete="one-time-code" dir="ltr"
                       className={inputClass} value={code}
                       onChange={(e) => setCode(e.target.value.replaceAll(' ', '').slice(0, 6))} />
              </Field>
              <Notice kind="error">{serverError}</Notice>
              <Button type="submit" busy={busy} className="w-max">{t('common.confirm')}</Button>
            </form>
          </>
        }
        {
          user.twoFactorEnabled &&
          <>
            <p className="text-sm text-slate-500">{t('donor.twoFactorOnText')}</p>
            <Notice kind="ok">{success}</Notice>

            {user.role === 'DONOR_USER' && (
              !user.hasPassword
                ? <p className="text-sm text-slate-500">{t('donor.disableNeedsPassword')}</p>
                : !showDisable
                  ? <Button version="secondary" className="w-max" onClick={() => { setSuccess(null); setShowDisable(true) }}>
                      {t('donor.disableTwoFactor')}
                    </Button>
                  : <form onSubmit={disable2fa} className="flex flex-col gap-3">
                      <p className="text-sm text-slate-500">{t('donor.disableTwoFactorText')}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field id="twofa-disable-password" label={t('auth.password')}>
                          <input id="twofa-disable-password" type="password" autoComplete="current-password"
                                 className={inputClass} value={password}
                                 onChange={(e) => setPassword(e.target.value)} />
                        </Field>
                        <Field id="twofa-disable-code" label={t('auth.twoFactorCode')}>
                          <input id="twofa-disable-code" type="text" autoComplete="one-time-code" dir="ltr"
                                 className={inputClass} value={disableCode}
                                 onChange={(e) => setDisableCode(e.target.value.replaceAll(' ', '').slice(0, 8))} />
                        </Field>
                      </div>
                      <Notice kind="error">{serverError}</Notice>
                      <div className="flex gap-3">
                        <Button type="submit" busy={busy}>{t('common.confirm')}</Button>
                        <Button version="secondary" onClick={closeDisable}>{t('common.cancel')}</Button>
                      </div>
                    </form>
            )}
          </>
        }
      </Card>
  )
}

export default function ProfilePage() {

  const {t} = useTranslation()
  const {user, needsTwoFactorSetup} = useAuth()
  const location = useLocation()
  if(!user)
    return <Navigate to={"/auth/login" +  location.search} replace />
  return (
    <div className="max-w-2xl mx-auto mb-4">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-slate-900">{t('donor.profileTitle')}</h1>
        <span className="text-sm text-slate-500 mt-1">{user.email}</span>
      </div>
      {needsTwoFactorSetup && <Notice kind="error">{t('donor.twoFactorRequired')}</Notice>}
      <AccountCard user={user}/>
      <PasswordCard user={user} />
      <TwoFactorCard user={user} />
    </div>
  )
}