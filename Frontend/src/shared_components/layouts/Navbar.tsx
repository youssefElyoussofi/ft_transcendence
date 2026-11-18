import Button from "../base/Button";
import { Link } from "react-router-dom"
import Dropdown from "../base/DropDwon"
import { useState } from "react";

export default function Navbar() {
  const LANG_OPTIONS = [
        { value: 'en', label: 'English' },
        { value: 'fr', label: 'Français' },
        { value: 'ar', label: 'Arab' }
    ]
const LanguageIcon = (
    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
    </svg>
  );
  const [lang, setLang] = useState("English");
  
  return (
    <nav className="flex items-center justify-between px-3 md:px-30 py-4 bg-white border-b border-slate-100">

      <div className="flex items-center gap-1.5 md:gap-3">
        <div className="w-10 h-10 rounded-2xl bg-[#E82B4B] text-white flex items-center justify-center shadow-lg shadow-black/50">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
          </svg>
        </div>
        <span className="font-bold text-black tracking-tight">RedDrop</span>
      </div>

      <div className="flex items-center gap-1.5 md:gap-3">
        <Dropdown value={lang} changement={(newLang) => setLang(newLang)} icon={LanguageIcon} options={LANG_OPTIONS}></Dropdown>

        <Link to="/auth/login"><Button version="secondary" className="hidden md:inline-flex" v_size="md">Sign in</Button></Link>
        <Link to="/auth/register"><Button version="primary">Sign up</Button></Link>

      </div>
    </nav>
  );
}

