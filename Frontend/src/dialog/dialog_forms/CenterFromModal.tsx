import { useEffect, useState, type FormEvent } from 'react'
import {Modal} from '../../shared_components/base/Modal'
import Button from '../../shared_components/base/Button'
import { Field, inputClass } from '../../shared_components/base/Field'

export interface CenterFormValues {
  name: string
  city: string
  phone: string
  address: string
  openingHours: string
}

export default function CenterFormModal({
  isOpen,
  initial,
  onClose,
}: {
  isOpen: boolean
  initial: CenterFormValues | null
  onClose: () => void
}) {
  const isEdit = initial !== null
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [openingHours, setOpeningHours] = useState('')

  useEffect(() => {
    if (!isOpen) return
    setName(initial?.name ?? '')
    setCity(initial?.city ?? '')
    setPhone(initial?.phone ?? '')
    setAddress(initial?.address ?? '')
    setOpeningHours(initial?.openingHours ?? '')
  }, [isOpen, initial])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit center' : 'Add center'}>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Field id="center-name" label="Center name">
            <input id="center-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Centre Régional de Transfusion..." className={inputClass}/>
          </Field>
        </div>

        <Field id="center-city" label="City">
          <input id="center-city" type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="Casablanca" className={inputClass} />
        </Field>

        <Field id="center-phone" label="Phone number">
          <input id="center-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+212522300303" className={inputClass}/>
        </Field>

        <div className="md:col-span-2">
          <Field id="center-address" label="Address">
            <input id="center-address" type="text" required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Physical address" className={inputClass}/>
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field id="center-hours" label="Opening hours" hint="e.g. Mon-Fri 08:00-16:00, Sat 09:00-13:00">
            <input id="center-hours" type="text" value={openingHours} onChange={(e) => setOpeningHours(e.target.value)} placeholder="Mon-Fri 08:00-16:00" className={inputClass}/>
          </Field>
        </div>

        <div className="flex justify-end gap-3 md:col-span-2 mt-2">
          <Button type="button" version="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" version="primary">
            {isEdit ? 'Save changes' : 'Create center'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}