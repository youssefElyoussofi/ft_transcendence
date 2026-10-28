import type React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 px-4 md:px-8 py-8 md:py-12 mt-auto">
      {/* <div className="flex flex-col md:flex-row justify-between items-start gap-8"> */}
        
        {/* Section Gauche : Logo, Description et Copyright */}
        <div className="flex flex-col gap-4 max-w-sm">
          {/* Logo aligné avec le texte */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E82B4B] text-white flex items-center justify-center shadow-lg shadow-[#E82B4B]/30 shrink-0">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
              </svg>
            </div>
            <span className="font-bold text-slate-900 text-lg tracking-tight">
              RedDrop
            </span>
          </div>
          
          {/* Texte descriptif */}
          <p className="text-sm text-slate-500 leading-relaxed">
            RedDrop — connecting blood donors with transfusion centers across Morocco.
          </p>
          
          {/* Copyright du projet 42 */}
          <p className="text-xs text-slate-400 mt-2 md:mt-4">
            © 2026 RedDrop — a 42 Common Core project
          </p>
        </div>

        {/* Section Droite : Liens de navigation */}
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Terms of Service
          </a>
        </div>

      {/* </div> */}
    </footer>
  );
}