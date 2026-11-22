import { useState } from 'react'
import Button from '../../shared_components/base/Button'
import Card from '../../shared_components/base/Card'
import Dropdown from '../../shared_components/base/Select'
import { Field, inputClass } from '../../shared_components/base/Field'
import { BLOOD_TYPE_OPTIONS, LOCALE_OPTIONS } from '../../lib/constants'
import type { BloodType, Locale } from '../../api/types'

export default function ProfilePage() {
  const [blood, setBlood] = useState<BloodType>('A_POS')
  const [lang, setLang] = useState<Locale>('en')

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-slate-900">My profile</h1>
        <span className="text-sm text-slate-500 mt-1">fatima.idrissi@gmail.com</span>
      </div>

      <Card className="mt-7 p-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-brand-50 rounded-xl text-brand-600 shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-900">My account</span>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Field id="account-full-name" label="Full name">
              <input id="account-full-name" type="text" defaultValue="Fatima Zahra Idrissi" placeholder="Your name" className={inputClass}/>
            </Field>
            <Field id="account-dob" label="Date of birth">
              <input id="account-dob" type="date" defaultValue="1998-04-15" className={inputClass} />
            </Field>
            <Field id="account-city" label="City">
              <input id="account-city" type="text" defaultValue="Rabat" placeholder="Your city" className={inputClass} />
            </Field>
            <Field id="account-phone" label="Phone number">
              <input id="account-phone" type="tel" defaultValue="+212600000000" placeholder="Your number" className={inputClass} />
            </Field>
            <Field id="account-blood" label="Blood type">
              <Dropdown options={BLOOD_TYPE_OPTIONS} value={blood} onChange={(v) => setBlood(v as BloodType)} className="w-full"/>
            </Field>
            <Field id="account-lang" label="Preferred language">
              <Dropdown options={LOCALE_OPTIONS} value={lang} onChange={(v) => setLang(v as Locale)} className="w-full"/>
            </Field>
          </div>
          <Button type="submit" version="primary" className="mt-5">
            Save
          </Button>
        </form>
      </Card>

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
    </div>
  )
}