export type Rule = (v: string) => string | null

export const rules = {
  required: (msg = 'Required'): Rule => (v) => (v.trim() ? null : msg),
  email: (): Rule => (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Enter a valid e-mail address',
  length: (min: number, max: number): Rule => (v) =>
    v.trim().length >= min && v.trim().length <= max
      ? null
      : `Between ${min} and ${max} characters`,
  password: (): Rule => (v) =>
    v.length >= 8 && v.length <= 72 && /[A-Za-z]/.test(v) && /\d/.test(v)
      ? null
      : 'At least 8 characters, with a letter and a digit',
  phone: (): Rule => (v) =>
    v === '' || /^[+0-9 ()-]{8,20}$/.test(v) ? null : 'Enter a valid phone number',
  past: (): Rule => (v) =>
    v && new Date(v) < new Date() ? null : 'Enter a date in the past',
  code6: (): Rule => v => (/^\d{6}$/.test(v.trim()) ? null : 'Enter a valid code'),
  code8: (): Rule => v => (/^[A-Za-z0-9]{8}$/.test(v.trim()) ? null : 'Enter a valid code')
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