import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthCard from './AuthCard'
import { useTranslation } from 'react-i18next'
import { buttonClass } from '../../shared_components/base/buttonStyles'
import { api, ApiError } from '../../api'
import { useAuth } from '../../auth/useAuth'
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { translateError } from '../../i18n/translateError'
import type { BloodType, IsoDate, Locale, OAuthCompleteRequest } from '../../api/types'
import { isEmpty, rules, validate } from '../../lib/validate'
import { Field, inputClass } from '../../shared_components/base/Field'
import Select,  { type Option } from '../../shared_components/base/Select'
import { BLOOD_TYPE_OPTIONS, LOCALE_OPTIONS } from '../../lib/constants'
import Notice from '../../shared_components/base/Notice'
import Button from '../../shared_components/base/Button'
import { setLocale } from '../../i18n'
import { redirect } from '../../routes/roles'

type BloodChoice = BloodType | 'UNKNOWN'

type formType = {
  name: string,
  dateOfBirth: IsoDate,
  city: string,
  phoneNumber: string
}

function toCompleteForm(form: formType, bloodType: BloodChoice , preferredLocale: Locale, token: string) : OAuthCompleteRequest{

  const name = form.name.trim()
  const dateOfBirth = form.dateOfBirth
  const city = form.city.trim()
  const phoneNumber = form.phoneNumber.trim() || null
  return {
    registrationToken: token,
    name: name,
    dateOfBirth: dateOfBirth,
    city: city,
    phoneNumber: phoneNumber,
    bloodType: bloodType === 'UNKNOWN' ? null : bloodType,
    preferredLocale: preferredLocale
  }
}

function CompleteOauth({name, email, token}:{name: string | null, email: string | null, token: string} ) {
  const {setUser } = useAuth()
  const navigate = useNavigate()
  const {t, i18n} = useTranslation()


  const [bloodType, setBloodType] = useState<BloodChoice>('UNKNOWN')
  const [failed, setFailed] = useState(false)
  const [preferredLocale, setPreferredLocale] = useState<Locale>(i18n.language.slice(0, 2) as Locale)
  const [form, setForm] = useState({
    name: name ?? '',
    dateOfBirth: '',
    city: '',
    phoneNumber: '',
  })
  const [busy, setBusy] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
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
      setFailed(false)
      setErrors(found as Record<string, string>)
      setServerError(null)
      if(!isEmpty(found))
        return;
      try {
        setBusy(true)
        const res = await api.auth.completeOAuth(toCompleteForm(form, bloodType, preferredLocale, token))
        setUser(res.user)
        setLocale(res.user?.preferredLocale ?? preferredLocale)
        navigate('/donor/dashboard', {replace: true})
      } catch(err) {
        if(err instanceof ApiError) {
          if(err.code === "OAUTH_REGISTRATION_EXPIRED") {
            setServerError(translateError(err))
            setFailed(true)
          } else if(err.code === "VALIDATION_FAILED") {
            let error: Record<string, string>= {}
            err.details?.forEach(line => {
              const [key, msg] = line.split(": ");
              if(!error[key.trim()] && msg && msg.trim())
                error = {...error, [key.trim()]: msg.trim()}
            })
            setErrors(error); 
          } else {
            setServerError(translateError(err))
          }
        } else {
          setServerError(translateError(err))
        }
      } finally {
        setBusy(false)
      }
    }

    return(
      <AuthCard title={t('auth.oauthCompleteTitle')} subtitle={t('auth.oauthCompleteSubtitle',  { provider: 'Google / 42' })}>
        <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field id="signup-email" label={t('auth.email')}>
            <input id="signup-email" type="email" value={email ?? ''} className={inputClass} disabled/>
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

          {serverError && <div className="md:col-span-2">
            <Notice kind="error">{serverError}</Notice>
          </div>}
          
          {failed 
            ? 
            <Link to="/auth/login" replace className={buttonClass('primary', 'md',  'md:col-span-2')}>
              {t('auth.signIn')}
            </Link>
            :
            <Button busy={busy} type="submit" version="primary" className="w-full mt-3 md:col-span-2">
            {t('auth.oauthCompleteAction')}
            </Button>
          }
          
        </form>
      </AuthCard>
    )
}

export default function OAuthCallbackPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const {t, i18n} = useTranslation()
  const {setUser } = useAuth()

  const status = searchParams.get('status')
  const code = searchParams.get('code')
  const challenge = searchParams.get('challenge')
  const token = searchParams.get('token')
  const email = searchParams.get('email')
  const name = searchParams.get('name')
  
  const [failed, setFailed] = useState(false)
  const [failedMsg, setFailedMsg] = useState('')

  useEffect(()=>{
    if(status === 'two-factor' && challenge) {
      navigate('/auth/2fa' , {state: {challengeToken: challenge}, replace: true})
      return
    }
    if(status !== 'ok')
      return

    api.auth.me()
        .then(user =>{ 
          if(user == null) {
            setFailed(true)
            setFailedMsg(t('auth.oauthFailed'))
            return;
          }
          setUser(user)
          setLocale(user.preferredLocale)
          navigate(redirect(user.role), {replace: true})
    })
    .catch(err =>{
      setFailed(true)
      setFailedMsg(translateError(err))
    })
  },[status, challenge, navigate, setUser, t])


  if(status === 'error') {
    const msg = i18n.exists(`errors.${code}`) ? t(`errors.${code}`) : t('auth.oauthFailed')
    return (      
        <AuthCard title={t('auth.signIn')}>
          <div className="py-8 text-sm text-slate-500">{msg}</div>
          <Link to="/auth/login" replace className={buttonClass('primary', 'md', '')}>
              {t('auth.signIn')}
            </Link>
        </AuthCard>
    )
  }

  if(status === 'ok') {
    return (
      <AuthCard title={t('auth.signIn')}>
        <div className="py-8 text-sm text-slate-500">{failed ? failedMsg : t('auth.oauthWorking')}</div>
        {failed && <Link to="/auth/login" replace className={buttonClass('primary', 'md', '')}>
          {t('auth.signIn')}
        </Link>}
      </AuthCard>
    )
  }

  if(status === 'complete-profile' && token) {
    return <CompleteOauth name={name} email={email} token={token}/>
  }
  

  return (
    <AuthCard title={t('auth.signIn')}>
      <div className="py-8 text-sm text-slate-500">{t('auth.oauthFailed')}</div>
    </AuthCard>
  )
}