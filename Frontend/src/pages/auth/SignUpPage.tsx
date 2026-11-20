import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import Dropdown from "../../shared_components/base/DropDwon"
// import { useState } from "react";
import { Field, inputClass } from "../../shared_components/base/Firld";

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../../api'
import { useAuth } from '../../auth/useAuth'
import { translateError } from '../../i18n/translateError'
import type { BloodType, Locale } from '../../api/types'

import { useTranslation } from 'react-i18next'

export default function SignUp() {


        const { t } = useTranslation()
        
        const { setUser } = useAuth()
        const navigate = useNavigate()
        const [form, setForm] = useState({ email: '', password: '', name: '', dateOfBirth: '', city: '', phoneNumber: '' })
        const [bloodType, setBloodType] = useState<BloodType | null>(null)
        const [locale, setLocale] = useState<Locale>('fr')
        const [busy, setBusy] = useState(false)
        const [error, setError] = useState<string | null>(null)
        const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
        setForm(f => ({ ...f, [k]: e.target.value }))

        async function onSubmit(e: FormEvent) {
        e.preventDefault()
        setBusy(true); setError(null)
        try {
            const res = await api.auth.register({ ...form, phoneNumber: form.phoneNumber || null,
                                                bloodType, preferredLocale: locale })
            setUser(res.user)                       // the API signed them in; tell AuthProvider
            navigate('/donor/dashboard', { replace: true })
        } catch (err) { setError(translateError(err)) }
        finally { setBusy(false) }
        }

    const LANG_OPTIONS = [
        { value: 'en', label: 'English' },
        { value: 'fr', label: 'Français' },
        { value: 'ar', label: 'Arab' }
    ]
    const BLOOD_OPTIONS = [
        { value: 'A_POS', label: 'A+' },
        { value: 'B_NEG', label: 'B-' },
    ]
    // const [blood, setBlood] = useState("A+")
    // const [lang, setLang] = useState("English")
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 md:p-8">
            <Card version="default" className="w-full max-w-5xl flex flex-col md:flex-row">

                <div className="hidden md:rounded-l-3xl md:flex md:w-1/2 bg-brand-500 text-white p-8 md:p-10 flex-col justify-between relative overflow-hidden">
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
                        <h2 className="text-2xl font-bold text-slate-900">{t('auth.registerTitle')}</h2>
                        <p className="text-sm text-slate-500 mt-2">{t('auth.registerSubtitle')}</p>
                    </div>

                    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field id="signup-email" label={t('auth.email')}>
                            <input id="signup-email" type="email" placeholder="exemple@gmail.com" className={inputClass} value={form.email} onChange={set('email')}/>
                        </Field>

                        <Field id="signup-password" label={t('auth.password')}>
                            <input id="signup-password" type="password" placeholder="********" className={inputClass} value={form.password} onChange={set('password')}/>
                        </Field>

                        <Field id="signup-full-name" label={t('auth.name')}>
                            <input id="signup-full-name" type="text"  placeholder="Your name" className={inputClass} value={form.name} onChange={set('name')}/>
                        </Field>

                        <Field id="signup-dob" label={t('auth.dateOfBirth')}>
                            <input id="signup-dob" type="date" className={inputClass} value={form.dateOfBirth} onChange={set('dateOfBirth')}/>
                        </Field>

                        <Field id="signup-city" label={t('auth.city')}>
                            <input id="signup-city" type="text" placeholder="Your city" className={inputClass} value={form.city} onChange={set('city')}/>
                        </Field>

                        <Field id="signup-phone" label={t('auth.phoneNumber')}>
                            <input id="signup-phone" type="tel"  placeholder="Your number" className={inputClass} value={form.phoneNumber} onChange={set('phoneNumber')}/>
                        </Field>

                        <Field id="signup-blood" label={t('auth.bloodType')}>
                            <Dropdown options={BLOOD_OPTIONS} value={bloodType} changement={v => setBloodType(v as BloodType)} className="w-full" />
                        </Field>

                        <Field id="signup-lang" label={t('auth.preferredLanguage')}>
                            <Dropdown value={locale} changement={v => setLocale(v as Locale)} options={LANG_OPTIONS} className="w-full"/>
                        </Field>
                        {error && <p role="alert" className="text-sm text-brand-700  md:col-span-2">{error}</p>}
                        <Button type="submit" busy={busy} version="primary" className="w-full mt-3 md:col-span-2">
                            {t('auth.signUp')}
                        </Button>
                    </form>
                     <p className="text-sm text-center mt-4">{t('auth.haveAccount')}{' '}
                        <Link to="/auth/login" className="text-brand-500 font-semibold hover:underline">{t('auth.signIn')}</Link>
                    </p>
                </div>
            </Card>
        </div>
    );
}
