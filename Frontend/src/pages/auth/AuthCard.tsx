import {type ReactNode } from 'react'
import Card from '../../shared_components/base/Card'
import { LogoDropIcon, PinIcon, CalendarIcon, QuestionIcon, GlobeIcon } from '../../shared_components/base/icons'
import { useTranslation } from 'react-i18next'
import Select from '../../shared_components/base/Select'
import i18n, { setLocale } from '../../i18n'
import type { Locale } from '../../api/types'
import { LOCALE_OPTIONS } from '../../lib/constants'

interface AuthCardProps {
  title: string
  subtitle?: string
  children: ReactNode
}

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {

  const {t} = useTranslation();

  const STEPS = [
  { text: t('home.step1Title'), icon: <PinIcon /> },
  { text: t('home.step2Title'), icon: <QuestionIcon /> },
  { text: t('home.step3Title'), icon: <CalendarIcon /> },
]

  return (
    <>
    
                    
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 p-4 md:p-8">
      
      <Select
        value={(i18n.language?.slice(0, 2) as Locale) || 'en'}
        onChange={(l) => setLocale(l)}
        icon={<GlobeIcon />}
        options={LOCALE_OPTIONS}
      />
      <Card version="default" className="w-full max-w-5xl flex flex-col md:flex-row">
        <aside className="hidden md:flex md:w-1/2 bg-brand-500 text-white p-8 md:p-10 flex-col justify-between relative overflow-hidden md:rounded-s-3xl">
          <div>
            <div className="flex items-center gap-2 mb-16">
              <LogoDropIcon />
              <span className="font-bold tracking-tight text-lg">RedDrop</span>
            </div>
            <h1 className="text-4xl font-bold mb-10">{t('home.title')}</h1>
            <ul className="space-y-4">
              {STEPS.map((s) => (
                <li key={s.text} className="flex items-center gap-3">
                  {s.icon}
                  <span className="font-medium text-white/90">{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <span className="text-sm font-medium text-white/80">
            {t('home.fact1')}
          </span>
        </aside>

        <section className="w-full md:w-1/2 p-6 md:p-12 lg:px-16">
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500 mt-2">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </section>
      </Card>
    </div>
    </>
  )
}