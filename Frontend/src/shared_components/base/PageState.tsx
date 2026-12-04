import type { ReactNode } from 'react'
import Button from './Button'
import { useTranslation } from 'react-i18next'

interface PageStateProps {
  loading?: boolean
  error?: string | null
  empty?: boolean
  emptyMessage?: string
  onRetry?: () => void
  children: ReactNode
}

export default function PageState({ loading, error, empty, emptyMessage, onRetry, children,
}: PageStateProps) {
  const { t } = useTranslation()
  if (loading) {
    return (
      <div className="space-y-4 animate-pulse py-6">
        <div className="h-8 w-48 bg-slate-200 rounded-lg" />
        <div className="h-32 bg-slate-200 rounded-2xl" />
      </div>
    )
  }

  if (error) {
    return (
      <div role="alert" className="rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center space-y-3">
        <p className="text-sm font-medium text-brand-700">{error}</p>
        {onRetry && (
          <Button version="secondary" v_size="sm" onClick={onRetry}>
            {t('common.retry')}
          </Button>
        )}
      </div>
    )
  }

  if (empty) {
    return <p className="py-12 text-center text-sm text-slate-400">{emptyMessage ?? t('common.noResults')}</p>
  }

  return <>{children}</>
}