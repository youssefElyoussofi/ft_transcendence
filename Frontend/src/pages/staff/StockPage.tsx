import React, { useState } from 'react'
import Navbar from '../../shared_components/layouts/NavbarB'
import Sidebar from '../../shared_components/layouts/Sidebar'

export default function StockPage() {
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
                </div>
            </div>
        </div>
    )
}
