import Dropdown from "../base/DropDwon"
import { useState } from "react";

interface NavbarProps {
  toggleSidebar: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {
    const LANG_OPTIONS = [
        { value: 'en', label: 'English' },
        { value: 'fr', label: 'Français' },
        { value: 'ar', label: 'Arab' }
    ]
  const [isOpen, setIsOpen] = useState(false)
  const LanguageIcon = (
    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
    </svg>
  );
  const [lang, setLang] = useState("English");
  return (
    <nav className="flex items-center justify-between px-3 md:px-20 py-4 bg-white border-b border-slate-100 md:ml-64">

      <button onClick={toggleSidebar} className="md:hidden text-slate-500 hover:text-slate-700 focus:outline-none">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="flex items-center gap-1.5">
        <div className=" w-2 h-2 bg-amber-600 rounded-4xl"></div>
        <span className="text-amber-600">Live updates connected</span>
      </div>

      <div className="flex items-center gap-1.5 md:gap-3">
        <Dropdown value={lang} changement={(newLang) => setLang(newLang)} icon={LanguageIcon} options={LANG_OPTIONS}></Dropdown>
        <div className="relative flex items-center justify-center  px-3 py-2 border border-slate-300 hover:bg-slate-50 rounded-lg">
          <button onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          {
            isOpen &&
            <div className="absolute z-10 h-80 w-72 rounded-2xl mt-1 right-0 top-full bg-white shadow-2xl border border-slate-200">
              <div className="w-full h-14 border-b border-slate-200 flex items-center justify-between px-7">
                <span className="font-bold text-sm">Notifications</span>
                <button className="text-xs  text-brand-600">Mark as read</button>
              </div>
              <div className="gap-4 w-full py-2 px-2">
                <div className="flex gap-2 bg-slate-100 py-2 px-2 rounded-2xl">
                  <div className="h-2 w-2 bg-brand-600 rounded-full shrink-0 mt-2 "></div>
                  <div className="flex flex-col rounded-2xl">
                    <span className="text-sm">Your donation appointment at Center de Transfusion Sanguine  de Rabat is confirmed for Oct 15, 2026, 9:00 AM.</span>
                    <span className="text-xs text-slate-400">Oct 14, 4:12 PM</span>
                  </div>
                </div>
              </div>


            </div>
          }
        </div>
      </div>
    </nav>
  );
}
