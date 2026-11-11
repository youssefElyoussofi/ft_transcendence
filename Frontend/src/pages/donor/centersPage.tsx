import Sidebar from "../../shared_components/layouts/Sidebar";
import Navbar from "../../shared_components/layouts/NavbarB";
import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
export default function Centers() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar></Navbar>
            <Sidebar></Sidebar>
            <div className="md:ml-64 p-8">
                <div className="flex flex-col">
                    <span className="text-3xl font-bold">Find a transfusion center</span>
                    <span className="text-sm text-slate-500">Enter your city to see the centers around you.</span>
                </div>
                <Card version="default" className="mt-8 p-6 w-full">
                    <span className="text-slate-600 font-bold ml-1">Your City</span>
                    <div className="flex items-center gap-3 w-full">

                        <div className="relative flex-1">
                            <div className="absolute pl-4 flex items-center pointer-events-none h-full">
                                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="e.g. Rabat, Salé, Casablanca, Fès"
                                className="pl-11 w-full pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-brand-200 transition-all" />
                        </div>
                        <Button version="primary" v_size="md" className="shrink-0">Search</Button>
                    </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 mt-10">
                    <Card version="default" className="p-8">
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
                            <div className="bg-amber-100 text-green-700 py-1 rounded-xl text-xs font-bold mt-1 w-full h-full text-center">
                                36 slots available
                            </div>
                        </div>

                        <div className="mt-6 space-y-3">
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

                        <div className="mt-8">
                            <span className="text-xs font-bold text-slate-500">
                                CURRENT STOCK
                            </span>
                            <div className="grid grid-cols-5 gap-2 mt-3">
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm font-bold">A+ · 31</span>
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm font-bold">A- · 12</span>
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm font-bold">B+ · 20</span>
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm font-bold">B- · 6</span>
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm font-bold">AB+ · 9</span>
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm font-bold">AB- · 2</span>
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm font-bold">O+ · 40</span>
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-sm font-bold">O- · 8</span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <Button version="primary" v_size="md" className="w-max px-6">
                                Book at this center
                            </Button>
                        </div>
                    </Card>


                </div>
            </div>

        </div>
    )
}