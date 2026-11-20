import i18n from './index'
import type { ApiError } from '../api/errors'

export function translateError(error: unknown): string {
  const e = error as Partial<ApiError>
  const key = `errors.${e.code ?? 'INTERNAL_ERROR'}`
  return i18n.exists(key) ? i18n.t(key) : (e.message || i18n.t('errors.INTERNAL_ERROR'))
}
