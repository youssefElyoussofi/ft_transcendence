import { useNavigate } from 'react-router-dom'
import Button from '../../shared_components/base/Button'
import Card from '../../shared_components/base/Card'
import StatusBadge from '../../shared_components/base/StatusBadge'

export default function DashboardPage() {
  const navigate = useNavigate()

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-slate-900">Hello Fatima Zahra Idrissi</h1>
          <span className="text-sm text-slate-500 mt-1">Donor</span>
        </div>
        <Button onClick={() => navigate('/centers')}>Book a donation</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8">
        <Card version="default" className="p-5 flex flex-col bg-amber-50!">
          <div className="flex items-center justify-center h-9 w-9 bg-green-600 text-white rounded-xl">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="font-bold text-slate-900 mt-3">You can donate today</span>
          <span className="text-sm text-slate-500 mt-0.5">
            Find a center near you and book a slot.
          </span>
        </Card>

        <Card version="default" className="p-5 flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-slate-400">Donations</span>
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-bold text-slate-900 mt-3">2</span>
        </Card>

        <Card version="default" className="p-5 flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-slate-400">Badges</span>
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7.21 15L2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
                <circle cx="12" cy="17" r="5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-3xl font-bold text-slate-900">1</span>
            <button type="button" onClick={() => navigate('/badges')} className="text-sm font-semibold text-brand-600 hover:underline">
              See all
            </button>
          </div>
        </Card>
      </div>

      <div>
        <h2 className="font-bold text-xl text-slate-900">Your next appointment</h2>
        <Card version="default" className="p-5 md:p-6 mt-4 flex flex-col md:flex-row justify-between gap-4">
          <div className="flex gap-4 items-start">
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-slate-900">Centre de Transfusion Sanguine Rabat</span>
              <span className="text-sm text-slate-600">Oct 1, 2026, 9:00 AM</span>
              <div className="flex items-center gap-1.5 text-slate-400 text-sm">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Avenue Mohammed V, Hassan, Rabat</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 items-center self-start md:self-center">
            <StatusBadge status="PENDING_WAITING_FOR_DONOR" />
            <Button version="secondary" v_size="sm" onClick={() => navigate('/appointments')}>
              See all
            </Button>
          </div>
        </Card>
      </div>
    </>
  )
}