import { useState, useRef, useEffect } from "react";


interface DropdownProps extends React.ButtonHTMLAttributes<HTMLButtonElement>{
    options: string[];
    value: string;
    changement: (val: string) => void;
    icon?: React.ReactNode;
}
export default function LangDropdown({ options, value, changement, icon, className = '' }: DropdownProps) {

    const [isOpen, setIsOpen] = useState(false);
    // const [isLangOpen, setIsLangOpen] = useState(false)
    // const [selectedLang, setSelectedLang] = useState("English")
    const dropdownRef = useRef<HTMLDivElement>(null)
    // const languages = ["English", "Francais", "Arab"]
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
            <button type="button" onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-sm font-medium text-slate-700 w-full">
                {/* <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                {selectedLang} */}
                {icon && icon}

                {value}
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {isOpen && <div className={`absolute mt-2 w-30 bg-white border-slate-100 rounded-xl shadow-lg z-10 ${className}`}>
                    {options.map((option) => (
                        <button key={option} onClick={() => { changement(option); setIsOpen(false) }} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 transition-colors"> {option} </button>
                    ))}
                </div>
            }
        </div>
    );
}
