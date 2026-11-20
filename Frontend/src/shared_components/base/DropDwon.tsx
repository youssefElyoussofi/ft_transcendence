import { useState, useRef, useEffect, type ReactNode } from "react";

export interface Option { 
  value: string; 
  label: string; 
}

interface DropdownProps {
  id?: string;
  options: readonly Option[];
  value: string | null;
  changement: (value: string) => void;
  icon?: ReactNode;
  className?: string;
}

export default function Dropdown({id, options, value, changement, icon, className = '' }: DropdownProps) {

    const selectedOption = options.find((opt) => opt.value === value);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        function handleClickOutside(ev_o: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(ev_o.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, []);
    return (
        <div className="relative" ref={dropdownRef}>
            <button id={id} type="button" onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-sm font-medium text-slate-700 w-full">
                {icon}

                <span>{selectedOption ? selectedOption.label : value}</span>
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
           {isOpen && (
                <div className={`absolute mt-2 min-w-full bg-white border-slate-100 rounded-xl shadow-lg z-20 py-1 ${className}`}>
                    {options.map((option) => (
                        <button key={option.value} type="button" onClick={() => {  changement(option.value); setIsOpen(false);}} 
                            className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 hover:rounded-2xl transition-colors"> 
                            {option.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
