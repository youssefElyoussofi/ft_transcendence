import { useState } from 'react';
import ConfirmDonation from '../../dialog/dialog_msg/ConfirmDonation';
import Button from '../../shared_components/base/Button';
import Table from '../../shared_components/base/Table'
import MarkAsAbsentDialog from '../../dialog/dialog_msg/absent_msg';
import { badgeName, dayEnd, dayStart, formatDateTime, formatTime, isoDay } from '../../lib/format';
import { Field, inputClass } from '../../shared_components/base/Field';
import StatusBadge from '../../shared_components/base/StatusBadge';
import useWorkCenter from '../../hooks/useWorkCenter';
import { useTranslation } from 'react-i18next';
import { CenterPicker, WithCenter } from '../../shared_components/WorkCenter';
import { BLOOD_LABEL, type Appointment, type Center } from '../../api/types';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import PageState from '../../shared_components/base/PageState';
import Notice from '../../shared_components/base/Notice';
import { translateError } from '../../i18n/translateError';
import { useTopic } from '../../realtime/useTopic'


function Board({center}:{center: Center}) {
    const [date, setDate] = useState(isoDay())
    const {t} = useTranslation()

    const {data, loading, error, reload} = useApi(async () => {
            const [expected, overdue] = await Promise.all([ api.appointments.board(center.id, dayStart(date), dayEnd(date)), api.appointments.overdue(center.id) ])
            return { expected, overdue }
    }, [center.id, date])
    

    useTopic(`/topic/centers/${center.id}/appointments`, reload)
    const [toValidate, setToValidate] = useState<Appointment | null>(null)
    const [toAbsent, setToAbsent] = useState<Appointment | null>(null)
    const [busy, setBusy] = useState(false)
    const [messages, setMessages] = useState<string[]>([])
    const [dialogError, setDialogError] = useState<string | null>(null)

    async function validate(a: Appointment) {
        const r = await api.appointments.validate(a.id)
        if(r.alreadyValidated)
            return [t('staff.alreadyValidated')]
        return [t('staff.validated', { name: a.donorName }), ...r.newlyUnlockedBadges.map(b => t('donor.badgeUnlockedToast', { name: badgeName(b) }))]
    }

    async function absent(a: Appointment) {
        await api.appointments.noShow(a.id)
        return [t('staff.noShowDone')]
    }

    async function act(run: () => Promise<string[]>) {
        setBusy(true)
        setDialogError(null)
        try{
            setMessages(await run())
            setToValidate(null)
            setToAbsent(null)
            reload()
        } catch(err) {
            setDialogError(translateError(err))
        } finally {
            setBusy(false)
        }
    }


    return (
        <>
            <div className='mt-10 mx-4'>
                <Field id="board-date" label={t('staff.dateFilter')}>
                    <input
                        id="board-date"
                        type="date"
                        value={date}
                        onChange={(e) => (e.target.value && setDate(e.target.value))}
                        className={`${inputClass} rounded-xl text-slate-700 text-sm bg-white`}
                    />
                </Field>
            </div>
            <div className='mt-4 flex flex-col gap-2'>
                {messages.map(m => <Notice key={m} kind="ok">{m}</Notice>)}
            </div>
            <PageState loading={loading} error={error ? translateError(error) : null} onRetry={reload}>
                <div className='mt-5'>
                    <div>
                        <span className='text-sm font-bold'>{t('staff.expected')}</span>
                        <span className='text-brand-600 ms-3'>{data?.expected.length}</span>
                    </div>
                    <Table isEmpty={(data?.expected.length ?? 0) === 0} empty={t('staff.noAppointmentsToday')} headers={[t('staff.time'), t('staff.donor'), t('staff.bloodType'), t('staff.contact'), t('common.status'), t('common.actions')]}>
                        {data?.expected.map(a=>(
                            <tr key={a.id} className='bg-white border-b border-slate-200'>
                                <td dir="ltr" className='text-xs py-4 px-6'>{formatTime(a.scheduledDateAndTime)}</td>
                                <td className='text-xs py-4 px-6'>{a.donorName}</td>
                                <td className='text-xs py-4 px-6'>
                                    {a.donorBloodType && <div className='w-8 h-5 bg-slate-100 rounded-md flex items-center justify-center'>
                                        <span dir="ltr" className='font-bold text-brand-700'>{BLOOD_LABEL[a.donorBloodType]}</span>
                                    </div>}
                                </td>
                                <td dir="ltr" className='text-xs py-4 px-6 text-slate-500'>{a.donorPhoneNumber ?? a.donorEmail}</td>
                                <td className='text-xs py-4 px-6'>
                                    <StatusBadge status={a.currentDonationStatus} />
                                </td>
                                <td className='text-xs py-4 px-3'>
                                    <div className='flex items-center gap-2'>
                                        {a.currentDonationStatus === 'PENDING_WAITING_FOR_DONOR'
                                        && <Button onClick={() => { setDialogError(null); setToValidate(a) }} version='danger' v_size='sm' className='whitespace-nowrap gap-1'>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {t('staff.validate')}
                                        </Button>}
                                    </div>
                                </td>
                            </tr>))
                        }
                    </Table>
                </div>
                <div className='mt-5'>
                    <div>
                        <span className='text-sm font-bold'>{t('staff.overdue')}</span>
                        <span className='text-brand-600 ms-3'>{data?.overdue.length}</span>
                    </div>
                    <Table isEmpty={data?.overdue.length === 0} empty={t('staff.noOverdue')} headers={[t('staff.time'), t('staff.donor'), t('common.actions')]}>
                        {data?.overdue.map(a=>(
                            <tr key={a.id} className='bg-white border-b border-slate-200'>
                                <td className='text-xs py-4 px-6'>{formatDateTime(a.scheduledDateAndTime)}</td>
                                <td className='text-xs py-4 px-6'>{a.donorName}</td>
                                <td className='text-xs py-4 px-3'>
                                    <div className='flex flex-col lg:flex-row items-center gap-3'>
                                    <Button version='danger' v_size='sm' className='whitespace-nowrap gap-1' onClick={() => { setDialogError(null); setToValidate(a) }}>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>{t('staff.validate')}
                                    </Button>
                                    <Button version='secondary' v_size='sm' className='whitespace-nowrap gap-1' onClick={() => { setDialogError(null); setToAbsent(a) }}>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7a4 4 0 11-8 0 4 4 0 018 0zm-4 7a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zm12-2l-4 4m0-4l4 4" />
                                        </svg>{t('staff.markNoShow')}
                                    </Button>
                                </div>
                                </td>
                            </tr>))
                        }
                    </Table>
                </div>
            </PageState>
            <ConfirmDonation
                isOpen={toValidate != null}
                onClose={() => setToValidate(null)}
                onConfirm={() => toValidate && act(() => validate(toValidate))}
                donorName={toValidate?.donorName ?? ""}
                busy={busy}
                error={dialogError}
            />
            <MarkAsAbsentDialog
                isOpen={toAbsent != null}
                onClose={() => setToAbsent(null)}
                onConfirm={() => toAbsent && act(() => absent(toAbsent))}
                donorName={toAbsent?.donorName ?? ""}
                busy={busy}
                error={dialogError}
            />
        </>
    )
}

export default function BoardPage() {
    const work = useWorkCenter()
    const {t} = useTranslation()

    return (
        <>
            <div className='flex flex-col'>
                <span className='text-[27px] font-bold'>{work.center ? t('staff.boardTitle', { center: work.center.centerName }) : t('nav.board')}</span>
                <span className='text-sm text-slate-600 mt-2 ms-1'>{t('staff.boardSubtitle')}</span>
            </div>
            <CenterPicker work={work} />
            <WithCenter work={work}>{center=><Board key={center.id} center={center}></Board>}</WithCenter>
        </>

    )
}
