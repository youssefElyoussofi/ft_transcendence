interface infosProps
{
    id: string
    label: string
    error?: string | null
    hint?: string
    className?: string
    children : React.ReactNode
}

export function Field({ id, label, error, className, hint, children }:
  infosProps) {
  return (
    <div className={`flex flex-col gap-1 ${className ?? ''}`}>
      <label htmlFor={id} className="text-sm font-medium text-slate-700">{label}</label>
      {children}
      {error ? <span className="text-xs text-brand-700">{error}</span>
             : hint && <span className="text-xs text-slate-400">{hint}</span>}
    </div>
  )
}

export const inputClass = 'w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-500'