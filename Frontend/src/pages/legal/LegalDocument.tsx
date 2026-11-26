import { useTranslation } from "react-i18next";

/* One legal text from the translation files: legal.<doc>.title and intro, then the sections s1, s2, …
   Each section has a title (sNTitle) and, when they exist: sNIntro, sNBody, sNItem1…, sNNote, sNLegal. */
export default function LegalDocument({ doc }: { doc: 'privacy' | 'terms' }) {
    const { t, i18n } = useTranslation()
    const has = (key: string) => i18n.exists(`legal.${doc}.${key}`)
    const text = (key: string) => t(`legal.${doc}.${key}`)

    const sections: number[] = []
    for (let n = 1; has(`s${n}Title`); n++) sections.push(n)

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-extrabold text-slate-900">{text('title')}</h1>
                <p className="text-sm text-slate-400 mt-2">{t('legal.lastUpdated')}</p>
            </div>
            <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm">
                <div className="text-sm text-slate-600 leading-relaxed space-y-6">
                    <p>{text('intro')}</p>
                    {sections.map(n => {
                        const items: string[] = []
                        for (let i = 1; has(`s${n}Item${i}`); i++) items.push(text(`s${n}Item${i}`))
                        return (
                            <div key={n}>
                                <h2 className="text-base font-bold text-slate-900 mb-2">{text(`s${n}Title`)}</h2>
                                {has(`s${n}Intro`) && <p className="mb-3">{text(`s${n}Intro`)}</p>}
                                {has(`s${n}Body`) && <p>{text(`s${n}Body`)}</p>}
                                {items.length > 0 && (
                                    <ul className="space-y-3">
                                        {items.map(item => (
                                            <li key={item} className="flex gap-3">
                                                <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {has(`s${n}Note`) && <p className="mt-3">{text(`s${n}Note`)}</p>}
                                {has(`s${n}Legal`) && <p className="mt-3 text-slate-400">{text(`s${n}Legal`)}</p>}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
