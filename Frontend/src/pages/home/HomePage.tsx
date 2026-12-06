import { Link } from "react-router-dom"
import { buttonClass } from "../../shared_components/base/buttonStyles"
import Card from "../../shared_components/base/Card"
import { useTranslation } from "react-i18next"
import { useAuth } from "../../auth/useAuth"
import { redirect } from "../../routes/roles"

export default function Homepage() {
    const { t } = useTranslation()
    const {user} = useAuth()
    
    return (
        <div className="min-h-screen">
            <div className="bg-slate-100 flex flex-col">
                <div className="w-full flex flex-row mt-5">
                    <div className="w-max md:w-1/2 p-10 md:p-20">
                        <div>
                            <span className="text-5xl font-extrabold">{t('home.title')}</span>
                            <p className="text-sm text-slate-500 mt-4">{t('home.subtitle')}</p>
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 mt-7">


                            {user
                                ? 
                                <Link to={redirect(user.role)} className={buttonClass('primary', 'md')}>{t('header.goToApp')}</Link>
                                : 
                                <>
                                    <Link to="/auth/login"    className={buttonClass('primary', 'md')}>{t('home.ctaPrimary')}</Link>
                                </>
                            }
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
                            <span className="font-bold">{t('home.step1Title')}</span>
                            <p className="text-sm text-slate-600 mt-1">{t('home.step1Text')}</p>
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
                            <span className="font-bold">{t('home.step2Title')}</span>
                            <p className="text-sm text-slate-600 mt-1">{t('home.step2Text')}</p>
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
                            <span className="font-bold">{t('home.step3Title')}</span>
                            <p className="text-sm text-slate-600 mt-1">{t('home.step3Text')}</p>
                        </div>
                    </Card>
                </div>
                <div className="px-10 md:px-20 py-10  bg-white">
                    <div className="flex flex-col">
                        <div className="text-center">
                            <span className="font-bold text-2xl">{t('home.factsTitle')}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-7">
                            <Card version="feature" className="p-7 flex flex-row gap-2 items-center">
                                <div className="text-red-600 mt-0.5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 11l2 2 3-4" /> {/* Approximative heartbeat */}
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-medium text-sm">{t('home.fact1')}</span>
                            </Card>
                            <Card version="feature" className="p-7 flex flex-row gap-2 items-center">
                                <div className="text-red-600 mt-0.5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-medium text-sm">{t('home.fact2')}</span>
                            </Card>
                            <Card version="feature" className="p-7 flex flex-row gap-2 items-center">
                                <div className="text-red-600 mt-0.5">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v2m-4-1h8" />
                                    </svg>
                                </div>
                                <span className="text-slate-800 font-medium text-sm">{t('home.fact3')}</span>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
