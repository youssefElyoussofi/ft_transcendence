import Sidebar from "../../shared_components/layouts/Sidebar";
import Navbar from "../../shared_components/layouts/NavbarB";
import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import SideNav from "../../shared_components/layouts/SideNav";

import { useRef, useState } from "react";

export default function Booking() {
    const daysData = [
        { id: '2026-10-15', dayName: 'THU', dayNum: '15', month: 'Oct', hasSlots: true },
        { id: '2026-10-16', dayName: 'FRI', dayNum: '16', month: 'Oct', hasSlots: true },
        { id: '2026-10-19', dayName: 'MON', dayNum: '19', month: 'Oct', hasSlots: true },
        { id: '2026-10-20', dayName: 'TUE', dayNum: '20', month: 'Oct', hasSlots: true },
        { id: '2026-10-21', dayName: 'WED', dayNum: '21', month: 'Oct', hasSlots: true },
        { id: '2026-10-22', dayName: 'THU', dayNum: '15', month: 'Oct', hasSlots: true },
        { id: '2026-10-23', dayName: 'FRI', dayNum: '16', month: 'Oct', hasSlots: true },
        { id: '2026-10-24', dayName: 'MON', dayNum: '19', month: 'Oct', hasSlots: true },
        { id: '2026-10-25', dayName: 'TUE', dayNum: '20', month: 'Oct', hasSlots: true },
        { id: '2026-10-26', dayName: 'WED', dayNum: '21', month: 'Oct', hasSlots: true },
        { id: '2026-10-27', dayName: 'THU', dayNum: '15', month: 'Oct', hasSlots: true },
        { id: '2026-10-28', dayName: 'FRI', dayNum: '16', month: 'Oct', hasSlots: true },
        { id: '2026-10-29', dayName: 'MON', dayNum: '19', month: 'Oct', hasSlots: true },
        { id: '2026-10-30', dayName: 'TUE', dayNum: '20', month: 'Oct', hasSlots: true },
        { id: '2026-10-31', dayName: 'WED', dayNum: '21', month: 'Oct', hasSlots: true },
    ];

    const dataTime = [
        { timee: '09:00', places: '4 left' },
        { timee: '09:30', places: '3 left' },
        { timee: '10:00', places: '2 left' },
        { timee: '10:30', places: '1 left' },
        { timee: '11:00', places: '4 left' },
        { timee: '11:30', places: '3 left' },
        { timee: '12:00', places: '2 left' },
        { timee: '12:30', places: '1 left' },
        { timee: '13:00', places: '4 left' },
        { timee: '13:30', places: '3 left' },
        { timee: '14:00', places: '2 left' },
        { timee: '14:30', places: '1 left' },
        { timee: '15:00', places: '4 left' },
    ]
    const [selectedDate, setSelectedDate] = useState(daysData[0].id);
    const [selectedTime, setSelectedTime] = useState(dataTime[0].timee);

    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -250, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 250, behavior: 'smooth' });
        }
    };
    return (
        <SideNav>
            <div className="min-h-screen bg-slate-50">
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
                    <div className="flex flex-col md:flex-col lg:flex-col xl:flex-row gap-4 mt-10">
                        <div className="md:flex-1 min-w-0">
                            <Card id="left" version="default" className="p-4">
                                <div className="flex items-center gap-3 py-3">
                                    <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
                                        </svg>
                                    </div>
                                    <span className="text-xl font-bold ">Choose a time</span>
                                </div>
                                <div className="flex flex-row items-center gap-1">
                                    <button onClick={scrollLeft} className=" md:flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors shrink-0">
                                        <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>

                                    <div ref={scrollContainerRef} className="flex flex-row gap-3 overflow-x-auto [&::-webkit-scrollbar]:hidden ">

                                        {daysData.map((items) => (
                                            <div key={items.id} onClick={() => setSelectedDate(items.id)} className="shrink-0">
                                                <Button version={selectedDate === items.id ? "primary" : "secondary"} className={"flex flex-col min-w-20 text-slate-800 "}>
                                                    <span>{items.dayName}</span>
                                                    <span>{items.dayNum}</span>
                                                    <span>{items.month}</span>
                                                </Button></div>))}
                                    </div>
                                    <button onClick={scrollRight} className="md:flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors shrink-0">
                                        <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="p-4">
                                    <span className="text-slate-400 text-sm font-semibold">SLOTS ON OCT 15, 2026</span>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mt-2">
                                        {
                                            dataTime.map((items) => (
                                                <div className="" key={items.timee} onClick={() => setSelectedTime(items.timee)}>
                                                    <Button version="secondary" className={selectedTime === items.timee ? "flex flex-col items-start lg:items-center border border-brand-500! bg-brand-100! w-full" : "flex flex-col items-start lg:items-center w-full"}>
                                                        <span className="font-bold  text-slate-800">{items.timee}</span>
                                                        <span className="text-slate-400 text-sm">{items.places}</span>
                                                    </Button>
                                                </div>
                                            ))
                                        }

                                    </div>
                                </div>
                            </Card>
                            <Card version="default" className="p-6 mt-5 flex flex-col">
                                <div className="flex items-center gap-2">
                                    <div className="h-10 w-10 rounded-xl bg-brand-100 text-brand-500 flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10h4m-4 4h4m-4 4h4" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M8 14h.01M8 18h.01" />
                                        </svg>
                                    </div>
                                    <span className="font-semibold text-lg  text-slate-800">Eligibility questionnaire</span>
                                </div>
                                <span className="text-sm text-slate-500 mt-1">Please answer honestly. These questions protect you and the person hwo will recieve your blood.</span>
                                <span className="text-slate-600 font-semibold mt-3">Your weight KG</span>
                                <input type="number" placeholder="68" className="pl-3 py-3 mt-1 bg-white border border-slate-200 rounded-2xl text-slate-700 placeholder-slate-400 focus:outline-none focus:border-brand-200 transition-all" />
                                <span></span>
                                <div className="md:col-span-2 mt-6">
                                    <label className="flex items-center gap-3 border border-brand-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-slate-100 transition-colors">
                                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-slate-700 focus:ring-brand-500 accent-brand-600 border-red-300" />
                                        <span className="text-slate-800 text-sm font-medium">Skip Saturdays and Sundays</span>
                                    </label>
                                </div>
                                <div className="md:col-span-2 mt-2">
                                    <label className="flex items-center gap-3  border border-brand-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-slate-100 transition-colors">
                                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-slate-700 focus:ring-brand-500 accent-brand-600 border-red-300" />
                                        <span className="text-slate-800 text-sm font-medium">Skip Saturdays and Sundays</span>
                                    </label>
                                </div>
                                <div className="md:col-span-2 mt-2">
                                    <label className="flex items-center gap-3  border border-brand-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-slate-100 transition-colors">
                                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-slate-700 focus:ring-brand-500 accent-brand-600 border-red-300" />
                                        <span className="text-slate-800 text-sm font-medium">Skip Saturdays and Sundays</span>
                                    </label>
                                </div>
                                <div className="md:col-span-2 mt-2">
                                    <label className="flex items-center gap-3  border border-brand-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-slate-100 transition-colors">
                                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-slate-700 focus:ring-brand-500 accent-brand-600 border-red-300" />
                                        <span className="text-slate-800 text-sm font-medium">Skip Saturdays and Sundays</span>
                                    </label>
                                </div>
                                <div className="md:col-span-2 mt-2">
                                    <label className="flex items-center gap-3  border border-brand-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-slate-100 transition-colors">
                                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-slate-700 focus:ring-brand-500 accent-brand-600 border-red-300" />
                                        <span className="text-slate-800 text-sm font-medium">Skip Saturdays and Sundays</span>
                                    </label>
                                </div>
                                <Button version="secondary" className="mt-5 gap-2 text-slate-800">
                                    <svg className="w-6 h-6 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>Check whether i can donate</Button>

                            </Card>
                        </div>
                        <div className="md:shrink-0 md:w-sm">
                            <Card id="right" version="default" className="p-4 flex flex-col ">
                                <span className="font-bold text-lg">Summary</span>
                                <span className=" text-slate-400 font-bold mt-5">CENTER</span>
                                <span className=" font-semibold mt-0.5">Center de transfere samguiture Rabat</span>
                                <span className=" font-semibold text-slate-400 mt-2">TIME SLOT</span>
                                <span className=" font-semibold mt-0.5">Oct 15, 2026, 10:30 AM</span>
                                <span className=" font-semibold text-slate-400 mt-2">YOUR WEIGHT KG</span>
                                <span className=" font-semibold mt-0.5">68</span>
                                <Button version="primary" className="mt-5">Confirm my appointment</Button>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </SideNav>
    )
}