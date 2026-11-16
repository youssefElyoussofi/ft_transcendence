import SideNav from '../../shared_components/layouts/SideNav'
import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'

export default function StockPage() {
    return (
        <SideNav>
            <div className='min-h-screen bg-slate-50'>
                <div className='md:ml-64 p-8 '>
                    <div className='flex flex-col md:flex-row justify-between'>
                        <div className='flex flex-col'>
                            <span className='text-[27px] font-bold'>Blood stock at Transfusion Centre Sanguine Rabat</span>
                            <span className='text-sm text-slate-600 mt-2 ml-1'>Units currently held, by blood type.</span>
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-slate-600 font-bold ml-2'>Date</span>
                            <input type="date" defaultValue="2026-10-14" className='w-48 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-500 focus:ring-brand-500' />
                        </div>
                    </div>
                    <div className='mt-5'>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 p-4'>
                            <Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card>
                            <Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card><Card version='default' className='px-4 py-4'>
                                <div className='flex flex-row justify-between'>
                                    <div className='w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>A+</span></div>
                                    <div className='w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center'><span className='font-bold text-brand-600 text-xs'>14 units</span></div>
                                </div>
                                <div className='mt-4'>
                                    <label className="text-sm font-bold text-slate-600">units</label>
                                    <input type="number" defaultValue={"9"} className='px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-300 w-full' />
                                    <span className='text-sm text-slate-400'>Last update: Oct 14, 2026</span>
                                    <Button version="custom" className='text-slate-600 text-sm w-full mt-3'>Update</Button>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </SideNav>
    )
}
