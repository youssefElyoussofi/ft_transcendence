import { useEffect, useState } from 'react'
import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import CenterFormModal from '../../dialog/dialog_forms/CenterFromModal'
import { useTranslation } from 'react-i18next'
import type { Center, CenterStaff, User } from '../../api/types'
import { api } from '../../api'
import { translateError } from '../../i18n/translateError'
import Notice from '../../shared_components/base/Notice'
import ConfirmDialog from '../../dialog/dialog_msg/ConfirmDialog'
import type { Option } from '../../shared_components/base/Select'
import Select from '../../shared_components/base/Select'


export default function CentersAdminPage() {
  const { t } = useTranslation()
  const [centers, setCenters] = useState<Center[]>([])
  const [staffByCenter, setStaffByCenter] = useState<Record<string, CenterStaff[]>>({})

  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [modalTarget, setModalTarget] = useState<'create' | Center | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [banner, setBanner] = useState<string | null>(null)

  const [deleteTarget, setDeleteTarget] = useState<Center | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [unassigningId, setUnassigningId] = useState<string | null>(null)

  const [allUsers, setAllUsers] = useState<User[]>([])
  const [selectedStaffInDropdown, setselectedStaffInDropdown] = useState<Record<string, string>>({})
  const [assigningCenterId, setAssigningCenterId] = useState<string | null>(null)

  async function loadAll() {
    try {
      setLoading(true)
      setError(null)
      const [centersList, usersList] = await Promise.all([
        api.centers.list(),
        api.users.list(),
      ])
      const staffGroups = await Promise.all(
        centersList.map((c) => api.centers.staff(c.id))
      )
      const grouped: Record<string, CenterStaff[]> = {}
      centersList.forEach((c, idx) => {
        grouped[c.id] = staffGroups[idx]
      })
      setCenters(centersList)
      setStaffByCenter(grouped)
      setAllUsers(usersList)
    } catch (err) {
      setError(translateError(err))
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    void loadAll()
  }, [])

  function openDeleteDialog(target: Center) {
    setDeleteError(null)
    setDeleteTarget(target)
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    try {
      setDeleting(true)
      setDeleteError(null)
      setBanner(null)
      await api.centers.remove(deleteTarget.id)
      setCenters((prev) => prev.filter((c) => c.id !== deleteTarget.id))
      setBanner(t('admin.centerDeleted'))
      setDeleteTarget(null)
    } catch (err) {
      setDeleteError(translateError(err))
    } finally {
      setDeleting(false)
    }
  }

  function handleSaved(message: string) {
    setModalTarget(null)
    setBanner(message)
    void loadAll()
  }

  async function handleUnassignStaff(centerId: string, staff: CenterStaff) {
    try {
      setUnassigningId(staff.userId)
      setError(null)
      setBanner(null)
      await api.centers.unassign(staff.userId)
      setStaffByCenter((prev) => ({
        ...prev,
        [centerId]: (prev[centerId] ?? []).filter((s) => s.userId !== staff.userId),
      }))
      setBanner(t('admin.staffRemoved'))
    } catch (err) {
      setError(translateError(err))
    } finally {
      setUnassigningId(null)
    }
  }

  const assignedIds: string[] = []
  for (const staffList of Object.values(staffByCenter)) {
    for (const s of staffList) {
      assignedIds.push(s.userId)
    }
  }

  const unassignedStaff = allUsers.filter((u) => u.role === 'CENTER_STAFF' && !assignedIds.includes(u.id))

  async function handleAssignStaff(centerId: string) {
    const userId = selectedStaffInDropdown[centerId]
    if (!userId) {
      return
    }
    try {
      setAssigningCenterId(centerId)//Button assign (spinner / loading) 
      setError(null)
      setBanner(null)
      const created = await api.centers.assign(centerId, userId)
      setStaffByCenter((prev) => ({// Llista dyal les staff li maffichiya f lcarte
        ...prev, [centerId]: [...(prev[centerId] ?? []), created]
      }))
      setselectedStaffInDropdown((prev) => ({ ...prev, [centerId]: '' }))// cleanitha
      setBanner(t('admin.staffAssigned'))
    } catch (err) {
      setError(translateError(err))
    } finally {
      setAssigningCenterId(null)
    }
  }

  const staffOptions: Option<string>[] = unassignedStaff.map((u) => ({
    value: u.id,
    label: `${u.name} (${u.email})`
  }))

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-slate-900">{t('admin.centersTitle')}</h1>
          <span className="text-sm text-slate-500 mt-1">
            {t('admin.centersSubtitle')}
          </span>
        </div>
        <Button onClick={() => setModalTarget('create')}>{t('admin.addCenter')}</Button>
      </div>

      {banner && (
        <div className="mt-6">
          <Notice kind="ok">{banner}</Notice>
        </div>
      )}
      {error && (
        <div className="mt-6">
          <Notice kind="error">{error}</Notice>
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-500 py-8 text-center mt-6">{t('common.loading')}</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {centers.map((center) => {
            const isExpanded = expandedId === center.id
            const staffList = staffByCenter[center.id] ?? []

            return (
              <Card key={center.id} version="default" className="p-5">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-xl text-brand-600 shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">{center.centerName}</h2>
                      <span className="text-sm text-slate-500">{center.centerCityLocation}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button version="secondary" v_size="sm" className="flex items-center gap-1.5"
                      onClick={() => setModalTarget(center)}>
                      <svg className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      <span>{t('common.edit')}</span>
                    </Button>

                    <Button version="secondary" v_size="sm" className="text-brand-600 border-brand-200!"
                      onClick={() => openDeleteDialog(center)}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </Button>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 text-slate-600 text-sm">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{center.physicalAddress}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span dir="ltr">{center.phoneNumber || '—'}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{center.openingHours || '—'}</span>
                  </div>
                </div>

                <button type="button" onClick={() => setExpandedId(isExpanded ? null : center.id)}
                  className="w-full flex items-center justify-between bg-slate-100 hover:bg-slate-200 transition-colors px-4 py-3.5 rounded-xl mt-6">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <span className="font-semibold text-slate-800 text-sm">
                      {staffList.length}  {t('roles.CENTER_STAFF')}
                    </span>
                  </div>
                  <svg className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${isExpanded ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                  </svg>
                </button>

                {isExpanded && (
                  <div className="mt-4 px-2 flex flex-col gap-3">
                    {staffList.length === 0 ? (
                      <span className="text-xs text-slate-400">{t('admin.noStaff')}</span>
                    ) : (
                      staffList.map((staff) => (
                        <div key={staff.userId} className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="text-slate-800 text-sm font-medium">{staff.name}</span>
                            <span className="text-slate-400 text-xs">{staff.email}</span>
                          </div>
                          <Button version="secondary" v_size="sm" className="text-brand-600 border-brand-300!" busy={unassigningId === staff.userId} onClick={() => void handleUnassignStaff(center.id, staff)}>
                            {t('admin.removeStaff')}
                          </Button>
                        </div>
                      ))
                    )}
                    {unassignedStaff.length > 0 && (
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                        <div className="flex-1">
                          <Select options={staffOptions} value={selectedStaffInDropdown[center.id] || null} placeholder={t('admin.selectStaffPlaceholder')}
                            onChange={(userId) =>
                              setselectedStaffInDropdown((prev) => ({
                                ...prev,
                                [center.id]: userId,
                              }))
                            }
                          />
                        </div>
                        <Button version="primary" v_size="sm" disabled={!selectedStaffInDropdown[center.id]}
                          busy={assigningCenterId === center.id}
                          onClick={() => void handleAssignStaff(center.id)}>
                          {t('admin.assignStaff')}
                        </Button>
                      </div>
                    )
                    }
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}

      {modalTarget !== null && (
        <CenterFormModal
          center={modalTarget === 'create' ? null : modalTarget}
          onClose={() => setModalTarget(null)}
          onSaved={handleSaved}
        />
      )}
      <ConfirmDialog
        open={deleteTarget !== null}
        title={t('admin.deleteCenterConfirmTitle')}
        text={t('admin.deleteCenterConfirmText', { name: deleteTarget?.centerName ?? '' })}
        confirmLabel={t('common.delete')}
        busy={deleting}
        error={deleteError}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </>
  )
}