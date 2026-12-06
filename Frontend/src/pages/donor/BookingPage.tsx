import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'
import { Link, useNavigate, useParams } from 'react-router-dom'
import type { Appointment, Center, EligibilityResult, Questionnaire, Slot } from '../../api/types'
import { api, ApiError } from '../../api'
import { useTranslation } from 'react-i18next'
import { translateError } from '../../i18n/translateError'
import { dayKey, dayParts, formatTime } from '../../lib/format'
import { useTopic } from '../../realtime/useTopic'

export default function BookingPage() {
    const { centerId = '' } = useParams<{ centerId: string }>()
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [center, setCenter] = useState<Center | null>(null)
    const [slots, setSlots] = useState<Slot[]>([])
    const [pending, setPending] = useState<Appointment | null>(null)
    const [loading, setLoading] = useState(true)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [selectedDay, setSelectedDay] = useState<string | null>(null)
    const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null)
    const [answers, setAnswers] = useState<Record<string, boolean>>({})
    const [checking, setChecking] = useState(false)
    const [checkError, setCheckError] = useState<string | null>(null)
    const [eligibility, setEligibility] = useState<EligibilityResult | null>(null)
    const [weight, setWeight] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState<string | null>(null)
    const ELIGIBILITY_QUESTIONS = [
        {
            id: 'recentTattooOrPiercing',
            label: 'I got a tattoo or piercing in the last 4 months',
        },
        {
            id: 'currentIllnessOrFever',
            label: 'I currently have a fever, cold, or infection',
        },
        {
            id: 'pregnantOrRecentChildbirth',
            label: 'I am pregnant or gave birth in the last 6 months',
        },
        {
            id: 'takingDisqualifyingMedication',
            label: 'I am currently taking antibiotics or disqualifying medication',
        },
        {
            id: 'surgeryInLastSixMonths',
            label: 'I had surgery in the last 6 months',
        },
    ] as const

    const loadData = useCallback(
        async (silent = false) => {
            if (!centerId) {
                return
            }
            try {
                const [centerRes, bookableSlots, pendingAppt] = await Promise.all(
                    [
                        api.centers.get(centerId),
                        api.slots.bookable(centerId),
                        api.appointments.pending()
                    ]
                )
                setCenter(centerRes.center)
                setSlots(bookableSlots)
                setPending(pendingAppt)
                setLoadError(null)
            } catch (err) {
                if (!silent) {
                    setLoadError(translateError(err))
                }
            } finally {
                if (!silent) {
                    setLoading(false)
                }
            }
        }, [centerId]
    )
    useEffect(() => {
        void (async () => {
            await loadData(false)
        })()
    }, [loadData])

    useTopic(centerId ? `/topic/centers/${centerId}/slots` : null, () => {
        void loadData(true)
    })

    const slotsByDay = useMemo(() => {
        const map = new Map<string, Slot[]>()
        for (const slot of slots) {
            const key = dayKey(slot.startsAt)
            const list = map.get(key)
            if (list) {
                list.push(slot)
            } else {
                map.set(key, [slot])
            }
        }
        return map
    }, [slots])
    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const days = useMemo(() => Array.from(slotsByDay.keys()), [slotsByDay])
    const activeDay = selectedDay && slotsByDay.has(selectedDay) ? selectedDay : (days[0] ?? null)
    const daySlots = activeDay ? (slotsByDay.get(activeDay) ?? []) : []
    const selectedSlot = daySlots.find((s) => s.id === selectedSlotId) ?? null

    function scrollByOffset(offset: number) {
        const el = scrollContainerRef.current
        if (!el) return
        const rtl = getComputedStyle(el).direction === 'rtl'
        el.scrollBy({ left: rtl ? -offset : offset, behavior: 'smooth' })
    }

    function buildQuestionnaire(): Questionnaire {
        let weightKg: number | null = null

        if (weight.trim() !== '') {
            const num = Number(weight)
            if (!Number.isNaN(num)) {
                weightKg = num
            }
        }
        return {
            weightKg,
            recentTattooOrPiercing: answers.recentTattooOrPiercing === true,
            currentIllnessOrFever: answers.currentIllnessOrFever === true,
            pregnantOrRecentChildbirth: answers.pregnantOrRecentChildbirth === true,
            takingDisqualifyingMedication: answers.takingDisqualifyingMedication === true,
            surgeryInLastSixMonths: answers.surgeryInLastSixMonths === true
        }
    }

    function isValidWeight(): boolean {
        if (!weight.trim()) return false
        const numericWeight = Number(weight)
        return !Number.isNaN(numericWeight) && numericWeight >= 30 && numericWeight <= 250
    }

    async function handleCheckEligibility(e: React.FormEvent) {
        e.preventDefault()
        // const numericWeight = Number(weight)
        if (!isValidWeight()) {
            setCheckError(t('donor.invalidWeight'))
            return
        }
        try {
            setChecking(true)
            setCheckError(null)
            const res = await api.appointments.check(buildQuestionnaire())
            setEligibility(res)
        } catch (err) {
            setCheckError(translateError(err))
            setEligibility(null)
        } finally {
            setChecking(false)
        }
    }
    async function handleBook() {
        if (!selectedSlot || !eligibility?.eligible) {
            return
        }
        if (!isValidWeight()) {
            setSubmitError(t('donor.invalidWeight'))
            return
        }
        try {
            setSubmitting(true)
            setSubmitError(null)
            await api.appointments.book(selectedSlot.id, buildQuestionnaire())
            navigate('/donor/appointments', { state: { booked: true } })
        }
        catch (err) {
            const code = err instanceof ApiError ? err.code : 'NETWORK'
            if (code === 'CONSTRAINT_VIOLATION') {
                setSubmitError(t('donor.slotAlreadyUsed'))
                setSelectedSlotId(null)
                return
            }
            setSubmitError(translateError(err))
            if (code === 'SLOT_FULL' || code === 'SLOT_ALREADY_USED') {
                setSelectedSlotId(null)
                void loadData(true)
            }
        }
        finally {
            setSubmitting(false)
        }
    }
    if (loading) {
        return (
            <Card version="default" className="p-6 text-sm text-slate-400">
                {t('common.loading')}
            </Card>
        )
    }
    if (loadError || !center) {
        return (
            <Card version="default" className="p-6 flex flex-col items-start gap-4">
                <p className="text-sm text-red-700">{loadError ?? t('errors.NOT_FOUND')}</p>
                <div className="flex gap-3">
                    <Button version="primary" v_size="sm" onClick={() => { setLoading(true); setLoadError(null); void loadData(false) }}>
                        {t('common.retry')}
                    </Button>
                    <Button version="secondary" v_size="sm" onClick={() => navigate('/donor/centers')}>
                        {t('common.back')}
                    </Button>
                </div>
            </Card>
        )
    }
    return (
        <>
            <div className="flex flex-row items-center justify-between gap-4">
                <div className="flex flex-col">
                    <h1 className="text-3xl font-bold text-slate-900">
                        {t('donor.bookingTitle', { center: center.centerName })}
                    </h1>
                    <span className="text-sm text-slate-500 mt-1">{center.centerCityLocation}</span>
                </div>
                <Button version="secondary" v_size="sm" onClick={() => navigate('/donor/centers')}>
                    <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span> {t('common.back')}
                </Button>
            </div>

            <div className="flex flex-wrap gap-3 mt-5">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-200 bg-brand-50">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-600 text-white text-xs font-bold shrink-0">
                        1
                    </span>
                    <span className="text-sm font-medium text-brand-700">{t('donor.stepSlot')}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold shrink-0">
                        2
                    </span>
                    <span className="text-sm font-medium text-slate-600">{t('donor.stepQuestionnaire')}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold shrink-0">
                        3
                    </span>
                    <span className="text-sm font-medium text-slate-600">{t('donor.stepConfirm')}</span>
                </div>
            </div>

            <div className="flex flex-col xl:flex-row gap-6 mt-8 items-start">
                <div className="flex-1 min-w-0 w-full">
                    <Card version="default" className="p-5">
                        <div className="flex items-center gap-3 pb-4">
                            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold text-slate-900">{t('donor.chooseSlot')}</span>
                        </div>
                        {days.length === 0 ? (
                            <div className="flex flex-col items-start gap-3">
                                <p className="text-sm text-slate-500">{t('donor.noSlots')}</p>
                                <Link to="/donor/centers" className="text-sm font-semibold text-brand-600 hover:underline">
                                    <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span> {t('common.back')}
                                </Link>
                            </div>
                        ) : (<>


                            <div className="flex flex-row items-center gap-2">
                                <button type="button" onClick={() => scrollByOffset(-250)} className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors shrink-0">
                                    <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>

                                <div ref={scrollContainerRef} className="flex flex-row gap-3 overflow-x-auto [&::-webkit-scrollbar]:hidden">
                                    {days.map((day) => {
                                        const firstSlot = slotsByDay.get(day)![0]
                                        const parts = dayParts(firstSlot.startsAt)
                                        return (
                                            <Button key={day} type="button" onClick={() => { setSelectedDay(day); setSelectedSlotId(null) }} version={activeDay === day ? 'primary' : 'secondary'} className="flex flex-col min-w-20">
                                                <span className="text-xs">{parts.weekday}</span>
                                                <span className="text-base font-bold">{parts.day}</span>
                                                <span className="text-xs">{parts.month}</span>
                                            </Button>
                                        )
                                    }

                                    )}
                                </div>

                                <button type="button" onClick={() => scrollByOffset(250)} className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors shrink-0">
                                    <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>

                            <div className="pt-5">
                                <span className="text-slate-400 text-xs font-semibold uppercase">
                                    {activeDay
                                        ? t('donor.slotsFor', {
                                            date: `${dayParts(daySlots[0].startsAt).day} ${dayParts(daySlots[0].startsAt).month}`,
                                        }) : ''}
                                </span>
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-2.5">
                                    {daySlots.map((slot) => (
                                        <Button key={slot.id} type="button" disabled={slot.full} onClick={() => setSelectedSlotId(slot.id)} version="secondary"
                                            className={selectedSlotId === slot.id ? 'flex flex-col items-center border border-brand-500! bg-brand-50! w-full' : 'flex flex-col items-center w-full'}>
                                            <span dir="ltr" className="font-bold text-slate-800">{formatTime(slot.startsAt)}</span>
                                            <span className="text-slate-400 text-xs">{t('donor.seatsLeft', { count: slot.remainingSeats })}</span>
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        </>)}
                    </Card>



                    <Card version="default" className="p-6 mt-5 flex flex-col">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-red-50 text-brand-600 flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <span className="font-bold text-lg text-slate-900">{t('donor.questionnaireTitle')}</span>
                        </div>

                        <p className="text-sm text-slate-500 mt-1">
                            {t('donor.questionnaireIntro')}
                        </p>

                        <form onSubmit={handleCheckEligibility} className="flex flex-col mt-4">
                            <Field id="eligibility-weight" label={t('donor.weightLabel')}>
                                <input id="eligibility-weight" type="number" min={30} max={250} value={weight}
                                    onChange={(e) => { setWeight(e.target.value); setEligibility(null); setCheckError(null) }}
                                    placeholder="68" className={inputClass} />
                            </Field>

                            <div className="flex flex-col gap-2.5 mt-5">
                                {ELIGIBILITY_QUESTIONS.map((q) => (
                                    <label key={q.id} htmlFor={q.id} className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-slate-50 transition-colors">
                                        <input id={q.id} type="checkbox" checked={answers[q.id] === true}
                                            onChange={(e) => {
                                                setAnswers((prev) => ({ ...prev, [q.id]: e.target.checked }))
                                                setEligibility(null)
                                            }} className="w-5 h-5 rounded text-brand-600 focus:ring-brand-500 accent-brand-600 border-slate-300" />
                                        <span className="text-slate-800 text-sm font-medium">{t(`donor.questions.${q.id}`)}</span>
                                    </label>
                                ))}
                            </div>
                            {
                                checkError &&
                                (<p className='text-sm text-brand-600 mt-4'>{checkError}</p>)
                            }
                            {
                                eligibility && (
                                    <div className={`mt-4 rounded-xl border p-4 text-sm ${eligibility.eligible
                                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                        : 'border-red-200 bg-red-50 text-brand-800'
                                        }`}>
                                        <p className="font-semibold">
                                            {eligibility.eligible ? t('donor.eligibleYes') : t('donor.eligibleNo')}
                                        </p>
                                        {eligibility.failedRuleCodes.length > 0 && (
                                            <ul className="list-disc list-inside mt-1.5 space-y-1">
                                                {eligibility.failedRuleCodes.map((code) => (
                                                    <li key={code}> {t(`eligibility.${code}`, code)} </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )
                            }
                            <Button type="submit" disabled={checking} version="secondary" className="mt-5 gap-2 text-slate-800">
                                <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                {checking ? t('common.loading') : t('donor.checkEligibility')}
                            </Button>
                        </form>
                    </Card>



                </div>

                <div className="w-full xl:w-80 shrink-0">
                    <Card version="default" className="p-5 flex flex-col">
                        <span className="font-bold text-lg text-slate-900">{t('donor.summary')}</span>

                        <span className="text-xs text-slate-400 font-bold mt-5">{t('admin.center')}</span>
                        <span className="text-sm font-semibold text-slate-800 mt-0.5">
                            {center.centerName}
                        </span>

                        <span className="text-xs font-bold text-slate-400 mt-4">{t('donor.stepSlot')}</span>
                        <span className="text-sm font-semibold text-slate-800 mt-0.5">
                            {selectedSlot ? `${dayParts(selectedSlot.startsAt).day} ${dayParts(selectedSlot.startsAt).month} · ${formatTime(selectedSlot.startsAt)}` : '—'}
                        </span>

                        <span className="text-xs font-bold text-slate-400 mt-4">{t('eligibility.summaryWeight')}</span>
                        <span className="text-sm font-semibold text-slate-800 mt-0.5">
                            {weight ? <span dir="ltr">{weight} kg</span> : '—'}
                        </span>
                        {pending && (
                            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3 mt-4">
                                {t('donor.alreadyPendingWarning')}
                            </p>
                        )}
                        {submitError && (
                            <p className="text-xs text-red-600 mt-4">{submitError}</p>
                        )}
                        <Button type="button" version="primary" disabled={!selectedSlot || !eligibility?.eligible || Boolean(pending) || submitting} onClick={() => void handleBook()} className="mt-6 w-full">
                            {submitting ? t('common.loading') : t('donor.confirmBooking')}
                        </Button>
                    </Card>
                </div>
            </div>
        </>
    )
}