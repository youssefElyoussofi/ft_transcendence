import { useEffect, useState } from 'react'
import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import Table from '../../shared_components/base/Table'
import UserFormModal from '../../dialog/dialog_forms/UserFormModal'
import type { Center, SystemRole, User } from '../../api/types'
import { useTranslation } from 'react-i18next'
import { api } from '../../api'
import { translateError } from '../../i18n/translateError'
import { formatDate } from '../../lib/format'
import Notice from '../../shared_components/base/Notice'
import ConfirmDialog from '../../dialog/dialog_msg/ConfirmDialog'
import { useAuth } from '../../auth/useAuth'

const ROLE_BADGE: Record<SystemRole, string> = {
  SYSTEM_ADMIN: 'bg-purple-100 text-purple-700',
  CENTER_STAFF: 'bg-amber-100 text-amber-800',
  DONOR_USER: 'bg-slate-100 text-slate-700',
}

export default function UsersPage() {
  const { t } = useTranslation()
  const [users, setUsers] = useState<User[]>([])
  const [centers, setCenters] = useState<Center[]>([])
  const [centerOf, setCenterOf] = useState<Record<string, string>>({})

  const [query, setQuery] = useState('')
  const [modalTarget, setModalTarget] = useState<'create' | User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [banner, setBanner] = useState<string | null>(null)

  const [deleteTarget, setDeleteTarget] = useState<User | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const { user: me } = useAuth()
  async function loadAll() {
    try {
      const [usersList, centersList] = await Promise.all([
        api.users.list(),
        api.centers.list()
      ])
      const staffGroups = await Promise.all(
        centersList.map((c) => api.centers.staff(c.id))
      )
      const dlist: Record<string, string> = {}
      for (const group of staffGroups) {
        for (const s of group) {
          dlist[s.userId] = s.centerId
        }
      }
      setUsers(usersList)
      setCenters(centersList)
      setCenterOf(dlist)
      setError(null)
    } catch (err) {
      setError(translateError(err))
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    void (async () => {
      await loadAll()
    })()
  }, [])

  function openDeleteDialog(target: User) {
    setDeleteError(null)
    setDeleteTarget(target)
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    try {
      setDeleting(true)
      setDeleteError(null)
      setBanner(null)
      await api.users.remove(deleteTarget.id)
      setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id))
      setBanner(t('admin.userDeleted'))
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
    setLoading(true)
    setError(null)
    void loadAll()
  }
  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return true
    }
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-slate-900">{t('admin.usersTitle')}</h1>
          <span className="text-sm text-slate-500 mt-1">
            {t('admin.usersSubtitle')}
          </span>
        </div>
        <Button onClick={() => setModalTarget('create')}>{t('admin.addUser')}</Button>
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
      <Card version="default" className="mt-8 p-4 w-full">
        <label htmlFor="user-search" className="text-sm text-slate-600 font-bold ms-1">
          {t('admin.searchUsers')}
        </label>
        <div className="flex items-center gap-3 w-full mt-2">
          <div className="relative flex-1">
            <div className="absolute ps-4 flex items-center pointer-events-none h-full">
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input id="user-search" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('admin.searchUsers')} className="ps-11 w-full pe-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-all" />
          </div>
          {query && (
            <Button version="secondary" v_size="md" onClick={() => setQuery('')}>
              {t('common.clear')}
            </Button>
          )}
        </div>
      </Card>

      <div className="mt-6">
        {loading ? (
          <p className="text-sm text-slate-500 py-8 text-center">{t('common.loading')}</p>
        ) : error && users.length === 0 ? null : 
        (
          <Table isEmpty={filtered.length === 0} empty={t('admin.noUsers')}
            headers={[ t('admin.colUser'), t('admin.colRole'), t('admin.colDonations'), t('admin.colRegistered'), t('admin.colActions')
            ]}>
            {filtered.map((user) => (
              <tr key={user.id} className="bg-white border-b border-slate-200">
                <td className="text-xs py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-full shrink-0">
                      <span className="font-bold text-slate-700 text-sm">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 text-sm">{user.name}</span>
                      <span className="text-slate-400 text-xs">{user.email}</span>
                    </div>
                  </div>
                </td>
                <td className="text-xs py-4 px-6">
                  <span className={`inline-block whitespace-nowrap px-2.5 py-1 rounded-full font-semibold ${ROLE_BADGE[user.role]}`}>
                    {t(`roles.${user.role}`)}
                  </span>
                </td>
                <td className="text-sm py-4 px-6 text-slate-700">{user.donationsCount}</td>
                <td className="text-sm py-4 px-6 text-slate-400">
                  {formatDate(user.createdAt)}
                </td>
                <td className="text-xs py-4 px-6">
                  <div className="flex gap-2">
                    <Button version="secondary" v_size="sm" onClick={() => setModalTarget(user)} className={`${user.id === me?.id ? "hidden" : ""}`}>
                      {t('common.edit')}
                    </Button>
                    <Button version="delete" v_size="sm" className={`${user.id === me?.id ? "hidden" : ""}`} onClick={() => openDeleteDialog(user)}>
                      {t('common.delete')}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </div>

      {modalTarget !== null && (
        <UserFormModal
          user={modalTarget === 'create' ? null : modalTarget}
          centers={centers}
          centerOf={centerOf}
          onClose={() => setModalTarget(null)}
          onSaved={handleSaved}
        />
      )}
      <ConfirmDialog
        open={deleteTarget !== null}
        title={t('admin.deleteUserConfirmTitle')}
        text={t('admin.deleteUserConfirmText', { name: deleteTarget?.name ?? '' })}
        confirmLabel={t('common.delete')}
        busy={deleting}
        error={deleteError}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </>
  )
}
