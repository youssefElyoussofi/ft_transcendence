import { Routes, Route } from "react-router-dom";
<<<<<<< HEAD
import SignIn from "../pages/auth/sign_in";
import TwoStepVer from "../pages/auth/Two_steps_sign_in";
import NotFound from "../pages/auth/sign_in_404";
import SignInError from "../pages/auth/sign_in_error"
=======
// import SignIn from "../pages/auth/sign_in";
// import TwoStepVer from "../pages/auth/Two_steps_sign_in";
// import SignUp from "../pages/auth/sign_up";
// import NotFound from "../pages/auth/sign_in_404";
// import SignInError from "../pages/auth/sign_in_error"
>>>>>>> dcfe88e (feat(Frontend) :Create shared DropDown component)
// import PrivacyPolicy from "../pages/legal/PrivacyPolicy";
import MainLayout from "../layouts/MainLayout";

export default function AppRoutes()
{
    return (
        <Routes>
            <Route element={<MainLayout/>}>
                {/* <Route path="/" element={<SignIn/>}></Route> */}
<<<<<<< HEAD
                <Route path="/signin" element={<SignIn/>}></Route>
                <Route path="/error404" element={<NotFound/>}></Route>
                <Route path="/signinError" element={<SignInError/>}></Route>
                <Route path="/2FA" element={<TwoStepVer/>}></Route>
                {/* <Route path="/privacyPolicy" element={<PrivacyPolicy/>}></Route>
=======
                {/* <Route path="/signin" element={<SignIn/>}></Route>
                <Route path="/signup" element={<SignUp/>}></Route>
                <Route path="/error404" element={<NotFound/>}></Route>
                <Route path="/signinError" element={<SignInError/>}></Route>
                <Route path="/2FA" element={<TwoStepVer/>}></Route> */}
                {/* <Route path="/privacyPolicy" element={<PrivacyPolicy/>}></Route> */}
>>>>>>> dcfe88e (feat(Frontend) :Create shared DropDown component)
                {/* <Route path="/"></Route> */}
            </Route>
        </Routes>
    );
}