import Card from "../../shared_components/base/Card"
import Button from "../../shared_components/base/Button"
import Table from "../../shared_components/base/Table"
import SideNav from "../../shared_components/layouts/SideNav"

export default function Analytics() {
    return (
        <SideNav>
            <div className="min-h-screen bg-slate-100">
                <div className="md:ml-64 p-8">
                    <div className="flex flex-col">
                        <span className="text-3xl font-bold">Analytics</span>
                        <span className="text-sm text-slate-500">Centre name here.</span>
                    </div>
                    <Card version="default" className="p-5 flex flex-col md:flex-row justify-between w-full mt-8">
                        <div className="flex flex-col">
                            <label className="text-sm font-bold text-slate-600">Last day</label>
                            <input type="date" defaultValue="2026-10-27" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                        </div>
                        <div className="flex flex-col ">
                            <label className="text-sm font-bold text-slate-600">Last day</label>
                            <input type="date" defaultValue="2026-10-27" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                        </div>
                        <Button version="primary" v_size="sm" className="h-10 mt-5">Apply</Button>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-7 gap-2">
                        <Card version="default" className="p-6">
                            <div className="flex justify-between">
                                <span className="text-xs font-bold text-slate-500 tracking-wide mt-2">
                                    DONATIONS
                                </span>

                                <div className="flex items-center justify-center w-10 h-10 bg-brand-50 rounded-xl">
                                    <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                                    </svg>
                                </div>
                            </div>

                            <div className="text-3xl font-extrabold text-slate-900">
                                38
                            </div>
                        </Card>
                        <Card version="default" className="p-6">
                            <div className="flex justify-between">
                                <span className="text-xs font-bold text-slate-500 tracking-wide mt-2">
                                    DONORS
                                </span>

                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                </div>
                            </div>

                            <div className="text-3xl font-extrabold text-slate-900">
                                31
                            </div>
                        </Card><Card version="default" className="p-6">
                            <div className="flex justify-between">
                                <span className="text-xs font-bold text-slate-500 tracking-wide mt-2">
                                    UPCOMING APPOINTMENTS
                                </span>

                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 21a5 5 0 100-10 5 5 0 000 10zm0-6v2l1.5 1.5" />
                                    </svg>
                                </div>
                            </div>

                            <div className="text-3xl font-extrabold text-slate-900">
                                7
                            </div>
                        </Card><Card version="default" className="p-6">
                            <div className="flex justify-between">
                                <span className="text-xs font-bold text-slate-500 tracking-wide mt-2">
                                    NO-SHOW RATE
                                </span>

                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7a4 4 0 11-8 0 4 4 0 018 0zm-4 7a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zm12-2l-4 4m0-4l4 4" />
                                    </svg>
                                </div>
                            </div>

                            <div className="text-3xl font-extrabold text-slate-900">
                                5.0%
                            </div>
                        </Card>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-10">
                        <Card version="default" className="h-80"><div></div></Card>
                        <Card version="default" className="h-80"><div></div></Card>
                        <Card version="default" className="h-80"><div></div></Card>
                        <Card version="default" className="h-full p-5">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex items-center justify-center w-8 h-8 bg-red-50 rounded-lg text-brand-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-slate-800 text-lg">Stock levels per center</h3>
                            </div>
                            <Table headers={["CENTER", "BLOOD TYPE", "UNITS"]}>
                                <tr className="border-b border-slate-100">
                                    <td className="py-4 px-6  text-sm text-slate-700 leading-tight w-[60%]">
                                        Centre de Transfusion Sanguine de Rabat
                                    </td>
                                    <td className="py-4 px-6 text-center">
                                        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-red-50 text-brand-700 font-bold text-xs">A+</span>
                                    </td>
                                    <td className="py-4 px-6 text-right text-sm text-slate-800">9</td>
                                </tr>

                                <tr className="border-b border-slate-100">
                                    <td className="py-4 px-6 text-sm text-slate-700 leading-tight w-[60%]">
                                        Centre de Transfusion Sanguine de Rabat
                                    </td>
                                    <td className="py-4 px-6 text-center">
                                        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-red-50 text-brand-700 font-bold text-xs">A-</span>
                                    </td>
                                    <td className="py-4 px-6 text-right text-sm text-slate-800">27</td>
                                </tr>
                            </Table>
                        </Card>
                    </div>
                </div>
            </div>
        </SideNav>
    )

}