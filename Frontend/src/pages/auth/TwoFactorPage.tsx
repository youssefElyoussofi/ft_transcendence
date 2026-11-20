import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import { Field, inputClass } from "../../shared_components/base/Firld";
import { Link } from "react-router-dom";

export default function TwoFactor() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 md:p-8">
            <Card version="default" className="mb-20 w-full max-w-5xl flex flex-col md:flex-row overflow-hidden">

                <div className="hidden md:flex md:w-1/2 bg-brand-500 text-white p-8 md:p-10 flex-col justify-between relative overflow-hidden">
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
                        <h2 className="text-2xl font-bold text-slate-900">Two step verification</h2>
                        <p className="text-sm text-slate-500 mt-3">One more step, confirm it's really you</p>
                    </div>

                    <form onSubmit={e => e.preventDefault()} className="space-y-4 mt-5">
                        <Field id="auth-code" label="Authentication code">
                            <input id="auth-code" type="text" inputMode="numeric" placeholder="Enter the code" className={inputClass}/>
                        </Field>

                        <Link to="/" className="block text-brand-500 font-semibold hover:underline text-sm">
                            Lost your phone? Use a backup code
                        </Link>

                        <Button type="submit" version="primary" className="w-full mt-3">
                            Verify
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
}
