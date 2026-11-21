import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Button from '../base/Button'
import Select from '../base/Select'
import { LOCALE_OPTIONS } from '../../lib/constants'
import { setLocale } from '../../i18n'
import { GlobeIcon, LogoDropIcon } from '../base/icons'
import type { Locale } from '../../api/types'

export default function Navbar() {
  const { i18n } = useTranslation()

  return (
    <nav className="flex items-center justify-between px-3 md:px-20 py-4 bg-white border-b border-slate-100">
      <Link to="/" className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-2xl bg-[#E82B4B] text-white flex items-center justify-center shadow-lg shadow-black/20">
          <LogoDropIcon/>
        </div>
        <span className="font-bold text-black tracking-tight">RedDrop</span>
      </Link>

      <div className="flex items-center gap-1.5 md:gap-3">
        <Select
          value={(i18n.language?.slice(0, 2) as Locale) || 'en'}
          onChange={(l) => setLocale(l)}
          icon={<GlobeIcon />}
          options={LOCALE_OPTIONS}
        />
        <Link to="/auth/login">
          <Button version="secondary" className="hidden md:inline-flex" v_size="md">
            Sign in
          </Button>
        </Link>
        <Link to="/auth/register">
          <Button version="primary">Sign up</Button>
        </Link>
      </div>
    </nav>
  )
}