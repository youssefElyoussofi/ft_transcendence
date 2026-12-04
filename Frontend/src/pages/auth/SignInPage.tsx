import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthCard from './AuthCard'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'
import { isEmpty, rules, validate } from '../../lib/validate'
import { useAuth } from '../../auth/useAuth'
import { translateError } from '../../i18n/translateError'
import Notice from '../../shared_components/base/Notice'
import { buttonClass } from '../../shared_components/base/buttonStyles'
import { useTranslation } from 'react-i18next'
import { GoogleIcon } from '../../shared_components/base/icons'

export default function SignInPage() {
  const {login} = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const location = useLocation()
  const navigate = useNavigate()
  const {t} = useTranslation();

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate(form, {
      email: [rules.required(), rules.email()],
      password: [rules.required()],
    })
    setErrors(found as Record<string, string>)
    setServerError(null)
    if(!isEmpty(found))
      return;
    try {
      setBusy(true)
      const res = await login(form.email, form.password);
      if(res.twoFactorRequired)
        navigate('/auth/2fa' + location.search , {state: {challengeToken: res.challengeToken}})
    } catch(err) {
        setServerError(translateError(err))
    } finally {
      setBusy(false)
    }
  }

  
  return (
    <AuthCard title={t('auth.loginTitle')} subtitle={t('auth.loginSubtitle')}>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Field id="signin-email" label={t('auth.email')} error={errors.email}>
          <input id="signin-email" type="email" autoComplete="email" placeholder="exemple@gmail.com" value={form.email} onChange={set('email')} className={inputClass}/>
        </Field>

        <Field id="signin-password" label={t('auth.password')} error={errors.password}>
          <input id="signin-password" type="password" autoComplete="current-password" placeholder="********" value={form.password} onChange={set('password')} className={inputClass}/>
        </Field>


        <Notice kind="error">{serverError}</Notice>
        <Button busy={busy} type="submit" version="primary" className="w-full mt-3">
          {t("auth.signIn")}
        </Button>
      </form>

      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-slate-300" />
        <span className="text-sm text-slate-500">{t('auth.orContinueWith')}</span>
        <div className="flex-1 h-px bg-slate-300" />
      </div>

      <div className="space-y-3">
        <a href="/oauth2/authorization/google" className={buttonClass('secondary', 'md', 'w-full gap-3')}>
          <GoogleIcon/>
          {t('auth.google')}
        </a>
        <a href="/oauth2/authorization/ft" className={buttonClass('secondary', 'md', 'w-full gap-3')}>
          <span className="font-bold text-lg leading-none">42</span>
           {t('auth.ft')}
        </a>
      </div>

      <div className="mt-8 text-center text-sm text-slate-600">
        {t('auth.noAccount')}
        <br />
        <Link to="/auth/register" className="text-brand-500 font-semibold hover:underline">
          {t('auth.signUp')}
        </Link>
      </div>
    </AuthCard>
  )
}