export type Uuid = string
export type Instant = string   // "2026-11-16T09:30:00Z"
export type IsoDate = string   // "2026-11-16"

export type SystemRole = 'DONOR_USER' | 'CENTER_STAFF' | 'SYSTEM_ADMIN'
export type BloodType = 'A_POS' | 'A_NEG' | 'B_POS' | 'B_NEG' | 'AB_POS' | 'AB_NEG' | 'O_POS' | 'O_NEG'
export type Locale = 'en' | 'fr' | 'ar'
export type AppointmentStatus =
  | 'PENDING_WAITING_FOR_DONOR' | 'COMPLETED_AND_VALIDATED'
  | 'CANCELLED_BY_DONOR' | 'DONOR_DID_NOT_SHOW_UP'
export type NotificationCategory =
  | 'APPOINTMENT_BOOKED' | 'APPOINTMENT_CANCELLED' | 'APPOINTMENT_NO_SHOW'
  | 'DONATION_VALIDATED' | 'COOLDOWN_ENDED' | 'BADGE_UNLOCKED'
  | 'STAFF_ASSIGNED' | 'CENTER_UPDATED'

/* errors: every non-2xx body */
export interface ApiErrorBody {
  status: number; code: string; message: string; details: string[] | null
}

/* users & auth */
export interface User {
  id: Uuid; email: string; name: string
  bloodType: BloodType | null; dateOfBirth: IsoDate; city: string
  role: SystemRole; phoneNumber: string | null
  twoFactorEnabled: boolean; hasPassword: boolean; preferredLocale: Locale
  lastDonationDate: Instant | null; donationsCount: number
  nextEligibleDate: Instant | null; eligibleNow: boolean; createdAt: Instant
}
export interface LoginResponse {
  twoFactorRequired: boolean
  challengeToken: string | null   // set only when twoFactorRequired
  user: User | null               // set only when signed in
}
export interface TwoFactorSetup { secret: string; qrDataUri: string; backupCodes: string[] }

export interface LoginRequest { email: string; password: string }
export interface ProfileRequest {
  name: string; dateOfBirth: IsoDate; city: string
  bloodType: BloodType | null; phoneNumber: string | null; preferredLocale: Locale
}
export interface RegisterRequest extends ProfileRequest { email: string; password: string }
export interface OAuthCompleteRequest extends ProfileRequest { registrationToken: string }
export interface AdminUserRequest extends ProfileRequest {
  email: string; password?: string; role: SystemRole; centerId: Uuid | null
}

/* centres */
export interface Center {
  id: Uuid; centerName: string; centerCityLocation: string; physicalAddress: string
  phoneNumber: string | null; openingHours: string | null
}
export type CenterRequest = Omit<Center, 'id'>
export interface BloodStock { id: Uuid; centerId: Uuid; bloodType: BloodType; quantity: number; lastUpdated: Instant }
export interface CenterSearchResult {
  center: Center; nextAvailableSlot: Slot | null; availableSlotCount: number; stock: BloodStock[]
}
export interface CenterStaff {
  userId: Uuid; name: string; email: string; centerId: Uuid; centerName: string; assignedAt: Instant
}

/* slots */
export interface Slot {
  id: Uuid; centerId: Uuid; centerName: string; startsAt: Instant; endsAt: Instant
  capacity: number; bookedCount: number; remainingSeats: number; full: boolean
}
export interface CreateSlotRequest { startsAt: Instant; endsAt: Instant; capacity: number }
export interface GenerateSlotsRequest {
  fromDate: IsoDate; toDate: IsoDate; dailyStart: string; dailyEnd: string  // "09:00"
  slotMinutes: number; capacity: number; skipWeekends: boolean
}

/* appointments */
export interface Questionnaire {
  weightKg: number | null
  recentTattooOrPiercing: boolean; currentIllnessOrFever: boolean
  pregnantOrRecentChildbirth: boolean; takingDisqualifyingMedication: boolean
  surgeryInLastSixMonths: boolean
}
export interface EligibilityResult { eligible: boolean; failedRuleCodes: string[] }
export interface Appointment {
  id: Uuid; userId: Uuid; donorName: string; donorEmail: string
  donorBloodType: BloodType | null; donorPhoneNumber: string | null
  centerId: Uuid; centerName: string; centerCity: string; centerAddress: string
  slotId: Uuid; scheduledDateAndTime: Instant; slotEndsAt: Instant
  currentDonationStatus: AppointmentStatus
  validatedByName: string | null; validatedAt: Instant | null; createdAt: Instant
}

/* donations, badges, notifications */
export interface Badge {
  id: Uuid; badgeDisplayName: string; badgeImageWebLink: string
  donationsRequiredToUnlockBadge: number; unlocked: boolean; unlockedAt: Instant | null
}
export interface BadgeProgress {
  donationsCount: number; badges: Badge[]; nextBadge: Badge | null
  donationsToNext: number; progressPercent: number
}
export interface ValidateDonationResponse {
  appointment: Appointment; donorDonationsCount: number; donorNextEligibleDate: Instant | null
  newlyUnlockedBadges: Badge[]; alreadyValidated: boolean
}
export interface Notification {
  id: Uuid; message: string; category: NotificationCategory; read: boolean; sentAt: Instant
}

/* analytics */
export interface AnalyticsDashboard {
  summary: { totalDonations: number; totalDonors: number; centers: number
             upcomingAppointments: number; noShowRatePercent: number }
  donationsPerMonth: { month: string; donations: number }[]
  donationsByBloodType: { bloodType: BloodType; donations: number }[]
  appointmentBreakdown: { booked: number; completed: number; noShow: number
                          cancelled: number; stillPending: number }
  stockLevels: { centerId: Uuid; centerName: string; bloodType: BloodType; quantity: number }[]
}

/* labels for the UI: the API sends A_POS, people read A+ */
export const BLOOD_LABEL: Record<BloodType, string> = {
  A_POS: 'A+', A_NEG: 'A-', B_POS: 'B+', B_NEG: 'B-', AB_POS: 'AB+', AB_NEG: 'AB-', O_POS: 'O+', O_NEG: 'O-'
}