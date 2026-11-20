import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import Dropdown from "../../shared_components/base/DropDwon"
import { useState } from "react";
import { Field, inputClass } from "../../shared_components/base/Firld";

export default function SignUp() {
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
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 md:p-8">
            <Card version="default" className="w-full max-w-5xl flex flex-col md:flex-row">

                <div className="hidden md:rounded-l-3xl md:flex md:w-1/2 bg-brand-500 text-white p-8 md:p-10 flex-col justify-between relative overflow-hidden">
                    <div className="relative">

                        <div className="flex items-center gap-2 mb-16">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                            </svg>
                            <span className="font-bold tracking-tight text-lg">RedDrop</span>
                        </div>
                        <h1 className="text-4xl font-bold mb-10">Give blood. Save a life</h1>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                <span className="font-medium text-white/90">Find a center</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span className="font-medium text-white/90">Answer a few questions</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                <span className="font-medium text-white/90">Book your slot</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <span className="text-sm font-medium text-white/80"> one donation can save up to three lives</span>
                    </div>
                </div>

                <div className="w-full md:w-1/2 p-2 md:p-12 lg:px-16">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">Create your RedDrop account</h2>
                        <p className="text-sm text-slate-500 mt-2">it takes less that 1 min</p>
                    </div>

                    <form onSubmit={e => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field id="signup-email" label="E-mail Adress">
                            <input id="signup-email" type="email" placeholder="exemple@gmail.com" className={inputClass}/>
                        </Field>

                        <Field id="signup-password" label="Password">
                            <input id="signup-password" type="password" placeholder="********" className={inputClass}/>
                        </Field>

                        <Field id="signup-full-name" label="Full name">
                            <input id="signup-full-name" type="text"  placeholder="Your name" className={inputClass}/>
                        </Field>

                        <Field id="signup-dob" label="Date of birth">
                            <input id="signup-dob" type="date" className={inputClass} />
                        </Field>

                        <Field id="signup-city" label="City">
                            <input id="signup-city" type="text" placeholder="Your city" className={inputClass} />
                        </Field>

                        <Field id="signup-phone" label="Phone number">
                            <input id="signup-phone" type="tel"  placeholder="Your number" className={inputClass} />
                        </Field>

                        <Field id="signup-blood" label="Blood type">
                            <Dropdown options={BLOOD_OPTIONS} value={blood} changement={(blood) => setBlood(blood)} className="w-full" />
                        </Field>

                        <Field id="signup-lang" label="Preffered language">
                            <Dropdown value={lang} changement={(newLang) => setLang(newLang)} options={LANG_OPTIONS} className="w-full"/>
                        </Field>

                        <Button type="submit" version="primary" className="w-full mt-3 md:col-span-2">
                            Create account
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
}
