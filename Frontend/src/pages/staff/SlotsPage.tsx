// import Sidebar from "../../shared_components/layouts/Sidebar"
// import NavbarB from "../../shared_components/layouts/NavbarB"
import Card from "../../shared_components/base/Card"
import Button from "../../shared_components/base/Button"
import Table from "../../shared_components/base/Table"
import SideNav from "../../shared_components/layouts/SideNav"
export default function Slots() {
    return (
        <SideNav>
            <div className="min-h-screen bg-slate-100">
                <div className="md:ml-64 p-8">
                    <div className="flex flex-col">
                        <span className="text-3xl font-bold">Slots at Centre nameCentre at Rabat</span>
                        <span className="text-sm text-slate-500">Create the times donors can book.</span>
                    </div>
                    <div className="flex flex-col md:flex-row mt-10 gap-10">
                        <Card version="default" className="p-7 h-full">
                            <div className="flex flex-row gap-2 items-center">
                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 transition-colors group-hover:bg-red-100">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11v4m-2-2h4" />
                                    </svg>
                                </div>
                                <span className="font-bold text-slate-800 text-lg group-hover:text-slate-900">Add one slot</span>
                            </div>
                            <div className="flex flex-col mt-3 gap-2">
                                <label className="text-sm font-bold text-slate-600">Day</label>
                                <input type="date" defaultValue="2026-10-14" className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-500 focus:ring-brand-500' />
                            </div>

                            <div className="flex flex-col mt-4 gap-2">
                                <label className="text-sm font-bold text-slate-600">Opens at</label>
                                <input type="time" defaultValue="09:00" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                            </div>

                            <div className="flex flex-col mt-4 gap-2">
                                <label className="text-sm font-bold text-slate-600">Closes at</label>
                                <input type="time" defaultValue="16:00" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                            </div>
                            <div className="flex flex-col mt-4 gap-2">
                                <label className="text-sm font-bold text-slate-600">Donor per slot</label>
                                <input type="text" className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-500 focus:ring-brand-500' />
                            </div>
                            <Button version="primary" className="mt-5">Create</Button>
                        </Card>
                        <Card version="default" className="p-7">
                            <div className="flex flex-row gap-2 items-center">
                                <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600 transition-colors group-hover:bg-red-100">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                </div>
                                <span className="font-bold text-slate-800 text-lg group-hover:text-slate-900">Generate slots</span>
                            </div>
                            <span className="text-sm text-slate-500">Creates one slot every N minutes, each day of the range. Times that already exist are skipped.</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mt-5">

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-bold text-slate-600">First day</label>
                                    <input type="date" defaultValue="2026-10-14" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-bold text-slate-600">Last day</label>
                                    <input type="date" defaultValue="2026-10-27" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-bold text-slate-600">Opens at</label>
                                    <input type="time" defaultValue="09:00" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-bold text-slate-600">Closes at</label>
                                    <input type="time" defaultValue="16:00" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-bold text-slate-600">Hours per slot</label>
                                    <input disabled type="number" defaultValue="1" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-bold text-slate-600">Donors per slot</label>
                                    <input type="number" defaultValue="5" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                                </div>

                                <div className="md:col-span-2 mt-2">
                                    <label className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-red-100 transition-colors">
                                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-brand-600 focus:ring-brand-500 accent-brand-600 border-red-300" />
                                        <span className="text-slate-800 text-sm font-medium">Skip Saturdays and Sundays</span>
                                    </label>
                                </div>
                                <Button version="primary">Generate a schedule</Button>
                            </div>
                        </Card>
                    </div>
                    <div className="flex flex-row mt-15">
                        <div className="flex items-center gap-2 w-1/2">
                            <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h2v2H9v-2zm4 0h2v2h-2v-2z" />
                            </svg>
                            <span className="font-bold text-slate-800 text-lg">Booked</span>
                        </div>
                        <div className="flex flex-row w-1/2 gap-10">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-slate-600">Last day</label>
                                <input type="date" defaultValue="2026-10-27" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-slate-600">Last day</label>
                                <input type="date" defaultValue="2026-10-27" className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 w-full" />
                            </div>
                        </div>
                    </div>
                    <div className="mt-10">
                        <Table headers={["TIME", "DONORS PER SLOT", "BOOKED", "ACTIONS"]}>
                            <tr className="bg-white border-b border-slate-200">
                                <td className='text-xs py-4 px-6'>OCT 15,2026, 9:00 AM</td>
                                <td className='text-xs py-4 px-6'>5</td>
                                <td className='text-xs py-4 px-6'>
                                    <div className="w-12 h-5 bg-amber-100 rounded-lg text-center">
                                        <span className=" text-sm text-brand-600">5/5</span>
                                    </div>
                                </td>
                                <td className='text-xs py-4 px-3 flex'>
                                    <div className='flex'>
                                        <Button version="delete" v_size="sm" className='gap-1'>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>Delete</Button>
                                    </div>
                                </td>
                            </tr>
                            <tr className="bg-white">
                                <td className='text-xs py-4 px-6'>OCT 15,2026, 9:00 AM</td>
                                <td className='text-xs py-4 px-6'>5</td>
                                <td className='text-xs py-4 px-6'>
                                    <div className="w-12 h-5 bg-amber-100 rounded-lg text-center">
                                        <span className=" text-sm text-brand-600">5/5</span>
                                    </div>
                                </td>
                                <td className='text-xs py-4 px-3 flex'>
                                    <div className='flex'>
                                        <Button version="delete" v_size="sm" className='gap-1'>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>Delete</Button>
                                    </div>
                                </td>
                            </tr>
                        </Table>
                    </div>
                </div>
            </div>
        </SideNav>
    )
}