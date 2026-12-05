import i18n, { currentLocale } from '../i18n'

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

/** Today in Morocco, or today + n days, as "2026-11-16" for a date input (whatever the computer's time zone). */
export const isoDay = (plusDays = 0) => {
  const d = new Date(`${dayKey(new Date().toISOString())}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + plusDays)
  return d.toISOString().slice(0, 10)
}

/** Morocco's offset from UTC on that day, as "+00:00", read from the browser's time zone data. */
const offsetOn = (date: string) => {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'longOffset' })
    .formatToParts(new Date(`${date}T12:00:00Z`))
    .find(p => p.type === 'timeZoneName')!.value   // "GMT" or "GMT+01:00"
  return name === 'GMT' ? '+00:00' : name.slice(3)
}

/* The API takes instants for from/to. Turn a day from a date input ("2026-11-16") into the start or the end of that day in Morocco. */
export const dayStart = (date: string) => new Date(`${date}T00:00:00${offsetOn(date)}`).toISOString()
export const dayEnd = (date: string) => new Date(`${date}T23:59:59.999${offsetOn(date)}`).toISOString()

/** A badge's name in the current language, found by its key; the backend's English name for a badge with no translation. */
export const badgeName = (b: { badgeImageKey: string; badgeDisplayName: string }) =>
  i18n.t(`donor.badgeNames.${b.badgeImageKey}`, { defaultValue: b.badgeDisplayName })

/** Whole days until an instant; 0 once it has passed. */
export const daysUntil = (iso: string | null) =>
  iso ? Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000)) : 0
