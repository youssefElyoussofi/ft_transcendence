import Footer from "../../shared_components/layouts/Footer"
import Navbar from "../../shared_components/layouts/Navbar"
import Button from "../../shared_components/base/Button"
import Card from "../../shared_components/base/Card"

export default function Homepage() {
    return (
        <div className="min-h-screen">
            <Navbar></Navbar>
            <div className="bg-slate-100 flex flex-col">
                <div className="w-screen flex flex-row mt-5">
                    <div className="w-max md:w-1/2 p-10 md:p-20">
                        <div>
                            <span className="text-5xl font-extrabold">Give Blood. Save life</span>
                            <p className="text-sm text-slate-500 mt-4">Morocco needs more volunteer donors. RedDrop shows you the transfusion centers newr you and lets you book a time that suits you</p>
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 mt-7">
                            <Button version="primary" v_size="sm" className="w-40">Become a donor</Button>
                            <Button version="secondary" v_size="sm" className="w-40">Find a center</Button>
                        </div>
                    </div>
                    <div className="md:w-1/2 h-80 hidden md:flex items-center justify-center">
                        <div className="h-72 w-72 bg-brand-500 rounded-4xl flex items-center justify-center">
                            <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 px-10 md:px-20 py-10 border-t border-slate-300 gap-8">

                    <Card version="default" className="p-6 flex flex-col">
                        <div className="flex justify-between">
                            <div className="flex items-center justify-center w-12 h-12 bg-brand-600 rounded-2xl text-white shadow-sm">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <span className="text-5xl font-extrabold text-slate-200">1</span>
                        </div>
                        <div className="mt-3">
                            <span className="font-bold">Find a center</span>
                            <p className="text-sm text-slate-600 mt-1">Enter your city and see the transfusion centers around you, with their opening hours and their next free slot.</p>
                        </div>
                    </Card>


                    <Card version="default" className="p-6">
                        <div className="flex justify-between">
                            <div className="flex items-center justify-center w-12 h-12 bg-brand-600 rounded-2xl text-white shadow-sm">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 14l2 2 4-4" />
                                </svg>
                            </div>
                            <span className="text-5xl font-extrabold text-slate-200">2</span>
                        </div>
                        <div className="mt-3">
                            <span className="font-bold">Answer a few questions</span>
                            <p className="text-sm text-slate-600 mt-1">A short eligibility questionnaire makes sure donating is safe for you and for the person who receives your blood.</p>
                        </div>
                    </Card>


                    <Card version="default" className="p-6">
                        <div className="flex justify-between">
                            <div className="flex items-center justify-center w-12 h-12 bg-brand-600 rounded-2xl text-white shadow-sm">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 14l2 2 4-4" />
                                </svg>
                            </div>
                            <span className="text-5xl font-extrabold text-slate-200">3</span>
                        </div>
                        <div className="mt-3">
                            <span className="font-bold">Book your slot</span>
                            <p className="text-sm text-slate-600 mt-1">Pick a time that suits you. We remind you, and tell you when you are allowed to donate again.</p>
                        </div>
                    </Card>
                </div>
                <div className="px-10 md:px-20 py-10  bg-white">
                    <div className="flex flex-col">
                        <div className="text-center">
                            <span className="font-bold text-2xl">Why it matters</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-7">
                            <Card version="feature" className="p-7 flex flex-row gap-2 items-center">
                                <div className="text-red-600 mt-0.5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 11l2 2 3-4" /> {/* Approximative heartbeat */}
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-medium text-sm">One donation can save up to three lives.</span>
                            </Card>
                            <Card version="feature" className="p-7 flex flex-row gap-2 items-center">
                                <div className="text-red-600 mt-0.5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-medium text-sm">Blood cannot be manufactured, it can only be given</span>
                            </Card>
                            <Card version="feature" className="p-7 flex flex-row gap-2 items-center">
                                <div className="text-red-600 mt-0.5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v2m-4-1h8" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-medium text-sm">A healthy adult can donate every 90 days</span>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
            <Footer></Footer>
        </div>
    )
}
