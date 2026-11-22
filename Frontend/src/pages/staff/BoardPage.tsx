import { useState } from 'react';
import ConfirmDonation from '../../dialog/dialog_msg/ConfirmDonation';
import Button from '../../shared_components/base/Button';
import Table from '../../shared_components/base/Table'
import MarkAsAbsentDialog from '../../dialog/dialog_msg/absent_msg';
import { isoDay } from '../../lib/format';
import { Field, inputClass } from '../../shared_components/base/Field';
import StatusBadge from '../../shared_components/base/StatusBadge';

export default function BoardPage() {
    const [date, setDate] = useState(isoDay())
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [absentConf, setAbsentConf] = useState(false);

    return (
        <>
            <div className='flex flex-col md:flex-row justify-between'>
                <div className='flex flex-col'>
                    <span className='text-[27px] font-bold'>Today at Transfusion centre Sanguine at Rabat</span>
                    <span className='text-sm text-slate-600 mt-2 ml-1'>Donors expected, and donations to confirm.</span>
                </div>
                <Field id="board-date" label="Date">
                    <input
                        id="board-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={`${inputClass} rounded-xl text-slate-700 text-sm bg-white`}
                    />
                </Field>
            </div>
            <div className='mt-5'>
                <div>
                    <span className='text-sm font-bold'>expected</span>
                    <span className='text-brand-600 ml-3'>5</span></div>
                <Table headers={["TIME", "DONOR", "BLOOD TYPE", "CONTRACT", "ACTIONS"]}>
                    <tr className='bg-white border-b border-slate-200'>
                        <td className='text-xs py-4 px-6'>09:00</td>
                        <td className='text-xs py-4 px-6'>Nouamane Chagouri</td>
                        <td className='text-xs py-4 px-6'><div className='w-8 h-5 bg-slate-100 rounded-md flex items-center justify-center'><span className='font-bold text-brand-700'>AB+</span></div></td>
                        <td className='text-xs py-4 px-6 text-slate-500'>+212617618497</td>
                        <td className='text-xs py-4 px-3 flex'>
                            <div className='flex items-center'>
                                <StatusBadge status="PENDING_WAITING_FOR_DONOR" />
                                <Button onClick={() => setConfirmOpen(true)} version='danger' v_size='sm' className='h-7 gap-1 ml-3'>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Confirm donation
                                </Button>
                            </div>
                        </td>
                    </tr>
                </Table>
            </div>
            <div className='mt-5'>
                <div><span className='text-sm font-bold'>Past and still waiting</span>
                    <span className='text-brand-600 ml-3'>2</span></div>
                <Table headers={["TIME", "DONOR", "ACTIONS"]}>
                    <tr className='bg-white border-b border-slate-200'>
                        <td className='text-xs py-4 px-6'>09:00</td>
                        <td className='text-xs py-4 px-6'>Nouamane Chagouri</td>
                        <td className='text-xs py-4 px-3 flex'><div className='flex'>
                            <Button version='danger' v_size='sm' className='h-7 gap-1 ml-3' onClick={() => setConfirmOpen(true)}>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>Confirm donation
                            </Button>
                            <Button version='secondary' className='h-7  gap-1 ml-3' onClick={() => setAbsentConf(true)}>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7a4 4 0 11-8 0 4 4 0 018 0zm-4 7a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zm12-2l-4 4m0-4l4 4" />
                                </svg>Mark as absent
                            </Button>
                        </div>
                        </td>
                    </tr>
                </Table>
                <ConfirmDonation
                    isOpen={confirmOpen}
                    onClose={() => setConfirmOpen(false)}
                    onConfirm={() => {
                        // logique dyal confirmation hna
                        setConfirmOpen(false);
                    }}
                />
                <MarkAsAbsentDialog
                    isOpen={absentConf}
                    onClose={() => setAbsentConf(false)}
                    onConfirm={() => {
                        // logique dyal mark as absent hna
                        setAbsentConf(false);
                    }}
                />
            </div>
        </>

    )
}
