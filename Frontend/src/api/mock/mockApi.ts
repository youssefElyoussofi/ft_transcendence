import { db, save, moroccoInstant, type DbUser } from './db'
import { ApiError } from '../errors'
import type * as T from '../types'

/* The fake API: the same functions as httpApi, answered from the fake database.
   Real requests take time and can fail, so these do too: that is how loading and error states get built. */

const delay = (ms = 300) => new Promise(r => setTimeout(r, ms))
async function respond<R>(fn: () => R): Promise<R> {
  await delay()
  return structuredClone(fn())            // a copy: pages must not change the "database" by accident
}
const fail = (status: number, code: string, message: string, details: string[] | null = null): never => {
  throw new ApiError(status, code, message, details)
}
const uid = () => crypto.randomUUID()
const now = () => new Date().toISOString()
const plain = (s: string) => s.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

/* Morocco day and hour of an instant, and small day helpers (used by slot create / generate, like our backend) */
const morocco = (iso: string) => {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(iso)).reduce<Record<string, string>>((o, x) => ({ ...o, [x.type]: x.value }), {})
  return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) }
}
const addDays = (day: string, n: number) => new Date(Date.parse(`${day}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10)
const isWeekend = (day: string) => [0, 6].includes(new Date(`${day}T12:00:00Z`).getUTCDay())
const capacityValid = (n: number) => { if (!Number.isInteger(n) || n < 1 || n > 100) fail(400, 'VALIDATION_FAILED', 'Request body failed validation', ['capacity: must be between 1 and 100']) }

/* ---------- the fake session (the real one is an HttpOnly cookie) ---------- */
const SESSION = 'reddrop-mock-user'
let currentUserId: string | null = null
try { currentUserId = sessionStorage.getItem(SESSION) } catch { /* no storage */ }
function setCurrent(id: string | null) {
  currentUserId = id
  try {
    if (id) sessionStorage.setItem(SESSION, id)
    else sessionStorage.removeItem(SESSION)
  } catch { /* no storage */ }
}
const PENDING_2FA = new Map<string, string>()   // challengeToken → userId
/** The fake authenticator always shows this code. */
export const DEMO_CODE = '123456'

/* ---------- who may do what, like the backend ---------- */
const isStaffRole = (u: DbUser) => u.role !== 'DONOR_USER'
function me(): DbUser {
  return db.users.find(u => u.id === currentUserId) ?? fail(401, 'UNAUTHENTICATED', 'Please sign in to continue')
}
/** Signed in, and (staff, admin) with 2FA on: every endpoint except auth. */
function active(): DbUser {
  const u = me()
  if (isStaffRole(u) && !u.twoFactorEnabled) fail(403, 'TWO_FACTOR_ENROLLMENT_REQUIRED', 'Turn on two-step verification to continue')
  return u
}
function role(...allowed: T.SystemRole[]): DbUser {
  const u = active()
  if (!allowed.includes(u.role)) fail(403, 'ACCESS_DENIED', 'You are not allowed to do this')
  return u
}
/** Staff of that centre, or an admin. */
function staffOf(centerId: string): DbUser {
  const u = role('CENTER_STAFF', 'SYSTEM_ADMIN')
  if (u.role === 'CENTER_STAFF') {
    if (!u.centerId) fail(403, 'NOT_ASSIGNED_TO_CENTER', 'You are not assigned to any center')
    if (u.centerId !== centerId) fail(403, 'WRONG_CENTER', 'You may only work with your own center')
  }
  return u
}

/* ---------- shapes that leave the "server" ---------- */
function publicUser(row: DbUser): T.User {
  const copy: Partial<DbUser> = { ...row }
  delete copy.password; delete copy.centerId
  const eligibleNow = !row.nextEligibleDate || row.nextEligibleDate <= now()
  return { ...(copy as T.User), eligibleNow }
}
const publicNotification = ({ id, message, category, read, sentAt }: (typeof db.notifications)[number]): T.Notification =>
  ({ id, message, category, read, sentAt })
const center = (id: string) => db.centers.find(c => c.id === id) ?? fail(404, 'NOT_FOUND', 'Center not found')
const user = (id: string) => db.users.find(u => u.id === id) ?? fail(404, 'NOT_FOUND', 'User not found')

function searchResult(c: T.Center): T.CenterSearchResult {
  const open = db.slots.filter(s => s.centerId === c.id && !s.full && s.startsAt > now())
                      .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
  return { center: c, nextAvailableSlot: open[0] ?? null, availableSlotCount: open.length,
           stock: db.stock.filter(s => s.centerId === c.id) }
}
function staffRow(u: DbUser): T.CenterStaff {
  const c = center(u.centerId!)
  return { userId: u.id, name: u.name, email: u.email, centerId: c.id, centerName: c.centerName,
           assignedAt: db.staffSince[u.id] ?? u.createdAt }
}
function notify(userId: string, category: T.NotificationCategory, message: string) {
  db.notifications.unshift({ id: uid(), userId, category, message, read: false, sentAt: now() })
}
const when = (iso: string) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Casablanca', dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso))

/* Same rules and codes as the backend's EligibilityRuleEngine */
function eligibility(u: T.User, q: T.Questionnaire): T.EligibilityResult {
  const failed: string[] = []
  const born = new Date(u.dateOfBirth), today = new Date()
  let age = today.getFullYear() - born.getFullYear()
  if (today < new Date(today.getFullYear(), born.getMonth(), born.getDate())) age--
  if (age < 18 || age > 65) failed.push('AGE_OUT_OF_RANGE')
  if ((q.weightKg ?? 0) < 50) failed.push('WEIGHT_TOO_LOW')
  if (u.nextEligibleDate && u.nextEligibleDate > now()) failed.push('WITHIN_COOLDOWN')
  if (q.recentTattooOrPiercing) failed.push('RECENT_TATTOO_OR_PIERCING')
  if (q.currentIllnessOrFever) failed.push('CURRENT_ILLNESS_OR_FEVER')
  if (q.pregnantOrRecentChildbirth) failed.push('PREGNANCY_OR_RECENT_CHILDBIRTH')
  if (q.takingDisqualifyingMedication) failed.push('DISQUALIFYING_MEDICATION')
  if (q.surgeryInLastSixMonths) failed.push('RECENT_SURGERY')
  return { eligible: failed.length === 0, failedRuleCodes: failed }
}
function slotOf(c: T.Center, startsAt: string, endsAt: string, capacity: number): T.Slot {
  return { id: uid(), centerId: c.id, centerName: c.centerName, startsAt, endsAt, capacity,
           bookedCount: 0, remainingSeats: capacity, full: false }
}
function freeSeat(slotId: string) {
  const s = db.slots.find(x => x.id === slotId)
  if (s) { s.bookedCount--; s.remainingSeats++; s.full = false }
}
function applyUser(u: DbUser, b: T.AdminUserRequest) {
  if (db.users.some(x => x.id !== u.id && x.email.toLowerCase() === b.email.toLowerCase()))
    fail(409, 'EMAIL_ALREADY_USED', 'That e-mail is already registered')
  if (b.role === 'CENTER_STAFF' && !b.centerId) fail(400, 'CENTER_REQUIRED_FOR_STAFF', 'Choose the center this staff member works at')
  if (u.role === 'SYSTEM_ADMIN' && b.role !== 'SYSTEM_ADMIN' && db.users.filter(x => x.role === 'SYSTEM_ADMIN').length === 1)
    fail(409, 'LAST_ADMIN', 'The last administrator cannot be removed or demoted')
  Object.assign(u, { email: b.email, name: b.name, dateOfBirth: b.dateOfBirth, city: b.city, bloodType: b.bloodType,
                     phoneNumber: b.phoneNumber, preferredLocale: b.preferredLocale, role: b.role })
  if (b.password) u.password = b.password
  const centerId = b.role === 'CENTER_STAFF' ? center(b.centerId!).id : null
  if (centerId && centerId !== u.centerId) db.staffSince[u.id] = now()
  u.centerId = centerId
}

export const mockApi = {
  auth: {
    me: () => respond(() => (currentUserId ? publicUser(me()) : null)),
    login: ({ email, password }: T.LoginRequest) => respond<T.LoginResponse>(() => {
      const u = db.users.find(x => x.email.toLowerCase() === email.trim().toLowerCase())
      if (!u || u.password !== password) return fail(401, 'INVALID_CREDENTIALS', 'E-mail or password is wrong')
      if (u.twoFactorEnabled) {
        const token = uid(); PENDING_2FA.set(token, u.id)
        return { twoFactorRequired: true, challengeToken: token, user: null }
      }
      setCurrent(u.id)
      return { twoFactorRequired: false, challengeToken: null, user: publicUser(u) }
    }),
    verify2fa: (challengeToken: string, code: string) => respond<T.LoginResponse>(() => {
      const id = PENDING_2FA.get(challengeToken) ?? fail(401, 'TWO_FACTOR_CHALLENGE_EXPIRED', 'That sign-in attempt expired')
      if (code.trim() !== DEMO_CODE) fail(401, 'TWO_FACTOR_INVALID_CODE', 'That code is not valid')
      PENDING_2FA.delete(challengeToken); setCurrent(id)
      return { twoFactorRequired: false, challengeToken: null, user: publicUser(me()) }
    }),
    register: (b: T.RegisterRequest) => respond<T.LoginResponse>(() => {
      if (db.users.some(u => u.email.toLowerCase() === b.email.toLowerCase()))
        fail(409, 'EMAIL_ALREADY_USED', 'That e-mail is already registered')
      const u: DbUser = { ...b, id: uid(), role: 'DONOR_USER', twoFactorEnabled: false, hasPassword: true,
                          lastDonationDate: null, donationsCount: 0, nextEligibleDate: null, eligibleNow: true,
                          createdAt: now(), centerId: null }
      db.users.push(u); save(); setCurrent(u.id)
      return { twoFactorRequired: false, challengeToken: null, user: publicUser(u) }
    }),
    /* Google / 42 sign-up only exists on the real backend */
    completeOAuth: (b: T.OAuthCompleteRequest) => respond<T.LoginResponse>(() =>
      fail(400, 'OAUTH_FAILED', `No Google or 42 sign-in on fake data (${b.name})`)),
    logout: () => respond(() => { setCurrent(null) }),
    setPassword: (currentPassword: string | null, newPassword: string) => respond(() => {
      const u = me()
      if (u.hasPassword && !currentPassword) fail(400, 'CURRENT_PASSWORD_REQUIRED', 'Enter your current password')
      if (u.hasPassword && u.password !== currentPassword) fail(401, 'INVALID_CREDENTIALS', 'E-mail or password is wrong')
      u.password = newPassword; u.hasPassword = true; save()
    }),
    setup2fa: () => respond<T.TwoFactorSetup>(() => {
      if (me().twoFactorEnabled) fail(409, 'TWO_FACTOR_ALREADY_ENABLED', 'Two-step verification is already on')
      return { secret: 'JBSWY3DPEHPK3PXP', qrDataUri: '', backupCodes: ['a1b2c3d4', 'e5f6g7h8', 'j9k1m2n3', 'p4q5r6s7'] }
    }),
    enable2fa: (code: string) => respond(() => {
      if (code.trim() !== DEMO_CODE) fail(400, 'TWO_FACTOR_INVALID_CODE', 'That code is not valid')
      me().twoFactorEnabled = true; save()
    }),
    disable2fa: (password: string, code: string) => respond(() => {
      const u = me()
      if (!u.twoFactorEnabled) fail(409, 'TWO_FACTOR_NOT_ENABLED', 'Two-step verification is not on')
      if (u.password !== password) fail(401, 'INVALID_CREDENTIALS', 'E-mail or password is wrong')
      if (code.trim() !== DEMO_CODE) fail(400, 'TWO_FACTOR_INVALID_CODE', 'That code is not valid')
      u.twoFactorEnabled = false; save()
    })
  },

  me: {
    update: (b: T.ProfileRequest) => respond(() => { const u = active(); Object.assign(u, b); save(); return publicUser(u) }),
    setLocale: (locale: T.Locale) => respond(() => { const u = me(); u.preferredLocale = locale; save(); return publicUser(u) })
  },

  centers: {
    list: () => respond(() => [...db.centers]),
    get: (id: string) => respond(() => searchResult(center(id))),
    cities: () => respond(() => [...new Set(db.centers.map(c => c.centerCityLocation))].sort()),
    search: (city: string) => respond<T.CenterSearchResult[]>(() =>
      db.centers.filter(c => plain(c.centerCityLocation).includes(plain(city))).map(searchResult)),
    mine: () => respond(() => { const u = role('CENTER_STAFF', 'SYSTEM_ADMIN'); return db.centers.find(c => c.id === u.centerId) ?? null }),
    create: (b: T.CenterRequest) => respond(() => {
      role('SYSTEM_ADMIN')
      const c: T.Center = { ...b, id: uid() }
      db.centers.push(c)
      db.stock.push(...(['A_POS', 'A_NEG', 'B_POS', 'B_NEG', 'AB_POS', 'AB_NEG', 'O_POS', 'O_NEG'] as T.BloodType[])
        .map(bt => ({ id: uid(), centerId: c.id, bloodType: bt, quantity: 0, lastUpdated: now() })))
      save(); return c
    }),
    update: (id: string, b: T.CenterRequest) => respond(() => {
      role('SYSTEM_ADMIN'); const c = center(id); Object.assign(c, b)
      db.slots.forEach(s => { if (s.centerId === id) s.centerName = c.centerName })
      save(); return c
    }),
    remove: (id: string) => respond(() => {
      role('SYSTEM_ADMIN'); center(id)
      if (db.users.some(u => u.centerId === id)) fail(409, 'CENTER_HAS_STAFF', 'Unassign the staff of this center before deleting it')
      if (db.appointments.some(a => a.centerId === id)) fail(409, 'CENTER_HAS_HISTORY', 'This center has appointment history')
      db.centers = db.centers.filter(c => c.id !== id); db.stock = db.stock.filter(s => s.centerId !== id)
      db.slots = db.slots.filter(s => s.centerId !== id); save()
    }),
    staff: (id: string) => respond(() => { staffOf(id); return db.users.filter(u => u.centerId === id).map(staffRow) }),
    assign: (id: string, userId: string) => respond(() => {
      role('SYSTEM_ADMIN'); const c = center(id), u = user(userId)
      if (u.role === 'SYSTEM_ADMIN') fail(409, 'CANNOT_ASSIGN_ADMIN', 'An administrator already has access to every center')
      u.role = 'CENTER_STAFF'; u.centerId = c.id; db.staffSince[u.id] = now()
      notify(u.id, 'STAFF_ASSIGNED', `You are now part of the staff of ${c.centerName}.`)
      save(); return staffRow(u)
    }),
    unassign: (userId: string) => respond(() => {
      role('SYSTEM_ADMIN'); const u = user(userId)
      u.centerId = null; u.role = 'DONOR_USER'; delete db.staffSince[u.id]; save()
    }),
    stock: (id: string) => respond(() => { center(id); return db.stock.filter(s => s.centerId === id) }),
    setStock: (id: string, bloodType: T.BloodType, quantity: number) => respond(() => {
      staffOf(id)
      if (!Number.isInteger(quantity) || quantity < 0) fail(400, 'VALIDATION_FAILED', 'Request body failed validation', ['quantity: cannot be negative'])
      const row = db.stock.find(s => s.centerId === id && s.bloodType === bloodType) ?? fail(404, 'NOT_FOUND', 'Stock not found')
      row.quantity = quantity; row.lastUpdated = now(); save(); return row
    })
  },

  users: {
    list: (search?: string) => respond(() => {
      role('SYSTEM_ADMIN'); const q = plain(search ?? '')
      return db.users.filter(u => !q || [u.name, u.email, u.city].some(v => plain(v).includes(q))).map(publicUser)
    }),
    create: (b: T.AdminUserRequest) => respond(() => {
      role('SYSTEM_ADMIN')
      if (!b.password) fail(400, 'VALIDATION_FAILED', 'Request body failed validation', ['password: must not be blank'])
      const u: DbUser = { id: uid(), email: '', name: '', dateOfBirth: b.dateOfBirth, city: '', bloodType: null, phoneNumber: null,
                          preferredLocale: 'fr', role: 'DONOR_USER', twoFactorEnabled: false, hasPassword: true, lastDonationDate: null,
                          donationsCount: 0, nextEligibleDate: null, eligibleNow: true, createdAt: now(), password: '', centerId: null }
      applyUser(u, b); db.users.push(u); save(); return publicUser(u)
    }),
    update: (id: string, b: T.AdminUserRequest) => respond(() => {
      role('SYSTEM_ADMIN'); const u = user(id); applyUser(u, b); save(); return publicUser(u)
    }),
    remove: (id: string) => respond(() => {
      const admin = role('SYSTEM_ADMIN'); const u = user(id)
      if (u.id === admin.id) fail(409, 'CANNOT_DELETE_SELF', 'You cannot delete your own account')
      db.appointments.filter(a => a.userId === id && a.currentDonationStatus === 'PENDING_WAITING_FOR_DONOR').forEach(a => freeSeat(a.slotId))
      db.users = db.users.filter(x => x.id !== id); db.appointments = db.appointments.filter(a => a.userId !== id)
      db.notifications = db.notifications.filter(n => n.userId !== id); db.userBadges = db.userBadges.filter(b => b.userId !== id); save()
    })
  },

  slots: {
    bookable: (centerId: string) => respond(() => {
      active(); center(centerId)
      return db.slots.filter(s => s.centerId === centerId && !s.full && s.startsAt > now())
                     .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    }),
    manage: (centerId: string, from: string, to: string) => respond(() => {
      staffOf(centerId)                                          // from / to are instants: dayStart(day), dayEnd(day)
      return db.slots.filter(s => s.centerId === centerId && s.startsAt >= from && s.startsAt <= to)
                     .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    }),
    /* create (like our backend): ONE-HOUR slots from the start hour to the end hour, on the START's day, minutes dropped.
       Refuses when the first hour exists, skips the others. Answers the slots of that day between those hours (a list). */
    create: (centerId: string, b: T.CreateSlotRequest) => respond(() => {
      capacityValid(b.capacity)
      if (b.startsAt <= now()) fail(400, 'VALIDATION_FAILED', 'Request body failed validation', ['startsAt: must be a future date'])
      staffOf(centerId); const c = center(centerId)
      const start = morocco(b.startsAt), endHour = morocco(b.endsAt).hour, day = start.day
      const first = moroccoInstant(day, start.hour)
      if (first <= now()) fail(400, 'SLOT_IN_PAST', 'Cannot create slots in the past')
      if (endHour <= start.hour) fail(400, 'SLOT_END_BEFORE_START', 'The slot must end after it starts')
      if (addDays(morocco(now()).day, 29) < day) fail(400, 'DATE_RANGE_TOO_LONG', 'cannot create slots for date pass next 30 days')
      const exists = (iso: string) => db.slots.some(s => s.centerId === centerId && s.startsAt === iso)
      if (exists(first)) fail(409, 'SLOT_ALREADY_EXISTS', 'This center already has a slot starting at that time')
      for (let h = start.hour; h < endHour; h++) {
        const at = moroccoInstant(day, h)
        if (!exists(at)) db.slots.push(slotOf(c, at, moroccoInstant(day, h + 1), b.capacity))
      }
      save()
      const last = moroccoInstant(day, endHour - 1)
      return db.slots.filter(s => s.centerId === centerId && s.startsAt >= first && s.startsAt <= last)
                     .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    }),
    /* generate (like our backend): always one-hour slots (slotMinutes is ignored), at most 30 days and within today + 29.
       Skips weekends (if asked), past and existing hours. Answers EVERY slot of the range, old ones too. */
    generate: (centerId: string, b: T.GenerateSlotsRequest) => respond(() => {
      capacityValid(b.capacity)
      staffOf(centerId); const c = center(centerId)
      if (b.toDate < b.fromDate) fail(400, 'DATE_RANGE_INVALID', 'the end date is before the start date')
      if (addDays(b.fromDate, 29) < b.toDate) fail(400, 'DATE_RANGE_TOO_LONG', 'cannot generate slots for more than 30 days')
      if (addDays(morocco(now()).day, 29) < b.toDate) fail(400, 'DATE_RANGE_TOO_LONG', 'cannot generate slots that pass next 30 days')
      const startHour = Number(b.dailyStart.slice(0, 2)), endHour = Number(b.dailyEnd.slice(0, 2))
      if (endHour <= startHour) fail(400, 'SLOT_END_BEFORE_START', 'the daily end time must be after the start time')
      for (let day = b.fromDate; day <= b.toDate; day = addDays(day, 1)) {
        if (b.skipWeekends && isWeekend(day)) continue
        for (let h = startHour; h < endHour; h++) {
          const at = moroccoInstant(day, h)
          if (at < now() || db.slots.some(s => s.centerId === centerId && s.startsAt === at)) continue
          db.slots.push(slotOf(c, at, moroccoInstant(day, h + 1), b.capacity))
        }
      }
      save()
      const from = moroccoInstant(b.fromDate, 0), to = new Date(Date.parse(moroccoInstant(addDays(b.toDate, 1), 0)) - 6e4).toISOString()
      return db.slots.filter(s => s.centerId === centerId && s.startsAt >= from && s.startsAt <= to)
                     .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    }),
    remove: (slotId: string) => respond(() => {
      const s = db.slots.find(x => x.id === slotId) ?? fail(404, 'NOT_FOUND', 'Slot not found')
      staffOf(s.centerId)
      if (s.bookedCount > 0) fail(409, 'SLOT_HAS_BOOKINGS', 'Donors are booked into this slot, so it cannot be deleted')
      db.slots = db.slots.filter(x => x.id !== slotId); save()
    })
  },

  appointments: {
    check: (q: T.Questionnaire) => respond<T.EligibilityResult>(() => eligibility(active(), q)),
    book: (slotId: string, q: T.Questionnaire) => respond<T.Appointment>(() => {
      const u = role('DONOR_USER')
      const slot = db.slots.find(s => s.id === slotId) ?? fail(404, 'NOT_FOUND', 'Slot not found')
      if (slot.startsAt <= now()) fail(400, 'SLOT_IN_THE_PAST', 'That slot has already started')
      if (db.appointments.some(a => a.userId === u.id && a.currentDonationStatus === 'PENDING_WAITING_FOR_DONOR'))
        fail(409, 'ALREADY_HAS_PENDING_APPOINTMENT', 'You already have an appointment waiting')
      const verdict = eligibility(u, q)
      if (!verdict.eligible) fail(422, 'NOT_ELIGIBLE', 'You cannot donate right now', verdict.failedRuleCodes)
      if (slot.full) fail(409, 'SLOT_FULL', 'That time slot has just filled up')
      slot.bookedCount++; slot.remainingSeats--; slot.full = slot.remainingSeats === 0
      const c = center(slot.centerId)
      const a: T.Appointment = {
        id: uid(), userId: u.id, donorName: u.name, donorEmail: u.email, donorBloodType: u.bloodType,
        donorPhoneNumber: u.phoneNumber, centerId: c.id, centerName: c.centerName, centerCity: c.centerCityLocation,
        centerAddress: c.physicalAddress, slotId: slot.id, scheduledDateAndTime: slot.startsAt, slotEndsAt: slot.endsAt,
        currentDonationStatus: 'PENDING_WAITING_FOR_DONOR', validatedByName: null, validatedAt: null, createdAt: now() }
      db.appointments.push(a)
      notify(u.id, 'APPOINTMENT_BOOKED', `Your donation appointment at ${c.centerName} is confirmed for ${when(slot.startsAt)}.`)
      save(); return a
    }),
    mine: () => respond(() => { const u = active(); return db.appointments.filter(a => a.userId === u.id)
                                .sort((a, b) => b.scheduledDateAndTime.localeCompare(a.scheduledDateAndTime)) }),
    pending: () => respond(() => { const u = active(); return db.appointments.find(a => a.userId === u.id
                                    && a.currentDonationStatus === 'PENDING_WAITING_FOR_DONOR') ?? null }),
    cancel: (id: string) => respond(() => {
      const u = active()
      const a = db.appointments.find(x => x.id === id && x.userId === u.id) ?? fail(404, 'NOT_FOUND', 'Appointment not found')
      if (a.currentDonationStatus !== 'PENDING_WAITING_FOR_DONOR') fail(409, 'APPOINTMENT_NOT_PENDING', 'That appointment is no longer waiting')
      if (new Date(a.scheduledDateAndTime).getTime() - Date.now() < 2 * 36e5) fail(409, 'CANCELLATION_TOO_LATE', 'An appointment can only be cancelled up to 2 hours before it starts')
      a.currentDonationStatus = 'CANCELLED_BY_DONOR'; freeSeat(a.slotId)
      notify(u.id, 'APPOINTMENT_CANCELLED', `Your appointment at ${a.centerName} on ${when(a.scheduledDateAndTime)} was cancelled.`)
      save(); return a
    }),
    board: (centerId: string, from: string, to: string) => respond(() => {
      staffOf(centerId)                                          // from / to are instants
      return db.appointments.filter(a => a.centerId === centerId && a.scheduledDateAndTime >= from && a.scheduledDateAndTime <= to)
                            .sort((a, b) => a.scheduledDateAndTime.localeCompare(b.scheduledDateAndTime))
    }),
    overdue: (centerId: string) => respond(() => {
      staffOf(centerId)
      return db.appointments.filter(a => a.centerId === centerId && a.currentDonationStatus === 'PENDING_WAITING_FOR_DONOR' && a.slotEndsAt < now())
    }),
    noShow: (id: string) => respond(() => {
      const a = db.appointments.find(x => x.id === id) ?? fail(404, 'NOT_FOUND', 'Appointment not found')
      staffOf(a.centerId)
      if (a.currentDonationStatus !== 'PENDING_WAITING_FOR_DONOR') fail(409, 'APPOINTMENT_NOT_PENDING', 'That appointment is no longer waiting')
      if (a.slotEndsAt > now()) fail(409, 'APPOINTMENT_NOT_PAST_YET', 'This appointment has not happened yet')
      a.currentDonationStatus = 'DONOR_DID_NOT_SHOW_UP'
      notify(a.userId, 'APPOINTMENT_NO_SHOW', `You missed your appointment at ${a.centerName} on ${when(a.scheduledDateAndTime)}.`)
      save(); return a
    }),
    validate: (id: string) => respond<T.ValidateDonationResponse>(() => {
      const a = db.appointments.find(x => x.id === id) ?? fail(404, 'NOT_FOUND', 'Appointment not found')
      const staff = staffOf(a.centerId), donor = user(a.userId)
      if (a.currentDonationStatus === 'COMPLETED_AND_VALIDATED')
        return { appointment: a, donorDonationsCount: donor.donationsCount, donorNextEligibleDate: donor.nextEligibleDate, newlyUnlockedBadges: [], alreadyValidated: true }
      if (a.currentDonationStatus !== 'PENDING_WAITING_FOR_DONOR') fail(409, 'APPOINTMENT_NOT_PENDING', 'That appointment is no longer waiting')
      a.currentDonationStatus = 'COMPLETED_AND_VALIDATED'; a.validatedByName = staff.name; a.validatedAt = now()
      donor.lastDonationDate = now(); donor.donationsCount++
      donor.nextEligibleDate = new Date(Date.now() + 90 * 864e5).toISOString(); donor.eligibleNow = false
      const held = new Set(db.userBadges.filter(b => b.userId === donor.id).map(b => b.badgeId))
      const fresh = db.badges.filter(b => b.donationsRequiredToUnlockBadge <= donor.donationsCount && !held.has(b.id))
      fresh.forEach(b => {
        db.userBadges.push({ userId: donor.id, badgeId: b.id, unlockedAt: now() })
        notify(donor.id, 'BADGE_UNLOCKED', `You unlocked the "${b.badgeDisplayName}" badge. Thank you for saving lives!`)
      })
      notify(donor.id, 'DONATION_VALIDATED', `Thank you! Your donation at ${a.centerName} has been recorded.`)
      save()
      return { appointment: a, donorDonationsCount: donor.donationsCount, donorNextEligibleDate: donor.nextEligibleDate,
               newlyUnlockedBadges: fresh.map(b => ({ ...b, unlocked: true, unlockedAt: now() })), alreadyValidated: false }
    })
  },

  badges: {
    mine: () => respond<T.BadgeProgress>(() => {
      const u = active(), held = new Map(db.userBadges.filter(b => b.userId === u.id).map(b => [b.badgeId, b.unlockedAt]))
      const badges = db.badges.map(b => ({ ...b, unlocked: held.has(b.id), unlockedAt: held.get(b.id) ?? null }))
      const next = badges.find(b => b.donationsRequiredToUnlockBadge > u.donationsCount) ?? null
      const prev = [...badges].reverse().find(b => b.donationsRequiredToUnlockBadge <= u.donationsCount)?.donationsRequiredToUnlockBadge ?? 0
      const percent = next ? Math.round((u.donationsCount - prev) * 100 / (next.donationsRequiredToUnlockBadge - prev)) : 100
      return { donationsCount: u.donationsCount, badges, nextBadge: next,
               donationsToNext: next ? next.donationsRequiredToUnlockBadge - u.donationsCount : 0, progressPercent: percent }
    })
  },

  notifications: {
    list: () => respond(() => { const u = active(); return db.notifications.filter(n => n.userId === u.id).slice(0, 30).map(publicNotification) }),
    unread: () => respond(() => { const u = active(); return { count: db.notifications.filter(n => n.userId === u.id && !n.read).length } }),
    read: (id: string) => respond(() => {
      const u = active()
      const n = db.notifications.find(x => x.id === id && x.userId === u.id) ?? fail(404, 'NOT_FOUND', 'Notification not found')
      n.read = true; save(); return publicNotification(n)
    }),
    readAll: () => respond(() => {
      const u = active(); let updated = 0
      db.notifications.forEach(n => { if (n.userId === u.id && !n.read) { n.read = true; updated++ } })
      save(); return { updated }
    })
  },

  analytics: {
    dashboard: (p: { centerId?: string; from?: string; to?: string }) => respond<T.AnalyticsDashboard>(() => {
      const u = role('CENTER_STAFF', 'SYSTEM_ADMIN')
      const centerId = u.role === 'CENTER_STAFF' ? (u.centerId ?? fail(403, 'NOT_ASSIGNED_TO_CENTER', 'You are not assigned to any center')) : p.centerId
      const rows = db.appointments.filter(a => (!centerId || a.centerId === centerId)
        && (!p.from || a.scheduledDateAndTime >= p.from) && (!p.to || a.scheduledDateAndTime <= p.to))
      const done = rows.filter(a => a.currentDonationStatus === 'COMPLETED_AND_VALIDATED')
      const count = (s: T.AppointmentStatus) => rows.filter(a => a.currentDonationStatus === s).length
      const closed = done.length + count('DONOR_DID_NOT_SHOW_UP')
      const months = new Map<string, number>(); done.forEach(a => { const m = a.scheduledDateAndTime.slice(0, 7); months.set(m, (months.get(m) ?? 0) + 1) })
      const types = new Map<T.BloodType, number>(); done.forEach(a => { if (a.donorBloodType) types.set(a.donorBloodType, (types.get(a.donorBloodType) ?? 0) + 1) })
      return {
        summary: { totalDonations: done.length, totalDonors: new Set(done.map(a => a.userId)).size,
                   centers: centerId ? 1 : db.centers.length,
                   upcomingAppointments: rows.filter(a => a.currentDonationStatus === 'PENDING_WAITING_FOR_DONOR' && a.scheduledDateAndTime > now()).length,
                   noShowRatePercent: closed ? Math.round(count('DONOR_DID_NOT_SHOW_UP') * 1000 / closed) / 10 : 0 },
        donationsPerMonth: [...months].sort().map(([month, donations]) => ({ month, donations })),
        donationsByBloodType: [...types].map(([bloodType, donations]) => ({ bloodType, donations })),
        appointmentBreakdown: { booked: rows.length, completed: done.length, noShow: count('DONOR_DID_NOT_SHOW_UP'),
                                cancelled: count('CANCELLED_BY_DONOR'), stillPending: count('PENDING_WAITING_FOR_DONOR') },
        stockLevels: db.stock.filter(s => !centerId || s.centerId === centerId)
                             .map(s => ({ centerId: s.centerId, centerName: center(s.centerId).centerName, bloodType: s.bloodType, quantity: s.quantity }))
      }
    }),
    exportCsv: async (p: { centerId?: string; from?: string; to?: string }) => {
      await delay(); role('CENTER_STAFF', 'SYSTEM_ADMIN')
      const rows = db.appointments.filter(a => (!p.centerId || a.centerId === p.centerId)
        && (!p.from || a.scheduledDateAndTime >= p.from) && (!p.to || a.scheduledDateAndTime <= p.to))
      const cell = (v: string | null) => `"${(v ?? '').replace(/"/g, '""')}"`
      const csv = ['appointment_id,scheduled_at,status,validated_at,center,city,donor,email,blood_type',
        ...rows.map(a => [a.id, a.scheduledDateAndTime, a.currentDonationStatus, a.validatedAt, a.centerName, a.centerCity,
                          a.donorName, a.donorEmail, a.donorBloodType].map(cell).join(','))].join('\n')
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); link.download = 'reddrop-analytics.csv'; link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    }
  }
}
