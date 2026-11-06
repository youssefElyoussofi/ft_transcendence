import type React from "react";

import Dropdown from "../base/DropDwon"
import { useState } from "react";

export default function Navbar() {
  const LanguageIcon = (
    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
    </svg>
  );
  const [lang, setLang] = useState("English");
  return (
    <nav className="flex items-center justify-between px-3 md:px-20 py-4 bg-white border-b border-slate-100 ml-64">


      <div className="flex items-center gap-1.5">
        <div className=" w-2 h-2 bg-amber-600 rounded-4xl"></div>
        <span className="text-amber-600">Live updates connected</span>
      </div>


      <div className="flex items-center gap-1.5 md:gap-3">
        <Dropdown value={lang} changement={(newLang) => setLang(newLang)} icon={LanguageIcon} options={["English", "Francais", "Arab"]}></Dropdown>
        <div className="flex items-center justify-center  px-3 py-2 border border-slate-300 hover:bg-slate-50 rounded-lg">
        <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      </div>
      </div>
    </nav>
  );
}
