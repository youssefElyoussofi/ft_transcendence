import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'

const DAYS_DATA = [
    { id: '2026-10-15', dayName: 'THU', dayNum: '15', month: 'Oct' },
    { id: '2026-10-16', dayName: 'FRI', dayNum: '16', month: 'Oct' },
    { id: '2026-10-19', dayName: 'MON', dayNum: '19', month: 'Oct' },
    { id: '2026-10-20', dayName: 'TUE', dayNum: '20', month: 'Oct' },
    { id: '2026-10-21', dayName: 'WED', dayNum: '21', month: 'Oct' },
    { id: '2026-10-22', dayName: 'THU', dayNum: '22', month: 'Oct' },
    { id: '2026-10-23', dayName: 'FRI', dayNum: '23', month: 'Oct' },
    { id: '2026-10-26', dayName: 'MON', dayNum: '26', month: 'Oct' },
    { id: '2026-10-27', dayName: 'TUE', dayNum: '27', month: 'Oct' },
    { id: '2026-10-28', dayName: 'WED', dayNum: '28', month: 'Oct' },
]

const TIME_SLOTS = [
    { time: '09:00', places: '4 left' },
    { time: '09:30', places: '3 left' },
    { time: '10:00', places: '2 left' },
    { time: '10:30', places: '1 left' },
    { time: '11:00', places: '4 left' },
    { time: '11:30', places: '3 left' },
    { time: '14:00', places: '2 left' },
    { time: '14:30', places: '1 left' },
    { time: '15:00', places: '4 left' },
]

const ELIGIBILITY_QUESTIONS = [
    { id: 'q-tattoo', label: 'Have you had a tattoo or piercing in the last 4 months?' },
    { id: 'q-illness', label: 'Do you currently have a fever, infection, or illness?' },
    { id: 'q-pregnant', label: 'Are you pregnant or have you given birth in the last 6 months?' },
    { id: 'q-medication', label: 'Are you currently taking antibiotics or disqualifying medication?' },
    { id: 'q-surgery', label: 'Have you undergone surgery in the last 6 months?' },
]

export default function BookingPage() {
    const navigate = useNavigate()
    const [selectedDate, setSelectedDate] = useState(DAYS_DATA[0].id)
    const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0].time)
    const [weight, setWeight] = useState('68')
    const scrollContainerRef = useRef<HTMLDivElement>(null)

    const activeDay = DAYS_DATA.find((d) => d.id === selectedDate) ?? DAYS_DATA[0]

    function scrollByOffset(offset: number) {
        scrollContainerRef.current?.scrollBy({ left: offset, behavior: 'smooth' })
    }

    return (
        <>
            <div className="flex flex-row items-center justify-between gap-4">
                <div className="flex flex-col">
                    <h1 className="text-3xl font-bold text-slate-900">
                        Book a donation at Centre de Transfusion Sanguine Rabat
                    </h1>
                    <span className="text-sm text-slate-500 mt-1">Rabat</span>
                </div>
                <Button version="secondary" v_size="sm">
                    ← Back
                </Button>
            </div>

            <div className="flex flex-wrap gap-3 mt-5">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-200 bg-brand-50">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-600 text-white text-xs font-bold shrink-0">
                        1
                    </span>
                    <span className="text-sm font-medium text-brand-700">Time slot</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold shrink-0">
                        2
                    </span>
                    <span className="text-sm font-medium text-slate-600">Questionnaire</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold shrink-0">
                        3
                    </span>
                    <span className="text-sm font-medium text-slate-600">Confirm</span>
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
                            <span className="text-xl font-bold text-slate-900">Choose a time</span>
                        </div>

                        <div className="flex flex-row items-center gap-2">
                            <button type="button" onClick={() => scrollByOffset(-250)} className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors shrink-0">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>

                            <div ref={scrollContainerRef} className="flex flex-row gap-3 overflow-x-auto [&::-webkit-scrollbar]:hidden">
                                {DAYS_DATA.map((day) => (
                                    <Button key={day.id} type="button" onClick={() => setSelectedDate(day.id)} version={selectedDate === day.id ? 'primary' : 'secondary'} className="flex flex-col min-w-20">
                                        <span className="text-xs">{day.dayName}</span>
                                        <span className="text-base font-bold">{day.dayNum}</span>
                                        <span className="text-xs">{day.month}</span>
                                    </Button>
                                ))}
                            </div>

                            <button type="button" onClick={() => scrollByOffset(250)} className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors shrink-0">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>

                        <div className="pt-5">
                            <span className="text-slate-400 text-xs font-semibold uppercase">
                                Slots on {activeDay.month} {activeDay.dayNum}, 2026
                            </span>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-2.5">
                                {TIME_SLOTS.map((slot) => (
                                    <Button key={slot.time} type="button" onClick={() => setSelectedTime(slot.time)} version="secondary"
                                        className={
                                            selectedTime === slot.time? 'flex flex-col items-center border border-brand-500! bg-brand-50! w-full': 'flex flex-col items-center w-full'
                                        } >
                                        <span className="font-bold text-slate-800">{slot.time}</span>
                                        <span className="text-slate-400 text-xs">{slot.places}</span>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </Card>

                    <Card version="default" className="p-6 mt-5 flex flex-col">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-red-50 text-brand-600 flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <span className="font-bold text-lg text-slate-900">Eligibility questionnaire</span>
                        </div>

                        <p className="text-sm text-slate-500 mt-1">
                            Please answer honestly. These questions protect you and the person who will receive your blood.
                        </p>

                        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col mt-4">
                            <Field id="eligibility-weight" label="Your weight (kg)">
                                <input id="eligibility-weight" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="68" className={inputClass}/>
                            </Field>

                            <div className="flex flex-col gap-2.5 mt-5">
                                {ELIGIBILITY_QUESTIONS.map((q) => (
                                    <label key={q.id} htmlFor={q.id} className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-slate-50 transition-colors">
                                        <input id={q.id} type="checkbox" className="w-5 h-5 rounded text-brand-600 focus:ring-brand-500 accent-brand-600 border-slate-300"/>
                                        <span className="text-slate-800 text-sm font-medium">{q.label}</span>
                                    </label>
                                ))}
                            </div>

                            <Button type="submit" version="secondary" className="mt-5 gap-2 text-slate-800">
                                <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                Check whether I can donate
                            </Button>
                        </form>
                    </Card>
                </div>

                <div className="w-full xl:w-80 shrink-0">
                    <Card version="default" className="p-5 flex flex-col">
                        <span className="font-bold text-lg text-slate-900">Summary</span>

                        <span className="text-xs text-slate-400 font-bold mt-5">CENTER</span>
                        <span className="text-sm font-semibold text-slate-800 mt-0.5">
                            Centre de Transfusion Sanguine Rabat
                        </span>

                        <span className="text-xs font-bold text-slate-400 mt-4">TIME SLOT</span>
                        <span className="text-sm font-semibold text-slate-800 mt-0.5">
                            {activeDay.month} {activeDay.dayNum}, 2026 at {selectedTime}
                        </span>

                        <span className="text-xs font-bold text-slate-400 mt-4">YOUR WEIGHT</span>
                        <span className="text-sm font-semibold text-slate-800 mt-0.5">
                            {weight ? `${weight} kg` : '—'}
                        </span>

                        <Button version="primary" className="mt-6 w-full">
                            Confirm my appointment
                        </Button>
                    </Card>
                </div>
            </div>
        </>
    )
}