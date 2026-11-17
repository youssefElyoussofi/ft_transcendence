import { Routes, Route } from "react-router-dom";

import SignIn from "../pages/auth/sign_in";
import SignUp from "../pages/auth/sign_up";
import TwoStepVer from "../pages/auth/Two_steps_sign_in";
import NotFound from "../pages/auth/sign_in_404";
import SignInError from "../pages/auth/sign_in_error"
import BoardPage from "../pages/staff/BoardPage";
import Slots from "../pages/staff/SlotsPage";
import StockPage from "../pages/staff/StockPage";
import Analytics from "../pages/staff/Analytics";
import Homepage from "../pages/home/home";
import PrivacyPolicy from "../pages/legal/PrivacyPolicy"
import Dashboard from "../pages/donor/dashboard";
import Centers from "../pages/donor/centersPage";
import Booking from "../pages/donor/bookingPage";
import Appointment from "../pages/donor/appointmentspage";
import Badge from "../pages/donor/Badges";
import MainLayout from "../shared_components/layouts/MainLayout";
import Profile from "../pages/donor/ProfilePage";
import CentersAdmin from "../pages/admin/centers";
import UsersBoard from "../pages/admin/users";
import CancelAppointmentDialog from "../dialog/dialog_msg/cancelAppointment";
import ConfirmDonation from "../dialog/dialog_msg/confirmDonation";
import EditUser from "../dialog/dialog_forms/Edit_user";
import AddCenter from "../dialog/dialog_forms/Add_center";
import EditCenter from "../dialog/dialog_forms/Edit_center";
import AddUser from "../dialog/dialog_forms/Add_user";

export default function AppRoutes()
{
    return (
        <Routes>
            <Route element={<MainLayout/>}>
                <Route path="/signup" element={<SignUp/>}></Route>
                <Route path="/signin" element={<SignIn/>}></Route>
                <Route path="/error404" element={<NotFound/>}></Route>
                <Route path="/signinError" element={<SignInError/>}></Route>
                <Route path="/2FA" element={<TwoStepVer/>}></Route>
                <Route path="/staffToday" element={<BoardPage/>}></Route>
                <Route path="/staffSlot" element={<Slots/>}></Route>
                <Route path="/stock" element={<StockPage/>}></Route>
                <Route path="/Analytics" element={<Analytics/>}></Route>
                <Route path="/home" element={<Homepage/>}></Route>
                <Route path="/PrivacyPolicy" element={<PrivacyPolicy/>}></Route>
                <Route path="/Dashboard" element={<Dashboard/>}></Route>
                <Route path="/centers" element={<Centers />}></Route>
                <Route path="/booking" element={<Booking/>}></Route>
                <Route path="/Appointments" element={<Appointment/>}></Route>
                <Route path="/badge" element={<Badge/>}></Route>
                <Route path="/profile" element={<Profile/>}></Route>
                <Route path="/centersAdmin" element={<CentersAdmin/>}></Route>
                <Route path="/users" element={<UsersBoard/>}></Route>
                <Route path="/cancel_appointment" element={<CancelAppointmentDialog/>}></Route>
                <Route path="/confirm_donation" element={<ConfirmDonation/>}></Route>
                <Route path="/edit_user" element={<EditUser/>}></Route>
                <Route path="/add_center" element={<AddCenter/>}></Route>
                <Route path="/edit_center" element={<EditCenter/>}></Route>
                <Route path="/add_user" element={<AddUser/>}></Route>




                {/* <Route path="/chr" element={<OutcomesChart/>}></Route> */}
                {/* <Route path="/privacyPolicy" element={<PrivacyPolicy/>}></Route>
                {/* <Route path="/"></Route> */}
            </Route>
        </Routes>
    );
}