import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import Table from '../../shared_components/base/Table'
import { Field, inputClass } from '../../shared_components/base/Field'
import { at, dayEnd, dayStart, formatDateTime, isoDay } from '../../lib/format'
import type { Center, Slot } from '../../api/types'
import { useTranslation } from 'react-i18next'
import useWorkCenter from '../../hooks/useWorkCenter'
import PageState from '../../shared_components/base/PageState'
import { translateError } from '../../i18n/translateError'
import Select from '../../shared_components/base/Select'
import { useState, type FormEvent } from 'react'
import { useApi } from '../../hooks/useApi'
import { api } from '../../api'
import Notice from '../../shared_components/base/Notice'
import DeleteSlotDialog from '../../dialog/dialog_msg/DeleteSlot'
import { useTopic } from '../../realtime/useTopic'

const isWholeNumber = (s: string) => /^\d+$/.test(s)

function Slots({center}: {center: Center}) {
  const {t} = useTranslation()

  const [range, setRange] = useState({from: isoDay(), to: isoDay(14)})

  const {data, loading, error, reload} = useApi(() => api.slots.manage(center.id, dayStart(range.from), dayEnd(range.to)), [center.id, range.from, range.to])
  useTopic(`/topic/centers/${center.id}/slots`, reload)
  
  const [slotForm, setSlotForm] = useState({ day: isoDay(1), start: '09:00', end: '10:00', capacity: '5' })
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{kind: 'ok' | 'error'; text: string} | null>(null)

  async function onSubmitSlotsPerDay(e: FormEvent) {
    e.preventDefault()
    setMsg(null)
    if(!slotForm.day || !slotForm.start || !slotForm.end) {
      setMsg({kind: 'error', text: t('validation.required')})
      return
    }
    if(slotForm.day > isoDay(29)) {
      setMsg({kind: 'error', text: t('staff.dayWithin30Days')})
      return
    }
    if(!isWholeNumber(slotForm.capacity) || Number(slotForm.capacity) < 1) {
      setMsg({kind: 'error', text: t('validation.min', {min: 1})})
      return
    }
    if(Number(slotForm.capacity) > 100) {
      setMsg({kind: 'error', text: t('validation.max', {max: 100})})
      return
    }
    if(slotForm.start >= slotForm.end) {
      setMsg({kind: 'error', text:  t('errors.SLOT_END_BEFORE_START')})
      return
    }
    if(!slotForm.start.endsWith(':00') || !slotForm.end.endsWith(':00')) {
      setMsg({kind: 'error', text: t('validation.onTheHour')})
      return
    }
    const startsAt = at(slotForm.day, slotForm.start)
    const endsAt = at(slotForm.day, slotForm.end)
    if(Date.parse(startsAt) <= Date.now()) {
      setMsg({kind: 'error', text: t('errors.SLOT_IN_PAST')})
      return
    }
    if(data?.some(s => Date.parse(s.startsAt) >= Date.parse(startsAt) && Date.parse(s.startsAt) < Date.parse(endsAt))) {
      setMsg({kind: 'error', text: t('errors.SLOT_ALREADY_EXISTS')})
      return
    }

    setBusy(true)
    try{
      await api.slots.create(center.id, {startsAt, endsAt, capacity: Number(slotForm.capacity)})
      setMsg({kind: 'ok', text: t('staff.slotCreated')})
      reload()
    } catch(err) {
      setMsg({kind: 'error', text: translateError(err)})
    }finally{
      setBusy(false)
    }

  }



  const [scheduleForm, setScheduleForm] = useState({ fromDate: isoDay(1), toDate: isoDay(14), dailyStart: '09:00', dailyEnd: '16:00', capacity: '5', skipWeekends: true })
  const [scheduleBusy, setScheduleBusy] = useState(false)
  const [scheduleMsg, setScheduleMsg] = useState<{kind: 'ok' | 'error'; text: string} | null>(null)
  

  async function onSubmitSchedule(e : FormEvent) {
    e.preventDefault()
    setScheduleMsg(null)
    if(!scheduleForm.fromDate || !scheduleForm.toDate || !scheduleForm.dailyStart || !scheduleForm.dailyEnd) {
      setScheduleMsg({kind: 'error', text: t('validation.required')})
      return
    }
    if(!isWholeNumber(scheduleForm.capacity) || Number(scheduleForm.capacity) < 1) {
      setScheduleMsg({kind: 'error', text: t('validation.min', {min: 1})})
      return
    }
    if(Number(scheduleForm.capacity) > 100) {
      setScheduleMsg({kind: 'error', text: t('validation.max', {max: 100})})
      return
    }
    if(!scheduleForm.dailyStart.endsWith(':00') || !scheduleForm.dailyEnd.endsWith(':00')) {
      setScheduleMsg({kind: 'error', text: t('validation.onTheHour')})
      return
    }
    if(scheduleForm.dailyStart >= scheduleForm.dailyEnd) {
      setScheduleMsg({kind: 'error', text: t('errors.SLOT_END_BEFORE_START')})
      return
    }
    if(scheduleForm.toDate < scheduleForm.fromDate) {
      setScheduleMsg({kind: 'error', text: t('errors.DATE_RANGE_INVALID')})
      return
    }
    if(scheduleForm.toDate > isoDay(29)) {
      setScheduleMsg({kind: 'error', text: t('errors.DATE_RANGE_TOO_LONG')})
      return
    }
    setScheduleBusy(true)
    try{
      await api.slots.generate(center.id, {...scheduleForm, slotMinutes: 60, capacity: Number(scheduleForm.capacity)})
      setScheduleMsg({kind: 'ok',text: t('staff.scheduleGenerated')})
      reload()
    } catch(err) {
      setScheduleMsg({kind: 'error', text:translateError(err)})
    }finally {
      setScheduleBusy(false)
    }
  }

  const [deleteTarget, setDeleteTarget] = useState<Slot | null>(null)
  const [deleteBusy, setDeleteBusy] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  async function onConfirmDelete() {
    if(!deleteTarget)
      return
    setDeleteError(null)
    setDeleteBusy(true)
    try{
      await api.slots.remove(deleteTarget.id)
      setDeleteTarget(null)
      reload()
    } catch(err) {
      setDeleteError(translateError(err))
    } finally {
      setDeleteBusy(false)
    }
  }

  function closeDelete() {
    setDeleteTarget(null)
    setDeleteError(null)
  }
  return (
    <>

      <div className="flex flex-col lg:flex-row mt-8 gap-8 items-start">
        <Card version="default" className="p-7 w-full lg:w-96 shrink-0">
          <div className="flex flex-row gap-2 items-center">
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11v4m-2-2h4" />
              </svg>
            </div>
            <span className="font-bold text-slate-800 text-lg">{t('staff.addSlot')}</span>
          </div>
          <form noValidate onSubmit={onSubmitSlotsPerDay}>
            <Field id="slot-day" label={t('staff.dateFilter')} className="mt-3">
              <input id="slot-day" type="date" min={isoDay()} max={isoDay(29)} className={`${inputClass} rounded-xl text-slate-700 text-sm`} value={slotForm.day} onChange={e=>setSlotForm({...slotForm, day: e.target.value})}/>
            </Field>
            <Field id="slot-opens-at" label={t('staff.dailyStart')} className="mt-4">
              <input id="slot-opens-at" type="time" step={3600}  className={`${inputClass} rounded-xl text-slate-700`} value={slotForm.start} onChange={e=>setSlotForm({...slotForm, start: e.target.value})}/>
            </Field>
            <Field id="slot-closes-at" label={t('staff.dailyEnd')} className="mt-4">
              <input id="slot-closes-at" type="time" step={3600} className={`${inputClass} rounded-xl text-slate-700`} value={slotForm.end} onChange={e=>setSlotForm({...slotForm, end: e.target.value})}/>
            </Field>
            <Field id="slot-donors" label={t('staff.capacity')} className="mt-4">
              <input id="slot-donors" type="number" min={1} className={`${inputClass} rounded-xl text-slate-700 text-sm`} value={slotForm.capacity} onChange={e=>setSlotForm({...slotForm, capacity: e.target.value})}/>
            </Field>
            {msg != null && <Notice kind={msg.kind}>{msg.text}</Notice>}
            <Button busy={busy} type="submit" version="primary" className="mt-5 w-full">
              {t('common.create')}
            </Button>
          </form>
        </Card>

        <Card version="default" className="p-7 flex-1">
          <div className="flex flex-row gap-2 items-center">
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <span className="font-bold text-slate-800 text-lg">{t('staff.generateTitle')}</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            {t('staff.generateText')}
          </p>
          <form
            noValidate
            onSubmit={onSubmitSchedule}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mt-5">
            <Field id="bulk-first-day" label={t('staff.fromDate')}>
              <input id="bulk-first-day" type="date" min={isoDay()} max={isoDay(29)} className={inputClass} value={scheduleForm.fromDate} onChange={e=>setScheduleForm({...scheduleForm, fromDate: e.target.value})}/>
            </Field>
            <Field id="bulk-last-day" label={t('staff.toDate')}>
              <input id="bulk-last-day" type="date" min={isoDay()} max={isoDay(29)} className={inputClass} value={scheduleForm.toDate} onChange={e=>setScheduleForm({...scheduleForm, toDate: e.target.value})}/>
            </Field>
            <Field id="bulk-opens" label={t('staff.dailyStart')}>
              <input id="bulk-opens" type="time" step={3600} className={inputClass} value={scheduleForm.dailyStart} onChange={e=>setScheduleForm({...scheduleForm, dailyStart: e.target.value})}/>
            </Field>
            <Field id="bulk-closes" label={t('staff.dailyEnd')}>
              <input id="bulk-closes" type="time" step={3600} className={inputClass} value={scheduleForm.dailyEnd} onChange={e=>setScheduleForm({...scheduleForm, dailyEnd: e.target.value})}/>
            </Field>
            <Field id="bulk-hours" label={t('staff.slotMinutes')}>
              <input id="bulk-hours" disabled type="number" value={60} readOnly className={`${inputClass} bg-slate-50 text-slate-400`}/>
            </Field>
            <Field id="bulk-donors" label={t('staff.capacity')}>
              <input id="bulk-donors" type="number" min={1} className={inputClass} value={scheduleForm.capacity} onChange={e=>setScheduleForm({...scheduleForm, capacity: e.target.value})}/>
            </Field>
            <div className="md:col-span-2 mt-1">
              <label
                htmlFor="bulk-skip-weekends"
                className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-red-100 transition-colors">
                <input id="bulk-skip-weekends" type="checkbox" className="w-5 h-5 rounded text-brand-600 focus:ring-brand-500 accent-brand-600 border-red-300"
                checked={scheduleForm.skipWeekends} onChange={e=>setScheduleForm({...scheduleForm, skipWeekends: e.target.checked})}/>
                <span className="text-slate-800 text-sm font-medium">{t('staff.skipWeekends')}</span>
              </label>
            </div>
            <div className="md:col-span-2">
              {scheduleMsg && <Notice kind={scheduleMsg.kind}>{scheduleMsg.text}</Notice>}
              <Button busy={scheduleBusy} type="submit" version="primary">
                {t('staff.generateSlots')}
              </Button>
            </div>
          </form>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mt-12 gap-4">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h2v2H9v-2zm4 0h2v2h-2v-2z" />
          </svg>
          <span className="font-bold text-slate-800 text-lg">{t('nav.slots')}</span>
        </div>
        <div className="flex flex-wrap gap-4">
          <Field id="filter-from" label={t('common.from')}>
            <input id="filter-from" type="date" value={range.from} onChange={(e) => e.target.value && setRange({...range, from: e.target.value})} className={`${inputClass} bg-white`} />
          </Field>
          <Field id="filter-to" label={t('common.to')}>
            <input id="filter-to" type="date" value={range.to} onChange={(e) => e.target.value && setRange({...range, to: e.target.value})}  className={`${inputClass} bg-white`} />
          </Field>
        </div>
      </div>

      <PageState loading={loading} error={error ? translateError(error) : null} onRetry={reload}>
        <div className="mt-4">
          <Table isEmpty={data?.length === 0} empty={t('staff.noSlotsInRange')} headers={[t('staff.time'), t('staff.capacity'), t('staff.booked'), t('common.actions')]}>
            {
              data?.map(s => (
                <tr key={s.id} className="bg-white border-b border-slate-200">
                  <td className="text-xs py-4 px-6">{formatDateTime(s.startsAt)}</td>
                  <td className="text-xs py-4 px-6">{s.capacity}</td>
                  <td className="text-xs py-4 px-6">
                    <span dir="ltr" className="px-2.5 py-0.5 bg-amber-100 rounded-lg text-xs font-semibold text-brand-600">
                      {`${s.bookedCount}/${s.capacity}`}
                    </span>
                  </td>
                  <td className="text-xs py-4 px-6">
                    <Button version="delete" v_size="sm" className="gap-1"  disabled={s.bookedCount > 0}
                      title={s.bookedCount > 0 ? t('errors.SLOT_HAS_BOOKINGS') : undefined}
                      onClick={() => setDeleteTarget(s)}>
                      {t('common.delete')}
                    </Button>
                  </td>
                </tr>
              ))
            }
          </Table>
        </div>
      </PageState>
      <DeleteSlotDialog isOpen={deleteTarget != null} onClose={closeDelete} onConfirm={onConfirmDelete} busy={deleteBusy} error={deleteError}/>
    </>
  )

}

export default function SlotsPage() {
  const {center, centers,  isAdmin, pick, loading, error, reload} = useWorkCenter()
  const {t} = useTranslation()

  const emptyMessage = !center
        ? (isAdmin ? t('admin.noCenters') : t('staff.noCenterAssigned'))
        : null

  return (
    <PageState loading={loading} error={error ? translateError(error) : null} onRetry={reload}>

      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-slate-900">
          {center ? t('staff.slotsTitle', { center: center.centerName }) : t('nav.slots')}
        </h1>
        <span className="text-sm text-slate-500 mt-1">{t('staff.slotsSubtitle')}</span>
      </div>
      {isAdmin && centers.length > 0 &&
                      <div className='flex flex-col mt-4'>
                          <label htmlFor="slots-center" className='text-slate-600 font-bold ms-2'>{t('admin.center')}</label>
                          <Select id="slots-center" options={centers.map(c=>({value: c.id , label: c.centerName}))} value={center?.id ?? null} onChange={pick}/>
                      </div>
                  }
      {!center
        ?  <p className='text-sm text-slate-500'>{emptyMessage}</p>
        : <Slots center={center} key={center.id}/>
      }
    </PageState>
  )
}