import { createBrowserRouter, Outlet } from 'react-router-dom'
import { GuestOnly } from './guards'
// import { RequireRole } from './guards'
// import { ALL, DONOR, STAFF, ADMIN } from './roles'
import PublicLayout from '../shared_components/layouts/PublicLayout'
import AppLayout from '../shared_components/layouts/AppLayout'

import HomePage from '../pages/home/HomePage'
import PrivacyPolicyPage from '../pages/legal/PrivacyPolicyPage'
import NotFoundPage from '../pages/errors/NotFoundPage'
import SignInPage from '../pages/auth/SignInPage'
import SignUpPage from '../pages/auth/SignUpPage'
import TwoFactorPage from '../pages/auth/TwoFactorPage'
// import SignInErrorPage from '../pages/auth/Sign_in_error'
import DashboardPage from '../pages/donor/DashboardPage'
import CentersPage from '../pages/donor/CentersPage'
import BookingPage from '../pages/donor/BookingPage'
import AppointmentsPage from '../pages/donor/AppointmentsPage'
import BadgesPage from '../pages/donor/BadgesPage'
import ProfilePage from '../pages/donor/ProfilePage'
import BoardPage from '../pages/staff/BoardPage'
import SlotsPage from '../pages/staff/SlotsPage'
import StockPage from '../pages/staff/StockPage'
import AnalyticsPage from '../pages/staff/AnalyticsPage'
import UsersPage from '../pages/admin/UsersPage'
import CentersAdminPage from '../pages/admin/CentersAdminPage'
import OAuthCallbackPage from '../pages/auth/OAuthCallbackPage'

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/legal/privacy', element: <PrivacyPolicyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: (
      <GuestOnly>
        <Outlet />
      </GuestOnly>
    ),
    children: [
      { path: '/auth/login', element: <SignInPage /> },
      { path: '/auth/register', element: <SignUpPage /> },
      { path: '/auth/2fa', element: <TwoFactorPage /> },
    ],
  },
  // { path: '/auth/oauth/callback', element: <SignInErrorPage /> },
  {
    element: (
      // <RequireRole roles={ALL}>
        <AppLayout />
      // </RequireRole>
    ),
    children: [
      { path: '/donor/dashboard', element: <DashboardPage /> },
      { path: '/donor/centers', element: <CentersPage /> },
      {
        path: '/donor/centers/:centerId/book',
        element: (
          //<RequireRole roles={DONOR}>
            <Outlet />
          //</RequireRole>
        ),
      },
      { path: '/donor/appointments', element: <AppointmentsPage /> },
      { path: '/donor/badges', element: <BadgesPage /> },
      { path: '/donor/profile', element: <ProfilePage /> },
      { path: '/donor/booking', element: <BookingPage /> },

      {
        element: (
          //<RequireRole roles={STAFF}>
            <Outlet />
          //</RequireRole>
        ),
        children: [
          { path: '/staff/board', element: <BoardPage /> },
          { path: '/staff/slots', element: <SlotsPage /> },
          { path: '/staff/stock', element: <StockPage /> },
          { path: '/analytics', element: <AnalyticsPage /> },
        ],
      },
      {
        element: (
          // <RequireRole roles={ADMIN}>
            <Outlet />
          // </RequireRole>
        ),
        children: [
          { path: '/admin/users', element: <UsersPage /> },
          { path: '/admin/centers', element: <CentersAdminPage /> },
        ],
      },
      { path: '/auth/oauth/callback', element: <OAuthCallbackPage /> },
    ],
  },
])