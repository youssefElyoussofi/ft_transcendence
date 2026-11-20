import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import { Field, inputClass } from "../../shared_components/base/Firld";
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'
import { translateError } from '../../i18n/translateError'
import type { SystemRole } from '../../api/types'

import { useTranslation } from 'react-i18next'

const HOME: Record<SystemRole, string> = {
  DONOR_USER: '/donor/dashboard', CENTER_STAFF: '/staff/board', SYSTEM_ADMIN: '/admin/users'
}
export default function SignIn() {

    const { t } = useTranslation()
    const { login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function onSubmit(e: FormEvent) {
        e.preventDefault()
        setBusy(true); setError(null)
        try {
            const res = await login(form.email, form.password)
            if (res.twoFactorRequired) navigate('/auth/2fa', { state: { challengeToken: res.challengeToken } })
            else if (res.user) navigate(HOME[res.user.role], { replace: true })
        } catch (err) { setError(translateError(err)) }
        finally { setBusy(false) }
      }



    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 md:p-8">
            <Card version="default" className="w-full max-w-5xl flex flex-col md:flex-row overflow-hidden p-0">

                <div className="hidden md:flex md:w-1/2 bg-brand-500 text-white p-8 md:p-10 flex-col justify-between relative overflow-hidden">
                    <div className="relative">

                        <div className="flex items-center gap-2 mb-16">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                            </svg>
                            <span className="font-bold tracking-tight text-lg">RedDrop</span>
                        </div>
                        <h1 className="text-4xl font-bold mb-10">{t('home.title')}</h1>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                <span className="font-medium text-white/90">{t('home.step1Title')}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span className="font-medium text-white/90">{t('home.step2Title')}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                <span className="font-medium text-white/90">{t('home.step3Title')}</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <span className="text-sm font-medium text-white/80">{t('home.fact1')}</span>
                    </div>
                </div>




                <div className="w-full md:w-1/2 p-2 md:p-12 lg:px-16">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">{t('auth.loginTitle')}</h2>
                        <p className="text-sm text-slate-500 mt-2">{t('auth.loginSubtitle')}</p>
                    </div>

                    <form onSubmit={onSubmit} className="space-y-4">
                        <Field id="signin-email" label={t('auth.email')}>
                            <input id="signin-email" type="email" autoComplete="email" placeholder="exemple@gmail.com" className={inputClass} value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}/>
                        </Field>

                        <Field id="signin-password" label={t('auth.password')}>
                            <input id="signin-password" type="password" autoComplete="current-password" placeholder="********" className={inputClass} value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}/>
                        </Field>
                        {error && <p role="alert" className="text-sm text-brand-700">{error}</p>}
                        <Button type="submit" busy={busy} version="primary" className="w-full mt-3">
                            {t('auth.signIn')}
                        </Button>
                    </form>
                    <div className="flex items-center gap-4 my-8">
                        <div className="flex-1 h-px bg-slate-300"></div>
                        <span>{t('auth.orContinueWith')}</span>
                        <div className="flex-1 h-px bg-slate-300"></div>
                    </div>
                    <div className="space-y-3">
                        <Button type="button" version="secondary" className="w-full gap-3">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            {t('auth.google')}
                        </Button>
                        <Button type="button" version="secondary" className="w-full gap-3">
                            <span className="font-bold text-lg leading-none">42</span>
                            {t('auth.ft')}
                        </Button>
                    </div>
                    <div className="mt-8 text-center">
                        {t('auth.noAccount')}<br />
                        <Link to="/auth/register" className="text-brand-500 font-semibold hover:underline">{t('auth.signUp')}</Link>
                    </div>
                </div>
            </Card>
        </div>
    );
}
