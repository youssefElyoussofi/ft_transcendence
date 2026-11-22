import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'
import { BLOOD_TYPES } from '../../lib/constants'
import { BLOOD_LABEL, type BloodType } from '../../api/types'
import { useState, type FormEvent } from 'react'
import { isoDay } from '../../lib/format'

interface StockRow {
    bloodType: BloodType
    quantity: number
}

const INIT_FIELDS: StockRow[] = BLOOD_TYPES.map((bloodType, i) => ({
    bloodType,
    quantity: (i + 2)
})

)
function onSubmit(e: FormEvent) {
    e.preventDefault()
    return
}

function StockCard({ row }: { row: StockRow }) {
    const [value, setValue] = useState(String(row.quantity))
    return (
        <Card version="default" className="px-4 py-4">
            <div className="flex flex-row justify-between">
                <div className="w-10 h-4 bg-brand-100 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-brand-600 text-xs">{BLOOD_LABEL[row.bloodType]}</span>
                </div>
                <div className="w-16 h-4 bg-amber-100 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-brand-600 text-xs">{row.quantity} units</span>
                </div>
            </div>
            <form onSubmit={onSubmit} className="mt-4">
                <Field id={`units-${row.bloodType}`} label="units" hint="Last update: Oct 14, 2026">
                    <input id={`units-${row.bloodType}`} type="number" min={0} onChange={(e) => setValue(e.target.value)} value={value} className={`${inputClass} rounded-xl text-slate-700 text-sm`} />
                </Field>

                <Button type="submit" version="custom" className="text-slate-600 text-sm w-full mt-3">
                    Update
                </Button>
            </form>
        </Card>
    )

}

export default function StockPage() {
    const [stock] = useState<StockRow[]>(INIT_FIELDS)
    return (
        <>
            <div className='flex flex-col md:flex-row justify-between'>
                <div className='flex flex-col'>
                    <span className='text-[27px] font-bold'>Blood stock at Transfusion Centre Sanguine Rabat</span>
                    <span className='text-sm text-slate-600 mt-2 ml-1'>Units currently held, by blood type.</span>
                </div>
                <div className='flex flex-col'>
                    <span className='text-slate-600 font-bold ml-2'>Date</span>
                    <input type="date" defaultValue={isoDay()} className='w-48 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:border-brand-500 focus:ring-brand-500' />
                </div>
            </div>
            <div className='mt-5'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 p-4'>
                    {
                        stock.map((row) => (
                            <StockCard key={row.bloodType} row={row}/>
                        ))
                    }

                </div>
            </div>
        </>

    )
}
