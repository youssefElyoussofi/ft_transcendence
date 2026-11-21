import type { ReactNode } from 'react'
import Card from '../../shared_components/base/Card'
import { LogoDropIcon, PinIcon, CalendarIcon } from '../../shared_components/base/icons'

const STEPS = [
  { text: 'Find a center', icon: <PinIcon /> },
  {
    text: 'Answer a few questions',
    icon: (
      <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  { text: 'Book your slot', icon: <CalendarIcon /> },
]

interface AuthCardProps {
  title: string
  subtitle?: string
  children: ReactNode
}

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 md:p-8">
      <Card version="default" className="w-full max-w-5xl flex flex-col md:flex-row overflow-hidden">
        <aside className="hidden md:flex md:w-1/2 bg-brand-500 text-white p-8 md:p-10 flex-col justify-between relative overflow-hidden">
          <div>
            <div className="flex items-center gap-2 mb-16">
              <LogoDropIcon />
              <span className="font-bold tracking-tight text-lg">RedDrop</span>
            </div>
            <h1 className="text-4xl font-bold mb-10">Give blood. Save a life</h1>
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
            One donation can save up to three lives
          </span>
        </aside>

        <section className="w-full md:w-1/2 p-6 md:p-12 lg:px-16">
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500 mt-2">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </section>
      </Card>
    </div>
  )
}