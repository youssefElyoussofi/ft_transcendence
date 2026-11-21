import { Link, useSearchParams } from 'react-router-dom'
import AuthCard from './AuthCard'
import Button from '../../shared_components/base/Button'

export default function OAuthCallbackPage() {
  const [params] = useSearchParams()
  const error = params.get('error')

  if (error === 'unverified') {
    return (
      <AuthCard title="Sign in">
        <div className="space-y-6 mt-4">
          <p className="text-slate-500">
            That provider has not verified your e-mail address. Verify it with them, then try again.
          </p>
          <Link to="/auth/login" className="inline-block">
            <Button type="button" version="primary">
              Sign in
            </Button>
          </Link>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="Signing you in..." subtitle="Completing authentication with your provider">
      <div className="py-8 text-sm text-slate-500">Please wait a moment…</div>
    </AuthCard>
  )
}