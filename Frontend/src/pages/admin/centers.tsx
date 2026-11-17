
import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import SideNav from "../../shared_components/layouts/SideNav";

import { useState } from "react";

export default function CentersAdmin() {
   const [isOpen, setIsOpen] = useState(false);
    const staffList = [
        { id: 1, name: "Youssef Benali", email: "staff.rabat@reddrop.ma" }
    ];
    return (
        <SideNav>
            <div className="min-h-screen bg-slate-50">
                <div className="md:ml-64 p-8">
                    <div className="flex justify-between">
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold">Transfusion centers</span>
                            <span className="text-sm text-slate-500">Add centers, edit their details, and assign staff.</span>
                        </div>
                        <div>
                            <Button>Add center</Button>
                        </div>
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 mt-10">
                        <Card version="default" className="p-4">
                            <div className="flex justify-between gap-4">
                                <div className="flex  gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-xl text-red-600 shrink-0">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-900">
                                            Centre Regional de Transfusion de Casablanca
                                        </h2>
                                        <span className="text-sm text-slate-500">Casablanca</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">

                                    <Button version="secondary" className="flex items-center gap-2 px-4 py-2">
                                        <svg className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                        </svg>
                                        <span className="font-semibold text-slate-800">Edit</span>
                                    </Button>

                                    <Button version="secondary" className="text-brand-600 border-brand-200!">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </Button>

                                </div>
                            </div>

                            <div className="mt-6 flex  flex-col gap-3">
                                <div className="flex items-center gap-3 text-slate-600 text-sm">
                                    <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>Rue Abou Bakr Razi, Maarif, Casablanca</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-600 text-sm">
                                    <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <span>+212522300303</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-600 text-sm">
                                    <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>Mon-Sat 08:00-18:00</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-600 text-sm">
                                    <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 14l2 2 4-4" />
                                    </svg>
                                    <span>Oct 15, 2026, 8:00 AM</span>
                                </div>
                            </div>



                            <button
                                onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between bg-slate-100 hover:bg-slate-200 transition-colors px-5 py-4 rounded-xl mt-6">
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                    <span className="font-semibold text-slate-800 text-sm md:text-base">
                                        Staff at Centre de Transfusion Sanguine de Rabat
                                    </span>
                                </div>
                                <svg
                                    className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`}
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                                </svg>
                            </button>
                            {
                                isOpen &&
                                <div className="mt-4 px-2 flex flex-col gap-4">
                                    {staffList.map((staff) => (
                                        <div key={staff.id} className="flex items-center justify-between">
                                            <div className="flex flex-col">
                                                <span className="text-slate-800 font-medium">{staff.name}</span>
                                                <span className="text-slate-400 text-sm">{staff.email}</span>
                                            </div>

                                            <Button version="secondary" className="text-brand-600 border-brand-300!">
                                                Remove
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            }
                        </Card>


                    </div>
                </div>

            </div>
        </SideNav>
    )
}