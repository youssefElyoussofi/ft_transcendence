import { useState, type FormEvent } from 'react'
import AuthCard from './AuthCard'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'

export default function TwoFactorPage() {
  const [code, setCode] = useState('')
  const [useBackup, setUseBackup] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(code.trim() ? null : 'Required')
  }

  return (
    <AuthCard title="Two step verification" subtitle="One more step, confirm it's really you">
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Field
          id="auth-code"
          label={useBackup ? 'Backup code' : 'Authentication code'}
          error={error}>
          <input
            id="auth-code"
            type="text"
            inputMode={useBackup ? 'text' : 'numeric'}
            autoComplete="one-time-code"
            maxLength={useBackup ? 12 : 6}
            placeholder={useBackup ? 'Enter 12-character backup code' : 'Enter the code'}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={inputClass}/>
        </Field>

        <button
          type="button"
          onClick={() => { setUseBackup((b) => !b); setCode(''); setError(null)}}
          className="block text-brand-500 font-semibold hover:underline text-sm">
          {useBackup ? 'Use authenticator app code instead' : 'Lost your phone? Use a backup code'}
        </button>
        <Button type="submit" version="primary" className="w-full mt-3">
          Verify
        </Button>
      </form>
    </AuthCard>
  )
}