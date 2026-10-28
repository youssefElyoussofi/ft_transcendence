import type React from "react";
import Button from "../components/base/Button";

export default function Navbar() {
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
        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-sm font-medium text-slate-700">
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
          </svg>
          English
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <Button version="secondary" className="hidden md:inline-flex" v_size="md">Sign in</Button>
        <Button version="primary">Sign up</Button>

      </div>
    </nav>
  );
}

