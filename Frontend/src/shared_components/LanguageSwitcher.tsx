import { useTranslation } from "react-i18next"
import { useAuth } from "../auth/useAuth"
import type { Locale } from "../api/types"
import { LOCALES, setLocale } from "../i18n"
import { api } from "../api"
import Select from "./base/Select"
import { GlobeIcon } from "./base/icons"

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const { user, setUser, needsTwoFactorSetup } = useAuth()

  async function change(code: Locale) {
    setLocale(code)
    if (user && !needsTwoFactorSetup) { try { setUser(await api.me.setLocale(code)) } catch { /* not fatal */ } }
  }

  return <Select id="language" options={LOCALES} value={i18n.language as Locale} onChange={change} icon={<GlobeIcon />} />
}