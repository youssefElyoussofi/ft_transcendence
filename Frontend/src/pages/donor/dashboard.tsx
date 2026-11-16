import Button from "../../shared_components/base/Button";
import Card from "../../shared_components/base/Card";
import SideNav from "../../shared_components/layouts/SideNav";

export default function Dashboard() {
    return (
        <SideNav>
            <div className="min-h-screen bg-slate-50">
                <div className="md:ml-64 p-8">
                    <div className="flex justify-between">
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold">Hello Fatima Zahra Idrissi</span>
                            <span className="text-sm text-slate-500">Donor</span>
                        </div>
                        <div className="flex items-end">
                            <Button>Book a donation</Button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-10">
                        <Card version="default" className="p-4 flex flex-col bg-amber-50!">
                            <div className="h-8 w-8 bg-green-500 rounded-lg "></div>
                            <span className="font-bold mt-3">You can donate today</span>
                            <span className="text-sm text-slate-500">Find a center near you and book a slot.</span>
                        </Card>
                        <Card version="default" className="p-4 flex flex-col">
                            <div className="flex justify-between">
                                <span className="text-slate-400">Donations</span>
                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                                    </svg>
                                </div>
                            </div>
                            <span className="text-3xl font-bold mt-3">2</span>
                        </Card>
                        <Card version="default" className="p-4 flex flex-col">
                            <div className="flex justify-between">
                                <span className="text-slate-400">Badges</span>
                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7.21 15L2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 12L5.12 2.2" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 12l5.88-9.8" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h8" />
                                        <circle cx="12" cy="17" r="5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19v-4h-.5" />
                                    </svg>
                                </div>
                            </div>
                            <span className="text-3xl font-bold mt-3">1</span>
                            <span className="text-sm text-brand-600">See all</span>
                        </Card>

                    </div>
                    <div>
                        <span className="font-bold text-xl">Your next appointment</span>
                        <Card version="default" className="p-3 md:p8  mt-5 flex  flex-col md:flex-row justify-between">
                            <div className="flex gap-4 items-center">
                                <div className="flex items-center justify-center w-10 h-10 bg-red-50full rounded-xl text-brand-600 flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
                                    </svg>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold">Center name</span>
                                    <span className="text-slate-500">OCT 1, 2026 9:00 AM</span>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span>Avenue Mohammed V, Hassan, Rabat</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-3 items-center">
                                <div className=" bg-amber-200 flex items-center justify-center h-6 p-1 rounded-lg text-sm text-brand-500 font-bold"><span>Waiting for donor</span></div>
                                <Button version="secondary" v_size="sm" className="">See all</Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </SideNav>
    )
}