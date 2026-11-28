import {http, refreshSession} from './http'
import {ApiError} from './errors'
import type * as T from './types'


const d = async <R>(p: Promise<{data: R; status: number}>): Promise<R> => {
    const res = await p
    if(res.status === 204)
        return null as R
    return res.data
}

const none = async (p: Promise<unknown>): Promise<void> => {
    await p
}

const getMe = () => d<T.User | null>(http.get('/auth/me'))

export const httpApi = {
   
    auth: {
        me: async () => {
            let user = await getMe()
            if (!user && await refreshSession())
                user = await getMe()
            return user
        },
        login:     (b: T.LoginRequest) => d<T.LoginResponse>(http.post('/auth/login', b)),
        verify2fa: (challengeToken: string, code: string) =>
                    d<T.LoginResponse>(http.post('/auth/2fa/verify', { challengeToken, code })),
        register:  (b: T.RegisterRequest) => d<T.LoginResponse>(http.post('/auth/register', b)),
        completeOAuth: (b: T.OAuthCompleteRequest) => d<T.LoginResponse>(http.post('/auth/oauth/complete', b)),
        logout:    () => none(http.post('/auth/logout')),
        setPassword: (currentPassword: string | null, newPassword: string) =>
                    none(http.post('/auth/password', { currentPassword, newPassword })),
        setup2fa:  () => d<T.TwoFactorSetup>(http.post('/auth/2fa/setup')),
        enable2fa: (code: string) => none(http.post('/auth/2fa/enable', { code })),
        disable2fa:(password: string, code: string) => none(http.post('/auth/2fa/disable', { password, code }))
    },
    me: {
        update:    (b: T.ProfileRequest) => d<T.User>(http.put('/users/me', b)),
        setLocale: (locale: T.Locale) => d<T.User>(http.put('/users/me/locale', null, { params: { locale } }))
    },
    centers: {
        list:    () => d<T.Center[]>(http.get('/centers')),
        get:     (id: string) => d<T.CenterSearchResult>(http.get(`/centers/${id}`)),
        cities:  () => d<string[]>(http.get('/centers/cities')),
        search:  (city: string) => d<T.CenterSearchResult[]>(http.get('/centers/search', { params: { city } })),
        mine:    () => d<T.Center | null>(http.get('/centers/my')),
        create:  (b: T.CenterRequest) => d<T.Center>(http.post('/centers', b)),
        update:  (id: string, b: T.CenterRequest) => d<T.Center>(http.put(`/centers/${id}`, b)),
        remove:  (id: string) => none(http.delete(`/centers/${id}`)),
        staff:   (id: string) => d<T.CenterStaff[]>(http.get(`/centers/${id}/staff`)),
        assign:  (id: string, userId: string) => d<T.CenterStaff>(http.post(`/centers/${id}/staff`, { userId })),
        unassign:(userId: string) => none(http.delete(`/centers/staff/${userId}`)),
        stock:   (id: string) => d<T.BloodStock[]>(http.get(`/centers/${id}/stock`)),
        setStock:(id: string, bloodType: T.BloodType, quantity: number) =>
               d<T.BloodStock>(http.put(`/centers/${id}/stock`, { bloodType, quantity }))
    },
    users: {
        list:   (search?: string) => d<T.User[]>(http.get('/users', { params: { search } })),
        create: (b: T.AdminUserRequest) => d<T.User>(http.post('/users', b)),
        update: (id: string, b: T.AdminUserRequest) => d<T.User>(http.put(`/users/${id}`, b)),
        remove: (id: string) => none(http.delete(`/users/${id}`))
    },
    slots: {
        // the backend also returns full slots and the one that started this hour: keep only what a donor can book
        bookable: (centerId: string) => d<T.Slot[]>(http.get(`/centers/${centerId}/slots`))
                .then(list => list.filter(s => !s.full && Date.parse(s.startsAt) > Date.now())),
        manage:   (centerId: string, from: string, to: string) =>
                d<T.Slot[]>(http.get(`/centers/${centerId}/slots/manage`, { params: { from, to } })),
        create:   (centerId: string, b: T.CreateSlotRequest) => d<T.Slot[]>(http.post(`/centers/${centerId}/slots`, b)),   // our backend answers a list
        generate: (centerId: string, b: T.GenerateSlotsRequest) =>
                d<T.Slot[]>(http.post(`/centers/${centerId}/slots/generate`, b)),
        remove:   (slotId: string) => none(http.delete(`/slots/${slotId}`))
    },
    appointments: {
        // the backend reads the questionnaire flat (not wrapped in { questionnaire }) here,
        // and answers "not eligible" with a 422 NOT_ELIGIBLE error: turn it back into a result
        check:   (questionnaire: T.Questionnaire) =>
               d<T.EligibilityResult>(http.post('/appointments/eligibility-check', questionnaire))
                 .catch((err: unknown): T.EligibilityResult => {
                     if (err instanceof ApiError && err.code === 'NOT_ELIGIBLE') return { eligible: false, failedRuleCodes: err.details ?? [] }
                     throw err
                 }),
        book:    (slotId: string, questionnaire: T.Questionnaire) =>
               d<T.Appointment>(http.post('/appointments', { slotId, questionnaire })),
        mine:    () => d<T.Appointment[]>(http.get('/appointments/mine')),
        pending: () => d<T.Appointment | null>(http.get('/appointments/mine/pending')),
        cancel:  (id: string) => d<T.Appointment>(http.post(`/appointments/${id}/cancel`)),
        board:   (centerId: string, from: string, to: string) =>
               d<T.Appointment[]>(http.get(`/appointments/center/${centerId}`, { params: { from, to } })),
        overdue: (centerId: string) => d<T.Appointment[]>(http.get(`/appointments/center/${centerId}/overdue`)),
        noShow:  (id: string) => d<T.Appointment>(http.post(`/appointments/${id}/no-show`)),
        validate:(id: string) => d<T.ValidateDonationResponse>(http.post(`/donations/appointments/${id}/validate`))
    },
    badges: {
        mine: () => d<T.BadgeProgress>(http.get('/badges/mine')) 
    },
    notifications: {
        list:    () => d<T.Notification[]>(http.get('/notifications')),
        unread:  () => d<{ count: number }>(http.get('/notifications/unread-count')),
        read:    (id: string) => d<T.Notification>(http.post(`/notifications/${id}/read`)),
        readAll: () => d<{ updated: number }>(http.post('/notifications/read-all'))
    },
    analytics: {
        dashboard: (p: { centerId?: string; from?: string; to?: string }) =>
                 d<T.AnalyticsDashboard>(http.get('/analytics/dashboard', { params: p })),
        exportCsv: async (p: { centerId?: string; from?: string; to?: string }) => {
            const { data } = await http.get('/analytics/export.csv', { params: p, responseType: 'blob' })
            const a = document.createElement('a')
            a.href = URL.createObjectURL(data); a.download = 'reddrop-analytics.csv'; a.click()
            setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    }
  }
}
