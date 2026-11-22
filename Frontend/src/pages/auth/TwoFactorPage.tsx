import { useState, type FormEvent } from 'react'
import AuthCard from './AuthCard'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { buttonClass } from '../../shared_components/base/buttonStyles'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../auth/useAuth'
import Notice from '../../shared_components/base/Notice'
import { translateError } from '../../i18n/translateError'
import { ApiError } from '../../api'
import { rules, validate } from '../../lib/validate'

export default function TwoFactorPage() {

  const {t} = useTranslation()
  const {verify2fa} = useAuth();

  const [code, setCode] = useState('')
  const [useBackup, setUseBackup] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  // The challenge token is dead: only a new sign-in with the password can make a new one
  const [expired, setExpired] = useState(false)
  const isEmpty = (obj: Record<string, string>) => Object.keys(obj).length === 0;



  const location = useLocation();
  const challengeToken = location?.state?.challengeToken
  if(!challengeToken)
    return <Navigate to={"/auth/login" +  location.search} replace />

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setServerError(null)
    const format = validate({code}, {code: [useBackup ? rules.code8() : rules.code6()]})
    if(!isEmpty(format)) {
      setError(t('validation.codeFormat'))
      return
    }
    setError(null)
    try {
      setBusy(true)
      await verify2fa(challengeToken, code)
    } catch(err) {
      setServerError(translateError(err))
      if(err instanceof ApiError && err.code === "TWO_FACTOR_CHALLENGE_EXPIRED")
        setExpired(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthCard title={t('auth.twoFactorTitle')} subtitle={t('auth.twoFactorSubtitle')}>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Field
          id="auth-code"
          label={useBackup ? t('auth.backupCode') : t('auth.twoFactorCode')}
          hint={useBackup ? t('auth.backupCodeHint') : undefined}
          error={error}>
          <input
            id="auth-code"
            type="text"
            autoFocus
            dir="ltr"
            inputMode={useBackup ? 'text' : 'numeric'}
            autoComplete="one-time-code"
            maxLength={useBackup ? 8 : 6}
            placeholder={useBackup ? t('auth.backupCodePlaceholder') : t('auth.twoFactorCodePlaceholder')}
            value={code}
            onChange={(e) => setCode(e.target.value.replaceAll(' ', ''))}
            className={inputClass}/>
        </Field>

        <button
          type="button"
          onClick={() => { setUseBackup((b) => !b); setCode(''); setError(null); setServerError(null)}}
          className="block text-brand-500 font-semibold hover:underline text-sm">
          {useBackup ? t('auth.useAuthenticator') : t('auth.useBackupCode')}
        </button>

        <Notice kind="error">{serverError}</Notice>
        {expired ? (
          <Link to={'/auth/login' + location.search} replace className={buttonClass('primary', 'md', 'w-full mt-3')}>
            {t('auth.signIn')}
          </Link>
        ) : (
          <Button busy={busy} type="submit" version="primary" className="w-full mt-3">
            {t('auth.twoFactorVerify')}
          </Button>
        )}
      </form>
    </AuthCard>
  )
}