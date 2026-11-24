import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'
import { BLOOD_TYPES } from '../../lib/constants'
import { BLOOD_LABEL, type BloodType, type Instant, type Uuid } from '../../api/types'
import { useState, type FormEvent } from 'react'
import { formatDateTime } from '../../lib/format'
import useWorkCenter from '../../hooks/useWorkCenter'
import { useTranslation } from 'react-i18next'
import Select from '../../shared_components/base/Select'
import PageState from '../../shared_components/base/PageState'
import { translateError } from '../../i18n/translateError'
import { api, ApiError } from '../../api'
import { useApi } from '../../hooks/useApi'
import Notice from '../../shared_components/base/Notice'

const isWholeNumber = (s: string) => /^\d+$/.test(s)

interface StockRow {
    bloodType: BloodType
    quantity: number
    lastUpdated: Instant | null
    centerId: Uuid
    setSuccess: (centerId: string | null) => void
    stockReload: ()=> void
}

function StockCard({ row }: { row: StockRow }) {
    const {t} = useTranslation()
    const [value, setValue] = useState(String(row.quantity))
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [serverError, setServerError] = useState<string | null>(null)

    async function onSubmit(e: FormEvent) {
        setServerError(null)
        row.setSuccess(null)
        e.preventDefault()
        if(!isWholeNumber(value) || Number(value) < 0) {
            setError(t('validation.min', { min: 0 }) )
            return
        }
        setError(null)
        try{
            setBusy(true)
            await api.centers.setStock(row.centerId, row.bloodType, Number(value)) 
            row.setSuccess(row.centerId)
            row.stockReload()
        } catch(err) {
            const detail = err instanceof ApiError && err.code === 'VALIDATION_FAILED'
                ? err.details?.find(d => d.startsWith('quantity:'))
                : undefined
            if (detail)
                setError(t('validation.min', { min: 0 }))
            else
                setServerError(translateError(err))
        } finally {
            setBusy(false)
        }
        
    }

    const disabled = isWholeNumber(value) ? Number(value) === row.quantity : false

    return (
        <Card version="default" className="px-4 py-4">
            <div className="flex flex-row justify-between">
                <div className="px-2 py-0.5 whitespace-nowrap bg-brand-100 rounded-lg flex items-center justify-center">
                    <span dir="ltr" className="font-bold text-brand-600 text-xs">{BLOOD_LABEL[row.bloodType]}</span>
                </div>
                <div className="px-2 py-0.5 whitespace-nowrap bg-amber-100 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-brand-600 text-xs">{row.quantity} {t('staff.units')}</span>
                </div>
            </div>
            <form onSubmit={onSubmit} className="mt-4" noValidate>
                <Field id={`units-${row.bloodType}`} label={t('staff.units')} hint={row.lastUpdated ? `${t('staff.lastUpdated')} ${formatDateTime(row.lastUpdated)}` : undefined} error={error}>
                    <input id={`units-${row.bloodType}`} dir="ltr" type="number" min={0} onChange={(e) => setValue(e.target.value)} value={value} className={`${inputClass} rounded-xl text-slate-700 text-sm`} />
                </Field>
                <Notice kind="error">{serverError}</Notice>
                <Button busy={busy} type="submit" version="custom" className="text-slate-600 text-sm w-full mt-3" disabled={disabled}>
                    {t('staff.updateStock')}
                </Button>
            </form>
        </Card>
    )

}

export default function StockPage() {
    const {center, centers,  isAdmin, pick, loading, error, reload} = useWorkCenter()
    const {t} = useTranslation()
    // id of the centre whose save succeeded: a late save from another centre won't show its note here
    const [success, setSuccess] = useState<string | null>(null)

    const {
        data: stockData,
        loading: stockLoading,
        error: stockError,
        reload: stockReload,
    } = useApi(async () => center ? { centerId: center.id, rows: await api.centers.stock(center.id) } : null, [center?.id])

    const stock = stockData && stockData.centerId === center?.id ? stockData.rows : null

    const emptyMessage = !center
        ? (isAdmin ? t('admin.noCenters') : t('staff.noCenterAssigned'))
        : null

    return (
        <PageState loading={loading} error={error ? translateError(error) : null} onRetry={reload}>
            <div className='flex flex-col md:flex-row justify-between'>
                <div className='flex flex-col'>
                    <span className='text-[27px] font-bold'>
                        {center ? t('staff.stockTitle', { center: center.centerName }) : t('nav.stock')}
                    </span>
                    <span className='text-sm text-slate-600 mt-2 ml-1'>{t('staff.stockSubtitle')}</span>
                </div>
            </div>
            {isAdmin && centers.length > 0 &&
                <div className='flex flex-col mt-4'>
                    <label htmlFor="stock-center" className='text-slate-600 font-bold ml-2'>{t('admin.center')}</label>
                    <Select id="stock-center" options={centers.map(c=>({value: c.id , label: c.centerName}))} value={center?.id ?? null} onChange={(value) => {pick(value); setSuccess(null)}}/>
                </div>
            }
            {!center ?
                <Card version="default" className='mt-5 px-6 py-10 text-center'>
                    <p className='text-sm text-slate-500'>{emptyMessage}</p>
                </Card>
            :
                
                <PageState loading={stockLoading || (!stock && !stockError)} error={stockError ? translateError(stockError) : null}  onRetry={stockReload}>
                    

                    <div className='mt-5'>
                        {success === center.id && <Notice kind="ok">{t('staff.stockUpdated')}</Notice>}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 p-4'>
                            {
                                BLOOD_TYPES.map(bt=>{
                                    const elem = stock?.find(st => st.bloodType === bt)
                                    
                                    return <StockCard key={elem ? `${elem.id}-${elem.lastUpdated}` : bt} row={{bloodType: bt, quantity: elem?.quantity ?? 0, lastUpdated: elem?.lastUpdated ?? null, centerId: center.id, setSuccess: setSuccess, stockReload: stockReload}}/>
                                })
                            }

                        </div>
                    </div>
                </PageState>
            }
        </PageState>

    )
}
