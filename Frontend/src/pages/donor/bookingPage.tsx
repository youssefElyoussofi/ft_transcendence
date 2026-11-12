import Sidebar from "../../shared_components/layouts/Sidebar";
import Navbar from "../../shared_components/layouts/NavbarB";
import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import { useState } from "react";

export default function Booking() {
    const daysData = [
        { id: '2026-10-15', dayName: 'THU', dayNum: '15', month: 'Oct', hasSlots: true },
        { id: '2026-10-16', dayName: 'FRI', dayNum: '16', month: 'Oct', hasSlots: true },
        { id: '2026-10-19', dayName: 'MON', dayNum: '19', month: 'Oct', hasSlots: true },
        { id: '2026-10-20', dayName: 'TUE', dayNum: '20', month: 'Oct', hasSlots: true },
        { id: '2026-10-21', dayName: 'WED', dayNum: '21', month: 'Oct', hasSlots: true },
    ];
    const [selectedDate, setSelectedDate] = useState(daysData[0].id);
    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar></Navbar>
            <Sidebar></Sidebar>
            <div className="md:ml-64 p-8">
                <div className="flex flex-row justify-between">
                    <div className="flex flex-col">
                        <span className="text-3xl font-bold">Book a donation at center Rabat</span>
                        <span className="text-sm text-slate-500">Rabat.</span>
                    </div>
                    <div className="flex items-center">
                        <Button version="secondary" v_size="sm"> 🡠 Back</Button>
                    </div>
                </div>

                <div className="flex flex-row gap-3 mt-5">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-700 bg-green-50">
                        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-green-700 text-white shrink-0">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <span className="text-sm font-medium text-green-700">Time slot</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-700 bg-green-50">
                        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-green-700 text-white shrink-0">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <span className="text-sm font-medium text-green-700">Questionaire</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white">
                        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold shrink-0">3</div>
                        <span className="text-sm font-medium text-slate-600">Confirm</span>
                    </div>
                </div>
                <div>
                    <div id="left"></div>
                    <div id="right"></div>
                </div>
            </div>

        </div>
    )
}