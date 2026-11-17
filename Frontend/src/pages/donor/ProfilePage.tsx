import Button from "../../shared_components/base/Button";
import Card from "../../shared_components/base/Card";
import Dropdown from "../../shared_components/base/DropDwon";
import SideNav from "../../shared_components/layouts/SideNav";

import { useState } from "react";

export default function Profile() {
      const LANG_OPTIONS = [
        { value: 'en', label: 'English' },
        { value: 'fr', label: 'Français' },
        { value: 'ar', label: 'Arab' }
    ]
     const BLOOD_OPTIONS = [
        { value: 'A_POS', label: 'A+' },
        { value: 'B_NEG', label: 'B-' },
    ]
    const [blood, setBlood] = useState("A+")
    const [lang, setLang] = useState("English")
    return (
        <SideNav>
            <div className="min-h-screen bg-slate-50">
                <div className="md:ml-64 p-8">
                    <div className="max-w-2xl mx-auto">
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold">My profile</span>
                            <span className="text-sm text-slate-500">Fatima.idrissi@gmail.com</span>
                        </div>
                        <Card className="max-w-3xl mx-auto mt-7 p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 bg-brand-50 rounded-xl text-brand-600 shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold text-slate-900">My account</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                                <div>
                                    <label className="text-sm font-bold text-slate-600">Full name</label>
                                    <input type="text" placeholder="Your name" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-[#E82B4B]" />
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-slate-600">Date of birth</label>
                                    <input type="date" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-[#E82B4B]" />
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-slate-600">City</label>
                                    <input type="email" placeholder="Your city" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-[#E82B4B]" />
                                </div>
                                <div>
                                    <label className="text-sm font-bold text-slate-600">Phone number</label>
                                    <input type="number" placeholder="Your number" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-[#E82B4B]" />
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-slate-600">Blood type</label>
                                    <Dropdown options={BLOOD_OPTIONS} value={blood} changement={(blood) => setBlood(blood)} className="w-full"></Dropdown>
                                </div>
                                <div>
                                    <label className="text-sm font-bold text-slate-600">Preffered language</label>
                                    <Dropdown value={lang} changement={(newLang) => setLang(newLang)} options={LANG_OPTIONS} className="w-full"></Dropdown>
                                </div>
                            </div>
                            <Button version="primary" className="mt-5">Save</Button>
                        </Card>
                        <Card className="mt-6 p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold text-slate-900">Password</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 mt-3 gap-3">
                                <div>
                                    <label className="text-sm font-bold text-slate-600">Current password</label>
                                    <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-[#E82B4B]" />
                                </div>
                                <div>
                                    <label className="text-sm font-bold text-slate-600">New password</label>
                                    <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-[#E82B4B]" />
                                    <span className="text-xs font-semibold text-slate-400">Must be at least 8 characters</span>
                                </div>
                                <Button version="secondary" className="text-slate-800 w-max">
                                    Change Password
                                </Button>
                            </div>
                        </Card>
                        <Card className="p-6 mt-6 flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>

                                <span className="text-xl font-bold text-slate-900">Two-step verification</span>
                            </div>
                            <span className="text-slate-500">Add a second step at sign-in with an authenticator app.</span>
                            <Button className="w-max">Turn on</Button>
                        </Card>
                    </div>
                </div>
            </div>
        </SideNav>
    )

}   