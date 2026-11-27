import { useEffect, useState } from 'react'
import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import { BLOOD_TYPES } from '../../lib/constants'
import { BLOOD_LABEL, type CenterSearchResult } from '../../api/types'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { api, ApiError } from '../../api'

export default function CentersPage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [cityQuery, setCityQuery] = useState('')
  const [results, setResults] = useState<CenterSearchResult[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

   useEffect(() => {
    let cancelled = false
    const timer = setTimeout(
      async () => {
      try {
        setError(null)
        const data = await api.centers.search(cityQuery)

        const corrected = await Promise.all(
          data.map(async (r) => {
            try{
              const slots = await api.slots.bookable(r.center.id)
              return{
                ...r,
                nextAvailableSlot : slots[0] ?? null,
                availableSlotCount : slots.length
              }
            }catch{
              return r
            }
          }
          )
        )
        if (!cancelled)
        {
          setResults(corrected) 
        }
      }catch(err){
        if (!cancelled)
        {
          const code = err instanceof ApiError ? err.code : 'NETWORK'
          setError(t(`errors.${code}`))
        }
      }
      finally{
        if (!cancelled)
        {
          setLoading(false)
        }
      }
   }, 250)
   return () => {
    cancelled = true
    clearTimeout(timer)
   }},[cityQuery, t])

   const formatSlotDate = (iso: string) =>
    new Intl.DateTimeFormat(i18n.language, {
      timeZone: 'Africa/Casablanca',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso))

  return (
    <>
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-slate-900">Find a transfusion center</h1>
        <span className="text-sm text-slate-500 mt-1">
          Enter your city to see the centers around you.
        </span>
      </div>

      <Card version="default" className="mt-8 p-4 w-full">
        <label htmlFor="center-city-search" className="text-sm text-slate-600 font-bold ml-1">
          Your City
        </label>
        <div className="flex items-center gap-3 w-full mt-2">
          <div className="relative flex-1">
            <div className="absolute pl-4 flex items-center pointer-events-none h-full">
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input id="center-city-search" type="text" value={cityQuery} onChange={(e) => setCityQuery(e.target.value)} placeholder={t('donor.cityPlaceholder')} className="pl-11 w-full pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-all"/>
          </div>
          {cityQuery && (
            <Button version="secondary" v_size="md" className="shrink-0" onClick={() => setCityQuery('')}>
              Clear
            </Button>
          )}
        </div>
      </Card>
          {error && (
        <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}
       {loading ? (
        <Card version="default" className="p-6 mt-8 text-sm text-slate-400">
          {t('common.loading')}
        </Card>
      ) : results.length === 0 ? (
        <Card version="default" className="p-6 mt-8 text-sm text-slate-500">
          {t('donor.noCenters')}
        </Card>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {results.map((item) => {
            const stockByType = new Map(item.stock.map((s) => [s.bloodType, s.quantity]))

            return (
              <Card key={item.center.id} version="default" className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex gap-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-xl text-brand-600 shrink-0">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">{item.center.centerName}</h2>
                        <span className="text-sm text-slate-500">{item.center.centerCityLocation}</span>
                      </div>
                    </div>

                    <span className="bg-amber-100 text-brand-600 px-3 py-1 rounded-full text-xs font-bold shrink-0">
                      {item.availableSlotCount > 0
                        ? t('donor.slotsAvailable', { count: item.availableSlotCount })
                        : t('donor.noSlots')}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 text-slate-600 text-sm">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{item.center.physicalAddress}</span>
                    </div>

                    {item.center.phoneNumber && (
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>{item.center.phoneNumber}</span>
                      </div>
                    )}

                    {item.center.openingHours && (
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{item.center.openingHours}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 14l2 2 4-4" />
                      </svg>
                      <span>
                        {item.nextAvailableSlot
                          ? `${t('donor.nextSlot')}: ${formatSlotDate(item.nextAvailableSlot.startsAt)}`
                          : t('donor.noSlots')}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {t('donor.currentStock')}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2.5">
                      {BLOOD_TYPES.map((bt) => (
                        <span key={bt} className="bg-red-50 text-red-700 px-3 py-1.5 rounded-lg text-xs font-bold text-center">
                          {BLOOD_LABEL[bt]} · {stockByType.get(bt) ?? 0}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {item.availableSlotCount > 0 && (
                 <div className="mt-6">
                   <Button version="primary" v_size="md" onClick={() => navigate(`/donor/centers/${item.center.id}/book`)}>
                     {t('donor.bookHere')}
                   </Button>
                 </div>
               )}
              </Card>
            )
          })}
        </div>
        )}
    </>
  )
}