import Table from "../../shared_components/base/Table";
import Button from "../../shared_components/base/Button";
import CancelAppointmentDialog from "../../dialog/dialog_msg/CancelAppointment";
import { useState } from "react";

export default function Appointment() {

    const [cancelOpen, setCancelOpen] = useState(false);
    return (
        <>
            <div className="flex flex-row justify-between">
                <div className="flex flex-col">
                    <span className="text-3xl font-bold">My appointments</span>
                    <span className="text-sm text-slate-500">Everything you have booked, past and future.</span>
                </div>
                <div className="flex items-center ">
                    <Button version="primary" className="gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v6m-3-3h6" />
                        </svg>Book a donation
                    </Button>
                </div>
            </div>
            <Table headers={["TIME", "CENTER", "ACTIONS"]}>
                <tr className='bg-white border-b border-slate-200'>
                    <td className='text-xs py-4 px-6'>Date</td>
                    <td className='text-xs py-4 px-6'>Center name test test test test test test test test test</td>
                    <td className='text-xs py-4 px-3 flex'>
                        <div className='flex items-center gap-2'>
                            <div className='bg-amber-200 rounded-lg text-brand-700 text-center w-32 flex items-center justify-center h-5'>
                                waiting for donor
                            </div>
                            <Button version="secondary" v_size="sm" onClick={() => setCancelOpen(true)}>Cancel</Button></div>
                    </td>
                </tr>
            </Table>
            <CancelAppointmentDialog isOpen={cancelOpen} onClose={() => setCancelOpen(false)} 
                onConfirm={() => {
                    // dir logique dyal annulation hna 
                    setCancelOpen(false);
                }}
            />
        </>

    )
}
