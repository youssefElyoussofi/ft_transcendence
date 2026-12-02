import { useState, type FormEvent } from 'react'
import { Modal } from '../../shared_components/base/Modal'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'
import type { Center, CenterRequest } from '../../api/types'
import { rules, validate, type Rule } from '../../lib/validate'
import { api } from '../../api'
import { useTranslation } from 'react-i18next'
import { translateError } from '../../i18n/translateError'
import Notice from '../../shared_components/base/Notice'

function stripPhone(raw: string): string {
  return raw.replace(/[ ()-]/g, '').trim()
}

export default function CenterFormModal({
  center,
  onClose,
  onSaved,
}: {
  center: Center | null
  onClose: () => void
  onSaved: (message: string) => void
}) {
  const { t } = useTranslation()
  const isEdit = center !== null

  const [form, setForm] = useState({
    centerName: center?.centerName ?? '',
    centerCityLocation: center?.centerCityLocation ?? '',
    physicalAddress: center?.physicalAddress ?? '',
    phoneNumber: center?.phoneNumber ?? '',
    openingHours: center?.openingHours ?? '',
  })

  const [errors, setErrors] = useState<Partial<Record<string, string>>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  function updateField(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitError(null)

    const cleanedPhone = stripPhone(form.phoneNumber)

    const schema: Partial<Record<keyof typeof form, Rule[]>> = {
      centerName: [rules.required(), rules.length(2, 120)],
      centerCityLocation: [rules.required(), rules.length(2, 120)],
      physicalAddress: [rules.required(), rules.length(5, 250)],
      phoneNumber: [rules.phone()],
    }

    const validationErrors = validate(
      { ...form, phoneNumber: cleanedPhone },
      schema
    )

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const payload: CenterRequest = {
      centerName: form.centerName.trim(),
      centerCityLocation: form.centerCityLocation.trim(),
      physicalAddress: form.physicalAddress.trim(),
      phoneNumber: cleanedPhone || null,
      openingHours: form.openingHours.trim() || null,
    }

    try {
      setBusy(true)
      if (isEdit) {
        await api.centers.update(center.id, payload)
        onSaved(t('admin.centerUpdated'))
      } else {
        await api.centers.create(payload)
        onSaved(t('admin.centerCreated'))
      }
    } catch (err) {
      setSubmitError(translateError(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <Modal isOpen onClose={busy ? () => { } : onClose} title={isEdit ? t('admin.editCenter') : t('admin.addCenter')}>
      <form onSubmit={(e) => void handleSubmit(e)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {submitError && (
          <div className="md:col-span-2">
            <Notice kind="error">{submitError}</Notice>
          </div>
        )}

        <div className="md:col-span-2">
          <Field id="center-name" label={t('admin.centerName')} error={errors.centerName}>
            <input id="center-name" type="text" value={form.centerName} onChange={(e) => updateField('centerName', e.target.value)}
              placeholder="Centre Régional de Transfusion..." className={inputClass}/>
          </Field>
        </div>

        <Field id="center-city" label={t('auth.city')} error={errors.centerCityLocation}>
          <input id="center-city" type="text" value={form.centerCityLocation} onChange={(e) => updateField('centerCityLocation', e.target.value)} placeholder="Casablanca" className={inputClass}/>
        </Field>

        <Field id="center-phone" label={t('auth.phoneNumber')} error={errors.phoneNumber}>
          <input id="center-phone" type="tel" autoComplete="tel" value={form.phoneNumber}
            onChange={(e) => updateField('phoneNumber', e.target.value)}
            placeholder="+212522300303"
            className={inputClass}/>
        </Field>

        <div className="md:col-span-2">
          <Field id="center-address" label={t('admin.address')} error={errors.physicalAddress}>
            <input id="center-address" type="text" value={form.physicalAddress}
              onChange={(e) => updateField('physicalAddress', e.target.value)}
              placeholder="Rue Abou Bakr Razi, Maarif..."
              className={inputClass}/>
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field id="center-hours" label={t('admin.openingHours')} hint="e.g. Mon-Fri 08:00-16:00, Sat 09:00-13:00" error={errors.openingHours}>
            <input id="center-hours" type="text" value={form.openingHours}
              onChange={(e) => updateField('openingHours', e.target.value)}
              placeholder="Mon-Fri 08:00-16:00"
              className={inputClass}/>
          </Field>
        </div>

        <div className="flex justify-end gap-3 md:col-span-2 mt-2">
          <Button type="button" version="secondary" disabled={busy} onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" version="primary" busy={busy}>
            {isEdit ? t('common.save') : t('admin.createCenter')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}