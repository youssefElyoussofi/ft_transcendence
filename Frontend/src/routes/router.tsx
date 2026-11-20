import { createBrowserRouter, Outlet } from 'react-router-dom'
import { RequireRole } from './guards'
import { ALL, DONOR, STAFF, ADMIN } from './roles'
import PublicLayout from '../shared_components/layouts/PublicLayout'
import AppLayout from '../shared_components/layouts/AppLayout'

import HomePage from '../pages/home/HomePage'
import PrivacyPolicyPage from '../pages/legal/PrivacyPolicyPage'
import NotFoundPage from '../pages/auth/NotFoundPage'
import SignInPage from '../pages/auth/SignInPage'
import SignUpPage from '../pages/auth/SignUpPage'
import TwoFactorPage from '../pages/auth/TwoFactorPage'
// import OAuthCallbackPage from '../pages/auth/OAuthCallbackPage'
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
import AddUser from '../dialog/dialog_forms/Add_user'
import AddCenter from '../dialog/dialog_forms/Add_center'
import EditCenter from '../dialog/dialog_forms/Edit_center'
import EditUser from '../dialog/dialog_forms/Edit_user'

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/legal/privacy', element: <PrivacyPolicyPage /> },
      { path: '*', element: <NotFoundPage /> },
      { path: '/auth/login', element: <SignInPage /> },
      { path: '/auth/register', element: <SignUpPage /> },
      { path: '/auth/2fa', element: <TwoFactorPage /> }
    ]
  },

//   { path: '/auth/oauth/callback', element: <OAuthCallbackPage /> },

  {
    // element: <RequireRole roles={ALL}><AppLayout /></RequireRole>,
     element: <AppLayout />,
    children: [
      { path: '/donor/dashboard', element: <DashboardPage /> },
      { path: '/donor/centers', element: <CentersPage /> },
      // { path: '/donor/centers/:centerId/book', element: <RequireRole roles={DONOR}><BookingPage /></RequireRole> },
      { path: '/donor/centers/book', element: <BookingPage /> },
      { path: '/donor/appointments', element: <AppointmentsPage /> },
      { path: '/donor/badges', element: <BadgesPage /> },
      { path: '/donor/profile', element: <ProfilePage /> },

      {
        // element: <RequireRole roles={STAFF}><Outlet /></RequireRole>,
        element: <Outlet />,
        children: [
          { path: '/staff/board', element: <BoardPage /> },
          { path: '/staff/slots', element: <SlotsPage /> },
          { path: '/staff/stock', element: <StockPage /> },
          { path: '/analytics', element: <AnalyticsPage /> }
        ]
      },
      {
        // element: <RequireRole roles={ADMIN}><Outlet /></RequireRole>,
        element: <Outlet />,
        children: [
          { path: '/admin/users', element: <UsersPage /> },
          { path: '/admin/centers', element: <CentersAdminPage /> }
        ]
      },
      {
        element : <Outlet/>,
        children: [
          {path: 'addUser', element: <AddUser/>},
          {path: 'addCenter', element: <AddCenter/>},
          {path: 'editUser', element: <EditUser/>},
          {path: 'editCenter', element: <EditCenter/>}

        ]
      }
    ]
  }
])