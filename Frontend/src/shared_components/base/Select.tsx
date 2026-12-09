import { useState, useRef, useEffect, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

export interface Option<V extends string = string> {
  value: V
  label: string
}

interface SelectProps<V extends string> {
  id?: string
  options: readonly Option<V>[]
  value: V | null
  onChange: (value: NoInfer<V>) => void
  placeholder?: string
  icon?: ReactNode
  className?: string
  inlineMenu?: boolean
}

export default function Select<V extends string>({
  id,
  options,
  value,
  onChange,
  placeholder,
  icon,
  className = '',
  inlineMenu = false,
}: SelectProps<V>) {
  const { t } = useTranslation()
  const selectedOption = options.find((opt) => opt.value === value)
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (isOpen && inlineMenu) {
      listRef.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [isOpen, inlineMenu])

  useEffect(() => {
    function handleClickOutside(ev: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(ev.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef} >
      <button id={id} type="button" aria-haspopup="listbox" aria-expanded={isOpen}
        onClick={() => setIsOpen((o) => !o)}
        className="flex items-center justify-between gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-sm font-medium text-slate-700 w-full">
        <span className="flex items-center gap-2 truncate">
          {icon}
          <span dir="auto">{selectedOption ? selectedOption.label : (placeholder ?? t('common.select'))}</span>
        </span>
        <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          role="listbox"
          className={`mt-2 min-w-full max-h-[min(15rem,40dvh)] overflow-y-auto overscroll-contain bg-white border border-slate-100 rounded-xl shadow-lg z-20 py-1 ${inlineMenu ? '' : 'absolute'} ${className}`}>
          {options.map((option) => (
            <li key={option.value}>
              <button type="button" role="option"
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value)
                  setIsOpen(false)
                }}
                className="w-full text-start px-4 py-2 text-sm hover:bg-slate-50 transition-colors">
                <span dir="auto">{option.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
