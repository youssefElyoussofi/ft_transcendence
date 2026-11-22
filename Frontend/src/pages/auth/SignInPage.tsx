import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthCard from './AuthCard'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'
import { rules, validate } from '../../lib/validate'
import { useAuth } from '../../auth/useAuth'
import { translateError } from '../../i18n/translateError'
import Notice from '../../shared_components/base/Notice'
import { buttonClass } from '../../shared_components/base/buttonStyles'
import { useTranslation } from 'react-i18next'

export default function SignInPage() {
  const isEmpty = (obj: Record<string, string>) => Object.keys(obj).length === 0;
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
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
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