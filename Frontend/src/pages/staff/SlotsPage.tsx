import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import Table from '../../shared_components/base/Table'
import { Field, inputClass } from '../../shared_components/base/Field'
import { isoDay } from '../../lib/format'

export default function SlotsPage() {
  return (
    <>
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-slate-900">
          Slots at Centre de Transfusion Sanguine Rabat
        </h1>
        <span className="text-sm text-slate-500 mt-1">Create the times donors can book.</span>
      </div>
      <div className="flex flex-col lg:flex-row mt-8 gap-8 items-start">
        <Card version="default" className="p-7 w-full lg:w-96 shrink-0">
          <div className="flex flex-row gap-2 items-center">
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11v4m-2-2h4" />
              </svg>
            </div>
            <span className="font-bold text-slate-800 text-lg">Add one slot</span>
          </div>
          <form onSubmit={(e) => e.preventDefault()}>
            <Field id="slot-day" label="Day" className="mt-3">
              <input id="slot-day" type="date" defaultValue={isoDay()} className={`${inputClass} rounded-xl text-slate-700 text-sm`}/>
            </Field>
            <Field id="slot-opens-at" label="Opens at" className="mt-4">
              <input id="slot-opens-at" type="time" defaultValue="09:00" className={`${inputClass} rounded-xl text-slate-700`}/>
            </Field>
            <Field id="slot-closes-at" label="Closes at" className="mt-4">
              <input id="slot-closes-at" type="time" defaultValue="16:00" className={`${inputClass} rounded-xl text-slate-700`}/>
            </Field>
            <Field id="slot-donors" label="Donors per slot" className="mt-4">
              <input id="slot-donors" type="number" min={1} defaultValue={5} className={`${inputClass} rounded-xl text-slate-700 text-sm`}/>
            </Field>
            <Button type="submit" version="primary" className="mt-5 w-full">
              Create
            </Button>
          </form>
        </Card>

        <Card version="default" className="p-7 flex-1">
          <div className="flex flex-row gap-2 items-center">
            <div className="flex items-center justify-center w-10 h-10 bg-red-50 rounded-xl text-brand-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <span className="font-bold text-slate-800 text-lg">Generate slots</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Creates one slot every hour, each day of the range. Times that already exist are skipped.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mt-5">
            <Field id="bulk-first-day" label="First day">
              <input id="bulk-first-day" type="date" defaultValue={isoDay()} className={inputClass} />
            </Field>
            <Field id="bulk-last-day" label="Last day">
              <input id="bulk-last-day" type="date" defaultValue={isoDay(14)} className={inputClass} />
            </Field>
            <Field id="bulk-opens" label="Opens at">
              <input id="bulk-opens" type="time" defaultValue="09:00" className={inputClass} />
            </Field>
            <Field id="bulk-closes" label="Closes at">
              <input id="bulk-closes" type="time" defaultValue="16:00" className={inputClass} />
            </Field>
            <Field id="bulk-hours" label="Hours per slot">
              <input id="bulk-hours" disabled type="number" defaultValue={1} className={`${inputClass} bg-slate-50 text-slate-400`}/>
            </Field>
            <Field id="bulk-donors" label="Donors per slot">
              <input id="bulk-donors" type="number" min={1} defaultValue={5} className={inputClass}/>
            </Field>
            <div className="md:col-span-2 mt-1">
              <label
                htmlFor="bulk-skip-weekends"
                className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3.5 cursor-pointer hover:bg-red-100 transition-colors">
                <input id="bulk-skip-weekends" type="checkbox" defaultChecked className="w-5 h-5 rounded text-brand-600 focus:ring-brand-500 accent-brand-600 border-red-300"/>
                <span className="text-slate-800 text-sm font-medium">Skip Saturdays and Sundays</span>
              </label>
            </div>
            <div className="md:col-span-2">
              <Button type="submit" version="primary">
                Generate a schedule
              </Button>
            </div>
          </form>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mt-12 gap-4">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h2v2H9v-2zm4 0h2v2h-2v-2z" />
          </svg>
          <span className="font-bold text-slate-800 text-lg">Schedule</span>
        </div>
        <div className="flex flex-wrap gap-4">
          <Field id="filter-from" label="From">
            <input id="filter-from" type="date" defaultValue={isoDay()} className={`${inputClass} bg-white`} />
          </Field>
          <Field id="filter-to" label="To">
            <input id="filter-to" type="date" defaultValue={isoDay(14)} className={`${inputClass} bg-white`} />
          </Field>
        </div>
      </div>

      <div className="mt-4">
        <Table headers={['TIME', 'DONORS PER SLOT', 'BOOKED', 'ACTIONS']}>
          <tr className="bg-white border-b border-slate-200">
            <td className="text-xs py-4 px-6">15 Nov 2026, 09:00</td>
            <td className="text-xs py-4 px-6">5</td>
            <td className="text-xs py-4 px-6">
              <span className="px-2.5 py-0.5 bg-amber-100 rounded-lg text-xs font-semibold text-brand-600">
                5/5
              </span>
            </td>
            <td className="text-xs py-4 px-6">
              <Button version="delete" v_size="sm" className="gap-1">
                Delete
              </Button>
            </td>
          </tr>
        </Table>
      </div>
    </>
  )
}