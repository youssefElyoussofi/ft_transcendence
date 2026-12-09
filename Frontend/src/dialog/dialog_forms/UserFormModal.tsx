import { useState, type FormEvent } from 'react'
import { Modal } from '../../shared_components/base/Modal'
import Button from '../../shared_components/base/Button'
import Dropdown from '../../shared_components/base/Select'
import { Field, inputClass } from '../../shared_components/base/Field'
import { BLOOD_TYPE_OPTIONS, LOCALE_OPTIONS } from '../../lib/constants'
import type { BloodType, Center, Locale, SystemRole, User } from '../../api/types'
import { useTranslation } from 'react-i18next'
import { rules, validate, type Rule } from '../../lib/validate'
import { api } from '../../api'
import { translateError } from '../../i18n/translateError'
import Notice from '../../shared_components/base/Notice'

const ROLES: SystemRole[] = ['DONOR_USER', 'CENTER_STAFF', 'SYSTEM_ADMIN']

function stripPhone(raw: string): string {
  return raw.replace(/[ ()-]/g, '').trim()
}


export default function UserFormModal({ user, centers = [], centerOf = {}, onClose, onSaved }: {
    user: User | null
    centers: Center[]; centerOf: Record<string, string>; onClose: () => void
    onSaved: (message: string) => void
  }) {

  const { t } = useTranslation()
  const isEdit = user !== null

  const [form, setForm] = useState({
    email: user?.email ?? '',
    password: '',
    name: user?.name ?? '',
    dateOfBirth: user?.dateOfBirth ?? '',
    city: user?.city ?? '',
    phoneNumber: user?.phoneNumber ?? '',
  })

  const [bloodType, setBloodType] = useState<BloodType | null>(user?.bloodType ?? null)
  const [preferredLocale, setPreferredLocale] = useState<Locale>(user?.preferredLocale ?? 'en')
  const [role, setRole] = useState<SystemRole>(user?.role ?? 'DONOR_USER')
  const [centerId, setCenterId] = useState<string>(user ? (centerOf[user.id] ?? '') : '')

  const [errors, setErrors] = useState<Partial<Record<string, string>>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  function updateField(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }
  const roleOptions = ROLES.map((r) => (
    { value: r, label: t(`roles.${r}`) }
  ))

  const centerOptions = centers.map((c) => (
    {
      value: c.id, label: c.centerName
    }
  ))
  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitError(null)

    const cleanedPhone = stripPhone(form.phoneNumber)

    const schema: Partial<Record<keyof typeof form, Rule[]>> = {
      email: [rules.required(), rules.email()],
      name: [rules.required(), rules.length(2, 120)],
      dateOfBirth: [rules.required(), rules.past()],
      city: [rules.required(), rules.length(2, 120)],
      phoneNumber: [rules.phone()],
    }

    if (!isEdit) {
      schema.password = [rules.required(), rules.password()]
    }

    const validationErrors: Partial<Record<string, string>> = validate(
      { ...form, phoneNumber: cleanedPhone },
      schema
    )

    if (role === 'CENTER_STAFF' && !centerId) {
      validationErrors.centerId = t('admin.centerRequired')
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const basePayload = {
      email: form.email.trim(),
      name: form.name.trim(),
      dateOfBirth: form.dateOfBirth,
      city: form.city.trim(),
      phoneNumber: cleanedPhone || null,
      bloodType,
      preferredLocale,
      role,
      centerId: role === 'CENTER_STAFF' ? centerId : null,
    }

    try {
      setBusy(true)
      if (isEdit) {
        await api.users.update(user.id, basePayload)
        onSaved(t('admin.userUpdated'))
      } else {
        await api.users.create({ ...basePayload, password: form.password })
        onSaved(t('admin.userCreated'))
      }
    } catch (err) {
      setSubmitError(translateError(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <Modal
      isOpen
      onClose={busy ? () => { } : onClose}
      title={isEdit ? t('admin.editUser') : t('admin.addUser')}
    >
      <form onSubmit={(e) => void handleSubmit(e)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {submitError && (
          <div className="md:col-span-2">
            <Notice kind="error">{submitError}</Notice>
          </div>
        )}

        <Field id="user-email" label={t('auth.email')} error={errors.email}>
          <input
            id="user-email"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="example@reddrop.ma"
            className={inputClass}
          />
        </Field>

        <Field id="user-fullname" label={t('auth.name')} error={errors.name}>
          <input
            id="user-fullname"
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder={t('auth.namePlaceholder')}
            className={inputClass}
          />
        </Field>

        {!isEdit && (
          <div className="md:col-span-2">
            <Field id="user-password" label={t('auth.password')} hint={t('auth.passwordHint')} error={errors.password}>
              <input id="user-password" type="password" value={form.password} onChange={(e) => updateField('password', e.target.value)} className={inputClass} />
            </Field>
          </div>
        )}

        <Field id="user-dob" label={t('auth.dateOfBirth')} error={errors.dateOfBirth}>
          <input id="user-dob" type="date" value={form.dateOfBirth} onChange={(e) => updateField('dateOfBirth', e.target.value)} className={inputClass} />
        </Field>

        <Field id="user-city" label={t('auth.city')} error={errors.city}>
          <input id="user-city" type="text" value={form.city} onChange={(e) => updateField('city', e.target.value)} placeholder="Rabat" className={inputClass} />
        </Field>

        <Field id="user-phone" label={t('auth.phoneNumber')} error={errors.phoneNumber}>
          <input id="user-phone" type="tel" value={form.phoneNumber} onChange={(e) => updateField('phoneNumber', e.target.value)} placeholder="+212600000000" className={inputClass} />
        </Field>

        <Field id="user-blood" label={t('auth.bloodType')}>
          <Dropdown id="user-blood"  options={BLOOD_TYPE_OPTIONS} value={bloodType} placeholder={t('bloodTypes.unknown')} onChange={(v) => setBloodType((v as BloodType) || null)} className="w-full" />
        </Field>

        <Field id="user-lang" label={t('auth.preferredLanguage')}>
          <Dropdown id="user-lang" inlineMenu options={LOCALE_OPTIONS} value={preferredLocale} onChange={(v) => setPreferredLocale(v as Locale)} className="w-full" />
        </Field>

        <Field id="user-role" label={t('admin.role')}>
          <Dropdown id="user-role" inlineMenu options={roleOptions} value={role} onChange={(v) => setRole(v as SystemRole)} className="w-full" />
        </Field>

        {role === 'CENTER_STAFF' && (
          <div className="md:col-span-2">
            <Field id="user-center" label={t('admin.center')} hint={t('admin.centerRequired')} error={errors.centerId}>
              <Dropdown id="user-center" inlineMenu options={centerOptions} value={centerId || null} placeholder={t('admin.centerRequired')}
                onChange={(v) => {
                  setCenterId(v)
                  if (errors.centerId) {
                    setErrors((prev) => ({ ...prev, centerId: undefined }))
                  }
                }}
                className="w-full"
              />
            </Field>
          </div>
        )}

        <div className="flex justify-end gap-3 md:col-span-2 mt-2">
          <Button type="button" version="secondary" disabled={busy} onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" version="primary" busy={busy}>
            {isEdit ? t('common.save') : t('admin.createUser')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
