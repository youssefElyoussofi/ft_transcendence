import type * as T from '../types'

/* The fake database: the same shapes the backend returns, seeded once, kept in the browser.
   Pages never import this file; they call `api` (src/api/index.ts). */

/* Morocco time. Its offset is NOT hard-coded (it was UTC+1, it is UTC+0 since 2026): it comes from the
   browser's time-zone data for Africa/Casablanca, the same data the pages use to show times (lib/format.ts). */
const MOROCCO = 'Africa/Casablanca'
/** Morocco's offset from UTC, in minutes, at an instant. */
export function moroccoOffsetMinutes(at: Date): number {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: MOROCCO, timeZoneName: 'longOffset' })
    .formatToParts(at).find(p => p.type === 'timeZoneName')?.value ?? 'GMT'
  const m = /([+-])(\d{2}):?(\d{2})?/.exec(name)       // "GMT+01:00", or just "GMT" for +00:00
  return m ? (m[1] === '-' ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] ?? 0)) : 0
}
/** A wall-clock day and time in Morocco ("2026-12-23", 9, 0) as an instant. hour 24 = midnight of the next day. */
export function moroccoInstant(day: string, hour: number, min = 0): string {
  const [y, mo, d] = day.split('-').map(Number)
  const asUtc = Date.UTC(y, mo - 1, d, hour, min)
  return new Date(asUtc - moroccoOffsetMinutes(new Date(asUtc)) * 6e4).toISOString()
}
/** Today + n days, in Morocco, as "2026-12-23". */
export const moroccoDay = (daysFromNow = 0) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: MOROCCO, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(Date.now() + daysFromNow * 864e5))

/* seed times: "in n days at hour:min, Morocco time" */
const iso = (daysFromNow: number, hour = 9, min = 0) => moroccoInstant(moroccoDay(daysFromNow), hour, min)

export type DbUser = T.User & { password: string; centerId: string | null }

export interface Db {
  users: DbUser[]
  centers: T.Center[]
  stock: T.BloodStock[]
  slots: T.Slot[]
  appointments: T.Appointment[]
  badges: T.Badge[]
  userBadges: { userId: string; badgeId: string; unlockedAt: string }[]
  notifications: (T.Notification & { userId: string })[]
  staffSince: Record<string, string>          // userId → assignedAt
}

const BT: T.BloodType[] = ['A_POS', 'A_NEG', 'B_POS', 'B_NEG', 'AB_POS', 'AB_NEG', 'O_POS', 'O_NEG']

export function seed(): Db {
  const centers: T.Center[] = [
    { id: 'c-rabat', centerName: 'Centre Régional de Transfusion Sanguine de Rabat', centerCityLocation: 'Rabat',
      physicalAddress: 'Avenue Ibn Sina, Agdal, Rabat', phoneNumber: '+212537771717', openingHours: 'Mon–Sat 08:00–16:00' },
    { id: 'c-casa', centerName: 'Centre Régional de Transfusion de Casablanca', centerCityLocation: 'Casablanca',
      physicalAddress: 'Rue Abou Bakr Razi, Maârif, Casablanca', phoneNumber: '+212522300303', openingHours: 'Mon–Sat 08:00–18:00' },
    { id: 'c-fes', centerName: 'Centre de Transfusion Sanguine de Fès', centerCityLocation: 'Fès',
      physicalAddress: 'Avenue Allal El Fassi, Fès', phoneNumber: '+212535620000', openingHours: 'Mon–Fri 08:30–15:30' },
    { id: 'c-sale', centerName: 'Antenne de Transfusion de Salé', centerCityLocation: 'Salé',
      physicalAddress: 'Boulevard Mohammed V, Salé', phoneNumber: null, openingHours: 'Mon–Fri 09:00–14:00' }
  ]
  const base = { phoneNumber: '+212600000000', hasPassword: true, preferredLocale: 'en' as const,
                 createdAt: iso(-200), password: 'RedDrop123!' }
  const users: DbUser[] = [
    { ...base, id: 'u-donor', email: 'donor@reddrop.ma', name: 'Fatima Zahra Idrissi', bloodType: 'O_POS',
      dateOfBirth: '1996-04-12', city: 'Rabat', role: 'DONOR_USER', twoFactorEnabled: false,
      lastDonationDate: iso(-120), donationsCount: 2, nextEligibleDate: iso(-30), eligibleNow: true, centerId: null },
    { ...base, id: 'u-cooldown', email: 'cooldown@reddrop.ma', name: 'Youssef Benali', bloodType: 'A_NEG',
      dateOfBirth: '1990-09-02', city: 'Salé', role: 'DONOR_USER', twoFactorEnabled: false,
      lastDonationDate: iso(-20), donationsCount: 5, nextEligibleDate: iso(70), eligibleNow: false, centerId: null },
    { ...base, id: 'u-staff', email: 'staff.rabat@reddrop.ma', name: 'Nadia Berrada', bloodType: 'B_POS',
      dateOfBirth: '1988-01-20', city: 'Rabat', role: 'CENTER_STAFF', twoFactorEnabled: true,
      lastDonationDate: null, donationsCount: 0, nextEligibleDate: null, eligibleNow: true, centerId: 'c-rabat' },
    { ...base, id: 'u-staff-new', email: 'staff.new@reddrop.ma', name: 'Omar Tazi', bloodType: null,
      dateOfBirth: '1993-06-30', city: 'Casablanca', role: 'CENTER_STAFF', twoFactorEnabled: false,   // must turn 2FA on first
      lastDonationDate: null, donationsCount: 0, nextEligibleDate: null, eligibleNow: true, centerId: 'c-casa' },
    { ...base, id: 'u-admin', email: 'admin@reddrop.ma', name: 'Amina El Fassi', bloodType: 'AB_POS',
      dateOfBirth: '1985-11-05', city: 'Rabat', role: 'SYSTEM_ADMIN', twoFactorEnabled: true,
      lastDonationDate: null, donationsCount: 0, nextEligibleDate: null, eligibleNow: true, centerId: null },
    /* donors with appointments on the staff board (Rabat) */
    ...([
      ['u-salma', 'salma@reddrop.ma', 'Salma Bennani', 'B_POS', '+212611223344', 1],   // donated today
      ['u-karim', 'karim@reddrop.ma', 'Karim Alaoui', 'O_NEG', null, 0],                // no phone: the board shows the e-mail
      ['u-hiba', 'hiba@reddrop.ma', 'Hiba Chraibi', 'AB_NEG', '+212622334455', 0],
      ['u-mehdi', 'mehdi@reddrop.ma', 'Mehdi Tazi', 'A_POS', '+212633445566', 0],       // first donation → "First Drop" badge
      ['u-imane', 'imane@reddrop.ma', 'Imane El Fassi', null, '+212644556677', 0],      // blood type not given yet
      ['u-rachid', 'rachid@reddrop.ma', 'Rachid Amrani', 'O_POS', '+212655667788', 0]
    ] as const).map(([id, email, name, bloodType, phoneNumber, donations]): DbUser => ({
      ...base, id, email, name, bloodType, phoneNumber, dateOfBirth: '1995-03-15', city: 'Rabat', role: 'DONOR_USER',
      twoFactorEnabled: false, centerId: null, donationsCount: donations,
      lastDonationDate: donations ? iso(0, 9, 40) : null, nextEligibleDate: donations ? iso(90) : null, eligibleNow: !donations }))
  ]
  const stock = centers.flatMap(c => BT.map((b, i) => ({
    id: `${c.id}-${b}`, centerId: c.id, bloodType: b, quantity: [31, 12, 20, 6, 9, 2, 40, 8][i], lastUpdated: iso(-1) })))
  const slots: T.Slot[] = centers.flatMap(c =>
    [0, 1, 2, 3, 4, 5].flatMap(day => [9, 10, 11, 14, 15].map(hour => {
      const booked = (day + hour) % 4
      return { id: `${c.id}-d${day}-h${hour}`, centerId: c.id, centerName: c.centerName,
               startsAt: iso(day, hour), endsAt: iso(day, hour, 30), capacity: 3,
               bookedCount: booked, remainingSeats: 3 - booked, full: booked === 3 }
    })))
  const badges: T.Badge[] = ([
    ['b1', 'First Drop', 1, 'firstdrop'], ['b2', 'Regular Donor', 3, 'regulardonor'],
    ['b3', 'Life Hero', 5, 'lifehero'], ['b4', 'RedDrop Champion', 10, 'reddropchampion']
  ] as const).map(([id, name, n, file]) => ({
    id, badgeDisplayName: name, badgeImageKey: `/assets/badges/${file}.svg`,
    donationsRequiredToUnlockBadge: n, unlocked: false, unlockedAt: null }))

  /* a little history, so the staff board, the overdue list and the charts have something to show */
  const rabat = centers[0]
  const appt = (id: string, u: DbUser, day: number, hour: number, status: T.AppointmentStatus): T.Appointment => ({
    id, userId: u.id, donorName: u.name, donorEmail: u.email, donorBloodType: u.bloodType, donorPhoneNumber: u.phoneNumber,
    centerId: rabat.id, centerName: rabat.centerName, centerCity: rabat.centerCityLocation, centerAddress: rabat.physicalAddress,
    slotId: `${rabat.id}-past-${id}`, scheduledDateAndTime: iso(day, hour), slotEndsAt: iso(day, hour, 30),
    currentDonationStatus: status,
    validatedByName: status === 'COMPLETED_AND_VALIDATED' ? 'Nadia Berrada' : null,
    validatedAt: status === 'COMPLETED_AND_VALIDATED' ? iso(day, hour, 40) : null, createdAt: iso(day - 3) })
  const [donor, cooldown] = users
  const appointments = [
    appt('a1', donor, -210, 9, 'COMPLETED_AND_VALIDATED'), appt('a2', donor, -120, 10, 'COMPLETED_AND_VALIDATED'),
    appt('a3', cooldown, -20, 9, 'COMPLETED_AND_VALIDATED'), appt('a4', cooldown, -60, 11, 'CANCELLED_BY_DONOR'),
    appt('a5', cooldown, -150, 9, 'DONOR_DID_NOT_SHOW_UP'), appt('a6', cooldown, -2, 10, 'PENDING_WAITING_FOR_DONOR'),
    /* the staff board (Rabat): today has one of each status; one more overdue from yesterday; one tomorrow */
    appt('b1', users.find(u => u.id === 'u-salma')!, 0, 9, 'COMPLETED_AND_VALIDATED'),
    appt('b2', users.find(u => u.id === 'u-karim')!, 0, 10, 'DONOR_DID_NOT_SHOW_UP'),
    appt('b3', users.find(u => u.id === 'u-hiba')!, 0, 11, 'CANCELLED_BY_DONOR'),
    appt('b4', users.find(u => u.id === 'u-mehdi')!, 0, 14, 'PENDING_WAITING_FOR_DONOR'),
    appt('b5', users.find(u => u.id === 'u-imane')!, 0, 15, 'PENDING_WAITING_FOR_DONOR'),
    appt('b6', users.find(u => u.id === 'u-rachid')!, -1, 15, 'PENDING_WAITING_FOR_DONOR'),
    appt('b7', users.find(u => u.id === 'u-karim')!, 1, 9, 'PENDING_WAITING_FOR_DONOR')
  ]
  return {
    users, centers, stock, slots, badges, appointments,
    userBadges: [{ userId: 'u-donor', badgeId: 'b1', unlockedAt: iso(-210) },
                 ...['b1', 'b2', 'b3'].map(b => ({ userId: 'u-cooldown', badgeId: b, unlockedAt: iso(-20) }))],
    notifications: [{ id: 'n1', userId: 'u-donor', category: 'COOLDOWN_ENDED', read: false, sentAt: iso(-30),
                      message: 'You can give blood again. Book a slot when it suits you.' }],
    staffSince: { 'u-staff': iso(-200), 'u-staff-new': iso(-10) }
  }
}

/* Kept in localStorage so a page reload doesn't lose a booking. resetDb() starts again from the seed. */
const KEY = 'reddrop-mock-db-v2'   // v2: Rabat appointments for the staff board
function load(): Db {
  try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s) as Db } catch { /* fresh */ }
  return seed()
}
export let db: Db = load()
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* private mode */ } }
export const resetDb = () => { db = seed(); save() }
