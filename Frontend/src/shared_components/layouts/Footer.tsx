import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-white border-t border-slate-100 justify-between grid grid-cols-1 md:grid-cols-2 px-4 md:px-8 py-8 md:py-12 mt-auto" >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#E82B4B] text-white flex items-center justify-center shadow-lg shadow-[#E82B4B]/30 shrink-0">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
            </svg>
          </div>
          <span className="font-bold tracking-tight">RedDrop</span>
        </div>
        <p className="text-sm text-slate-500">{t('footer.tagline')}</p>
      </div>
      <div className="flex items-center gap-5 md:justify-end py-4">
        <Link to="/legal/privacy" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">{t('footer.privacyPolicy')}</Link>
        <Link to="/legal/tos" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">{t('footer.termsOfService')}</Link>
      </div>
      <div className="py-4">
        <p className="text-xs text-slate-400">{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}