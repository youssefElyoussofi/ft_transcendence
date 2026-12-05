import Card from "../../shared_components/base/Card"
import Button from "../../shared_components/base/Button"
import Table from "../../shared_components/base/Table"
import { Field, inputClass } from "../../shared_components/base/Field"
import useWorkCenter from "../../hooks/useWorkCenter"
import { useTranslation } from "react-i18next"
import { BLOOD_LABEL, type Center } from "../../api/types"
import { CenterPicker, WithCenter } from "../../shared_components/WorkCenter"
import { useState, type FormEvent } from "react"
import { dayEnd, dayStart, formatNumber } from "../../lib/format"
import { api } from "../../api"
import { useApi } from "../../hooks/useApi"
import PageState from "../../shared_components/base/PageState"
import Notice from "../../shared_components/base/Notice"
import { translateError } from "../../i18n/translateError"
import { CalendarIcon, ChartIcon, DropIcon, UsersIcon } from "../../shared_components/base/icons"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from "recharts"
import { useTopic } from "../../realtime/useTopic"

const colors = ["#16a34a", "#e11d48", "#94a3b8", "#f59e0b"]

function Dashboard({center}: {center: Center}) {

    const {t} = useTranslation()
    const [dates, setDates] = useState({from: "", to: ""})
    const [range, setRange] = useState({from: "", to: ""})
    const [dateError, setDateError] = useState<string | null>(null)

    const query = {
        centerId: center.id,
        from: range.from ? dayStart(range.from) : undefined,
        to: range.to ? dayEnd(range.to) : undefined
    }

    const {data, loading, error, reload} = useApi(()=>api.analytics.dashboard(query), [center.id, query.from, query.to])
    useTopic(`/topic/centers/${center.id}/analytics`, reload)

    function onSubmitDates(e: FormEvent) {
        e.preventDefault()
        if(dates.to && dates.from && dates.from > dates.to) {
            setDateError(t('errors.DATE_RANGE_INVALID'));
            return;
        }
        setRange(dates)
    }

    const [exporting, setExporting] = useState(false)
    const [message, setMessage] = useState<{kind: 'ok' | 'error'; text: string} | null>(null)

    async function exportCsv() {
        setExporting(true)
        setMessage(null)
        try {
            await api.analytics.exportCsv(query)
            setMessage({kind: 'ok', text: t('analytics.exported')})
        } catch(err) {
            setMessage({kind: 'error', text: translateError(err)})
        } finally {
            setExporting(false)
        }
    }

    const bloodTypesData = data?.donationsByBloodType.map(item=>({...item, label: BLOOD_LABEL[item.bloodType]})) ?? []

    //appointment stats
    const as = data?.appointmentBreakdown
    const outcomes = as ? [
        {name: t('analytics.completed'), value: as.completed},
        {name: t('analytics.noShow'), value: as.noShow},
        {name: t('analytics.cancelled'), value: as.cancelled},
        {name: t('analytics.pending'), value: as.stillPending}
    ] : []

    return (
        <>
            <Card version="default" className="p-5 w-full mt-8">
                <form onSubmit={onSubmitDates} className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 w-full">
                    <Field id="date-from" label={t('analytics.filterFrom')} className="w-full lg:w-auto flex-1">
                        <input id="date-from" type="date" className={`${inputClass} rounded-xl text-slate-700`} value={dates.from} onChange={(e)=>{setDates({...dates, from: e.target.value}); setDateError(null)}}/>
                    </Field>

                    <Field id="date-to" label={t('analytics.filterTo')} className="w-full lg:w-auto flex-1" error={dateError}>
                        <input id="date-to" type="date" className={`${inputClass} rounded-xl text-slate-700`} value={dates.to} onChange={(e)=>{setDates({...dates, to: e.target.value}); setDateError(null)}}/>
                    </Field>

                    <div className="flex gap-2 shrink-0">
                        <Button type="submit" version="primary" v_size="sm" className="h-10">
                            {t('common.apply')}
                        </Button>
                        <Button type="button" version="secondary" v_size="sm" className="h-10" busy={exporting} onClick={() => void exportCsv()}>
                            {t('analytics.exportCsv')}
                        </Button>
                    </div>
                </form>
            </Card>
            {message && <div className="mt-4"><Notice kind={message.kind}>{message.text}</Notice></div>}
            <PageState loading={loading} error={error ? translateError(error) : null} onRetry={reload}>
                {data && 

                <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-7 gap-2">
                    <Card version="default" className="p-6">
                        <div className="flex justify-between">
                            <span className="text-xs font-bold text-slate-500 tracking-wide mt-2 uppercase">
                                {t('analytics.totalDonations')}
                            </span>

                            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
                                <DropIcon />
                            </div>
                        </div>

                        <div className="text-3xl font-extrabold text-slate-900">
                            {formatNumber(data.summary.totalDonations)}
                        </div>
                    </Card>
                    <Card version="default" className="p-6">
                        <div className="flex justify-between">
                            <span className="text-xs font-bold text-slate-500 tracking-wide mt-2 uppercase">
                                {t('analytics.totalDonors')}
                            </span>

                            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
                                <UsersIcon />
                            </div>
                        </div>

                        <div className="text-3xl font-extrabold text-slate-900">
                            {formatNumber(data.summary.totalDonors)}
                        </div>
                    </Card>
                    <Card version="default" className="p-6">
                        <div className="flex justify-between">
                            <span className="text-xs font-bold text-slate-500 tracking-wide mt-2 uppercase">
                                {t('analytics.upcomingAppointments')}
                            </span>

                            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
                                <CalendarIcon />
                            </div>
                        </div>

                        <div className="text-3xl font-extrabold text-slate-900">
                            {formatNumber(data.summary.upcomingAppointments)}
                        </div>
                    </Card>
                    <Card version="default" className="p-6">
                        <div className="flex justify-between">
                            <span className="text-xs font-bold text-slate-500 tracking-wide mt-2 uppercase">
                                {t('analytics.noShowRate')}
                            </span>

                            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
                                <ChartIcon />
                            </div>
                        </div>

                        <div className="text-3xl font-extrabold text-slate-900">
                            {formatNumber(data.summary.noShowRatePercent)}%
                        </div>
                    </Card>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-10">
                    <Card version="default" className="h-80 p-5 flex flex-col">
                        <h2 className="font-bold text-slate-800 text-lg">{t('analytics.donationsPerMonth')}</h2>
                        {data.donationsPerMonth.length > 0
                            ? (<div className="flex-1 min-h-0 mt-3" dir="ltr">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data.donationsPerMonth}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                                        <XAxis dataKey="month" tick={{ fontSize: 12 }}/>
                                        <YAxis allowDecimals={false} tick={{ fontSize: 12 }} tickFormatter={formatNumber}/>
                                        <Bar dataKey="donations" name={t('analytics.totalDonations')} fill="#e11d48" radius={[6,6,0,0]}/>
                                        <Tooltip formatter={(value) => formatNumber(Number(value))}/>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>)
                            : <p className="flex-1 grid place-items-center text-sm text-slate-400">{t('analytics.noData')}</p>
                        }
                    </Card>
                    <Card version="default" className="h-80 p-5 flex flex-col">
                        <h2 className="font-bold text-slate-800 text-lg">{t('analytics.donationsByBloodType')}</h2>
                        {bloodTypesData.length > 0
                            ? (<div className="flex-1 min-h-0 mt-3" dir="ltr">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={bloodTypesData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                                        <XAxis dataKey="label" tick={{ fontSize: 12 }}/>
                                        <YAxis allowDecimals={false} tick={{ fontSize: 12 }} tickFormatter={formatNumber}/>
                                        <Bar dataKey="donations" name={t('analytics.totalDonations')} fill="#f43f5e" radius={[6,6,0,0]}/>
                                        <Tooltip formatter={(value) => formatNumber(Number(value))}/>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>)
                            : <p className="flex-1 grid place-items-center text-sm text-slate-400">{t('analytics.noData')}</p>
                        }
                    </Card>
                    <Card version="default" className="h-80 p-5 flex flex-col">
                        <h2 className="font-bold text-slate-800 text-lg">{t('analytics.appointmentBreakdown')}</h2>
                        {
                            data.appointmentBreakdown.booked > 0
                            ? (<div className="flex-1 min-h-0 mt-3 flex flex-col">
                                <div className="flex-1 min-h-0" dir="ltr">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={outcomes}
                                                dataKey="value"
                                                nameKey="name"
                                                innerRadius="55%"
                                                outerRadius="85%"
                                                paddingAngle={2}
                                            >
                                                {outcomes.map((elem, index) => <Cell key={elem.name} fill={colors[index]} />)}
                                            </Pie>
                                            <Tooltip formatter={(value) => formatNumber(Number(value))}/>
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-sm text-slate-600">
                                    {outcomes.map((elem, index) => (
                                        <li key={elem.name} className="flex items-center gap-1.5">
                                            <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: colors[index] }} />
                                            {elem.name}: <strong>{formatNumber(elem.value)}</strong>
                                        </li>
                                    ))}
                                    <li className="flex items-center gap-1.5">
                                        {t('analytics.booked')}: <strong>{formatNumber(data.appointmentBreakdown.booked)}</strong>
                                    </li>
                                </ul>
                            </div>)
                            : <p className="flex-1 grid place-items-center text-sm text-slate-400">{t('analytics.noData')}</p>
                        }

                    </Card>
                    <Card version="default" className="h-80 p-5 flex flex-col">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-8 h-8 bg-red-50 rounded-lg text-brand-600">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                                </svg>
                            </div>
                            <h2 className="font-bold text-slate-800 text-lg">{t('analytics.stockLevels')}</h2>
                        </div>
                        <div className="flex-1 min-h-0 overflow-y-auto">
                            <Table headers={[t('admin.center'), t('staff.bloodType'), t('analytics.units')]} isEmpty={data.stockLevels.length === 0} empty={t('analytics.noData')}>
                                {
                                    data.stockLevels.map(elem => (
                                        <tr key={`${elem.centerId}-${elem.bloodType}`} className="border-b border-slate-100 last:border-b-0">
                                            <td className="py-3 px-6 text-sm text-slate-700 leading-tight w-[60%]">
                                                {elem.centerName}
                                            </td>
                                            <td className="py-3 px-6">
                                                <span dir="ltr" className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-red-50 text-brand-700 font-bold text-xs">{BLOOD_LABEL[elem.bloodType]}</span>
                                            </td>
                                            <td className="py-3 px-6 text-sm text-slate-800">{formatNumber(elem.quantity)}</td>
                                        </tr>
                                    ))
                                }
                            </Table>
                        </div>
                    </Card>
                </div>
                </>
                }
            </PageState>
        </>
    )
}
export default function AnalyticsPage() {
    const work = useWorkCenter()
    const {t} = useTranslation()

    return (
        <>
            <div className="flex flex-col">
                <span className="text-3xl font-bold">{t('analytics.title')}</span>
                {work.center && <span className="text-sm text-slate-500">{t('analytics.centerSubtitle', { center: work.center.centerName })}</span>}
            </div>
            <CenterPicker work={work}/>
            <WithCenter work={work}>{center => <Dashboard key={center.id} center={center}/>}</WithCenter>
        </>
    )

}