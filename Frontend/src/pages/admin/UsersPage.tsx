import { useState } from 'react'
import Card from '../../shared_components/base/Card'
import Button from '../../shared_components/base/Button'
import Table from '../../shared_components/base/Table'
import UserFormModal, { type UserFormValues } from '../../dialog/dialog_forms/UserFormModal'
import type { SystemRole } from '../../api/types'

interface MockUser extends UserFormValues {
  id: number
  donationsCount: number
  registeredAt: string
}

const INITIAL_USERS: MockUser[] = [
  {
    id: 1,
    email: 'admin@reddrop.ma',
    fullName: 'Amina El Fassi',
    dateOfBirth: '1990-05-12',
    city: 'Rabat',
    phone: '+212612345678',
    bloodType: 'O_POS',
    preferredLanguage: 'fr',
    role: 'SYSTEM_ADMIN',
    centerId: '',
    donationsCount: 0,
    registeredAt: 'Sep 11, 2026',
  },
  {
    id: 2,
    email: 'staff.rabat@reddrop.ma',
    fullName: 'Youssef Benali',
    dateOfBirth: '1994-08-20',
    city: 'Rabat',
    phone: '+212698765432',
    bloodType: 'A_POS',
    preferredLanguage: 'en',
    role: 'CENTER_STAFF',
    centerId: '1',
    donationsCount: 4,
    registeredAt: 'Oct 02, 2026',
  },
]

const ROLE_BADGE: Record<SystemRole, string> = {
  SYSTEM_ADMIN: 'bg-purple-100 text-purple-700',
  CENTER_STAFF: 'bg-amber-100 text-amber-800',
  DONOR_USER: 'bg-slate-100 text-slate-700',
}

export default function UsersPage() {
  const [users, setUsers] = useState<MockUser[]>(INITIAL_USERS)
  const [query, setQuery] = useState('')
  const [modalTarget, setModalTarget] = useState<'create' | MockUser | null>(null)

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      u.fullName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-slate-900">Users and roles</h1>
          <span className="text-sm text-slate-500 mt-1">
            Create accounts, change roles, assign staff to a center.
          </span>
        </div>
        <Button onClick={() => setModalTarget('create')}>Add a user</Button>
      </div>

      <Card version="default" className="mt-8 p-4 w-full">
        <label htmlFor="user-search" className="text-sm text-slate-600 font-bold ml-1">
          Search users
        </label>
        <div className="flex items-center gap-3 w-full mt-2">
          <div className="relative flex-1">
            <div className="absolute pl-4 flex items-center pointer-events-none h-full">
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input id="user-search" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, email or city" className="pl-11 w-full pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-all"/>
          </div>
          {query && (
            <Button version="secondary" v_size="md" onClick={() => setQuery('')}>
              Clear
            </Button>
          )}
        </div>
      </Card>

      <div className="mt-6">
        <Table headers={['FULL NAME', 'ROLE', 'DONATIONS', 'REGISTERED', 'ACTIONS']}>
          {filtered.map((user) => (
            <tr key={user.id} className="bg-white border-b border-slate-200">
              <td className="text-xs py-4 px-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-full shrink-0">
                    <span className="font-bold text-slate-700 text-sm">
                      {user.fullName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 text-sm">{user.fullName}</span>
                    <span className="text-slate-400 text-xs">{user.email}</span>
                  </div>
                </div>
              </td>
              <td className="text-xs py-4 px-6">
                <span className={`px-2.5 py-1 rounded-full font-semibold ${ROLE_BADGE[user.role]}`}>
                  {user.role}
                </span>
              </td>
              <td className="text-sm py-4 px-6 text-slate-700">{user.donationsCount}</td>
              <td className="text-sm py-4 px-6 text-slate-400">{user.registeredAt}</td>
              <td className="text-xs py-4 px-6">
                <div className="flex gap-2">
                  <Button version="secondary" v_size="sm" onClick={() => setModalTarget(user)}>
                    Edit
                  </Button>
                  <Button version="delete" v_size="sm" onClick={() => setUsers((prev) => prev.filter((u) => u.id !== user.id))}>
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </div>

      <UserFormModal isOpen={modalTarget !== null} initial={modalTarget === 'create' ? null : modalTarget} onClose={() => setModalTarget(null)} />
    </>
  )
}