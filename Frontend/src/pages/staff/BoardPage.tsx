import React, { useState } from 'react'
import Navbar from '../../shared_components/layouts/NavbarB'
import Sidebar from '../../shared_components/layouts/Sidebar'
import Table from '../../shared_components/base/Table'

export default function BoardPage() {
    // const [isOpenSidebar, SetIsOpenSidebar] = useState(false)
    return (
        <div className='min-h-screen bg-slate-50'>
            <Navbar></Navbar>
            <Sidebar></Sidebar>
            <div className='md:ml-64 p-8 '>
                <div className='flex flex-col md:flex-row justify-between'>
                    <div className='flex flex-col'>
                        <span className='text-[27px] font-bold'>Today at Transfusion centre Sanguine at Rabat</span>
                        <span className='text-sm text-slate-600 mt-2 ml-1'>Donors expected, and donations to confirm.</span>
                    </div>
                    <div className='flex flex-col'>
                        <span className='text-slate-600 font-bold ml-2'>Date</span>
                        <input type="date" defaultValue="2026-10-14" className='w-48 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-500 focus:ring-brand-500' />
                    </div>
                </div>
                <div className='mt-5'>
                    <div><span className='text-sm font-bold'>expected</span>
                        <span className='text-brand-600 ml-3'>5</span></div>
                    <Table headers={["TIME", "DONOR", "BLOOD TYPE", "CONTRACT", "ACTIONS"]}>
                        <tr className='bg-white border-b border-slate-200'>
                            <td className='text-xs py-4 px-6'>09:00</td>
                            <td className='text-xs py-4 px-6'>Nouamane Chagouri</td>
                            <td className='text-xs py-4 px-6'><div className='w-8 h-5 bg-slate-100 rounded-md flex items-center justify-center'><span className='font-bold text-brand-700'>AB+</span></div></td>
                            <td className='text-xs py-4 px-6 text-slate-500'>+212617618497</td>
                            <td className='text-xs py-4 px-3 flex'><div className='flex items-center'><div className='bg-amber-200 rounded-lg text-brand-700 text-center w-32 flex items-center justify-center h-5'>waiting for donor</div>
                                <button className='w-35 bg-brand-600 h-7 rounded-lg text-white ml-3 flex items-center justify-center gap-1'><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>Confirm donation</button></div>
                            </td>
                        </tr>
                    </Table>
                </div>
                <div className='mt-5'>
                    <div><span className='text-sm font-bold'>Past and still waiting</span>
                        <span className='text-brand-600 ml-3'>2</span></div>
                    <Table headers={["TIME", "DONOR", "ACTIONS"]}>
                        <tr className='bg-white border-b border-slate-200'>
                            <td className='text-xs py-4 px-6'>09:00</td>
                            <td className='text-xs py-4 px-6'>Nouamane Chagouri</td>
                            <td className='text-xs py-4 px-3 flex'><div className='flex'><button className='w-35 bg-brand-600 h-7 rounded-lg text-white flex justify-center ml-3 items-center gap-1'><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>Confirm donation</button>
                                <button className='w-35 bg-white h-7 rounded-lg text-black ml-3 border border-slate-300 flex items-center justify-center gap-1'>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7a4 4 0 11-8 0 4 4 0 018 0zm-4 7a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zm12-2l-4 4m0-4l4 4" />
                                    </svg>Mark as absent</button></div>
                            </td>
                        </tr>
                    </Table>
                </div>
            </div>
        </div>
    )
}
