import LiveDot from "../LiveDot";
import NotificationBell from "../NotificationBell";
import LanguageSwitcher from "../LanguageSwitcher";
import { useTranslation } from "react-i18next";

interface NavbarProps {
  toggleSidebar: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {
  const { t } = useTranslation()

  return (
    <nav className="flex items-center justify-between px-3 md:px-20 py-4 bg-white border-b border-slate-100 md:ms-64">

      <button type="button" onClick={toggleSidebar} aria-label={t('a11y.openMenu')} className="md:hidden text-slate-500 hover:text-slate-700 focus:outline-none">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="flex items-center gap-1.5">
        <LiveDot/>
      </div>

      <div className="flex items-center gap-1.5 md:gap-3">
        <LanguageSwitcher/>
        <NotificationBell/>
      </div>
    </nav>
  );
}
