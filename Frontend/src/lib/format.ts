import { currentLocale } from '../i18n'

/* The backend sends ISO instants (UTC). Show them in Morocco's time zone, in the current language. */
const TZ = 'Africa/Casablanca'
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(currentLocale().intl, { timeZone: TZ, ...o })

export const formatDate = (iso: string) => fmt({ day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso))
export const formatTime = (iso: string) => fmt({ hour: '2-digit', minute: '2-digit' }).format(new Date(iso))
export const formatDateTime = (iso: string) => `${formatDate(iso)}, ${formatTime(iso)}`
export const formatNumber = (n: number) => new Intl.NumberFormat(currentLocale().intl).format(n)

/** "THU", "15", "Oct" for the day picker of the booking page. */
export const dayParts = (iso: string) => ({
  weekday: fmt({ weekday: 'short' }).format(new Date(iso)),
  day: fmt({ day: 'numeric' }).format(new Date(iso)),
  month: fmt({ month: 'short' }).format(new Date(iso))
})

/** The calendar day of an instant in Morocco, as "2026-11-16": groups slots by day. */
export const dayKey = (iso: string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso))

/** Today, or today + n days, as "2026-11-16" for a date input. */
export const isoDay = (plusDays = 0) => {
  const d = new Date(); d.setDate(d.getDate() + plusDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/* The API takes instants for from/to. Turn a day from a date input ("2026-11-16") into the start or the end of that day. */
export const dayStart = (date: string) => new Date(`${date}T00:00:00`).toISOString()
export const dayEnd = (date: string) => new Date(`${date}T23:59:59`).toISOString()

/** A day and a time from two inputs ("2026-11-16", "09:00") as an instant. */
export const at = (date: string, time: string) => new Date(`${date}T${time}:00`).toISOString()

/** Whole days until an instant; 0 once it has passed. */
export const daysUntil = (iso: string | null) =>
  iso ? Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000)) : 0
