import { useTranslation } from "react-i18next";
import type useWorkCenter from "../hooks/useWorkCenter";
import Select from "./base/Select";
import type { Center } from "../api/types";
import type { ReactNode } from "react";
import PageState from "./base/PageState";
import { translateError } from "../i18n/translateError";


type Work = ReturnType<typeof useWorkCenter>

export function CenterPicker({work}: {work: Work}) {
    const {t} = useTranslation()
    if(!work.isAdmin || !work.center)
        return null
    return (
        <div className='flex flex-col mt-4'>
            <label htmlFor="work-center" className='text-slate-600 font-bold ml-2'>{t('admin.center')}</label>
            <Select id="work-center" options={work.centers.map(c=>({value: c.id , label: c.centerName}))} value={work.center?.id ?? null} onChange={work.pick}/>
        </div>
    )
}


export function WithCenter({work, children}: {work: Work; children: (center: Center) => ReactNode}) {
    
    const {t} = useTranslation()

    const emptyMessage = work.isAdmin ? t('admin.noCenters') : t('staff.noCenterAssigned')
    

    return (
        <PageState empty={!work.center} emptyMessage={emptyMessage} loading={work.loading} error={work.error ? translateError(work.error): null} onRetry={work.reload}>
            {work.center && children(work.center)}
        </PageState>
    )
}