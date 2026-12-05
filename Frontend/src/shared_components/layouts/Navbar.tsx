import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LogoDropIcon } from '../base/icons'
import LanguageSwitcher from '../LanguageSwitcher'
import { useAuth } from '../../auth/useAuth'
import { redirect } from '../../routes/roles'
import { buttonClass } from '../base/buttonStyles'

export default function Navbar() {
  const { t } = useTranslation()
  const {user} = useAuth()

  return (
    <nav className="flex items-center justify-between px-3 md:px-20 py-4 bg-white border-b border-slate-100">
      <Link to="/" className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-2xl bg-[#E82B4B] text-white flex items-center justify-center shadow-lg shadow-black/20">
          <LogoDropIcon/>
        </div>
        <span className="hidden sm:inline font-bold text-black tracking-tight">RedDrop</span>
      </Link>

      <div className="flex items-center gap-1.5 md:gap-3">
        <LanguageSwitcher/>
          {user
            ? <Link to={redirect(user.role)} className={buttonClass('primary', 'md')}>{t('header.goToApp')}</Link>
            : <>
               <Link to="/auth/login"    className={buttonClass('secondary', 'md')}>{t('header.signIn')}</Link>
                <Link to="/auth/register" className={buttonClass('primary', 'md')}>{t('header.signUp')}</Link>
              </>
          }
      </div>
    </nav>
  )
}