import React from "react";


export default function Notice({kind, children} : {kind: 'ok' | 'error'; children: React.ReactNode}) {
    if(!children)
        return null
    return (
        <p role={kind === 'error' ? 'alert' : 'status'}
            className={`rounded-xl px-4 py-2.5 text-sm ${kind === 'ok' ? 'bg-green-50 text-green-800' : 'bg-brand-50 text-brand-800'}`}>
                {children}
            </p>
    )
}