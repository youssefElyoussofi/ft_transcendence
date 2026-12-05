import i18n from '../i18n'
import { isoDay } from './format'

export type Rule = (v: string) => string | null

// Messages are translated when the rule runs, so they follow the current language.
const tr = (key: string, opts: Record<string, unknown> = {}) => i18n.t(`validation.${key}`, opts)

export const rules = {
  required: (msg?: string): Rule => (v) => (v.trim() ? null : msg ?? tr('required')),
  email: (): Rule => (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : tr('email'),
  length: (min: number, max: number): Rule => (v) => {
    const n = v.trim().length
    if (n < min) return tr('minlength', { requiredLength: min })
    if (n > max) return tr('maxlength', { requiredLength: max })
    return null
  },
  password: (): Rule => (v) => {
    if (v.length < 8) return tr('minlength', { requiredLength: 8 })
    if (v.length > 72) return tr('maxlength', { requiredLength: 72 })
    if (!/[A-Za-z]/.test(v)) return tr('passwordLetter')
    if (!/\d/.test(v)) return tr('passwordDigit')
    return null
  },
  phone: (): Rule => (v) =>
    v === '' || /^[+0-9 ()-]{8,20}$/.test(v) ? null : tr('phone'),
  // Compare calendar days ("2026-12-05" strings sort like dates): today is not in the past, as for the backend's @Past.
  past: (): Rule => (v) =>
    v && v < isoDay() ? null : tr('pastDate'),
  code6: (): Rule => v => (/^\d{6}$/.test(v.trim()) ? null : tr('codeFormat')),
  code8: (): Rule => v => (/^[A-Za-z0-9]{8}$/.test(v.trim()) ? null : tr('codeFormat'))
}

export function validate<F extends Record<string, string>>(
  form: F,
  schema: Partial<Record<keyof F, Rule[]>>
) {
  const errors: Partial<Record<keyof F, string>> = {}
  for (const key in schema) {
    const error = schema[key]!.map((rule) => rule(form[key] ?? '')).find(Boolean)
    if (error) errors[key] = error
  }
  return errors
}

export const isEmpty = (obj: Record<string, string>) => Object.keys(obj).length === 0;
